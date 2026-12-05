'use strict';

const { normalizeDisplayName } = require('./socketHandlers/helpers');
const { nameRefusal } = require('./blockedNames');
const { discordAvatarUrl, isDiscordAvatarUrl } = require('./discord-avatar');

const REVIEW_MS = 3 * 60_000;
const ready = new WeakSet();
const inFlight = new Map();

function ensureProfileTable(db) {
  if (ready.has(db)) return;
  db.exec('CREATE TABLE IF NOT EXISTS discord_profile_sync (' +
    'user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, ' +
    'managed_name TEXT, managed_avatar TEXT, avatar_source TEXT, checked_at INTEGER NOT NULL)');
  ready.add(db);
}

function safeName(db, user, raw) {
  if (typeof raw !== 'string' || user.display_name_locked) return null;
  const text = raw.normalize('NFC').trim();
  const normalized = normalizeDisplayName(text);
  // A single Unicode letter, like a Chinese given name, passes the same
  // character safety rules as longer names.
  const name = normalized.value || (/^[\p{L}\p{N}]$/u.test(text) ? text : null);
  if (!name || nameRefusal(db, name)) return null;
  const conflict = db.prepare(
    'SELECT 1 FROM users WHERE id <> ? AND LOWER(COALESCE(display_name, username)) = LOWER(?)'
  ).get(user.id, name);
  return conflict ? null : name;
}

function notify(io, previous, current) {
  const name = current.display_name || current.username;
  const oldName = previous.display_name || previous.username;
  const renamed = oldName !== name;
  const avatarChanged = previous.avatar !== current.avatar;
  if (!renamed && !avatarChanged) return;
  const rooms = new Set();
  for (const socket of io?.sockets?.sockets?.values() || []) {
    if (socket.user?.id !== current.id) continue;
    if (renamed) {
      socket.user.displayName = name;
      const user = { id: current.id, username: current.username, isAdmin: false, displayName: name, avatar: current.avatar };
      socket.emit('renamed', { token: require('./auth').generateToken(user), user, oldName });
      if (socket.currentChannel) rooms.add(socket.currentChannel);
    }
    if (avatarChanged) {
      socket.user.avatar = current.avatar;
      socket.emit('avatar-updated', { url: current.avatar });
    }
  }
  for (const channelCode of rooms) {
    io.to('channel:' + channelCode).emit('user-renamed', { channelCode, oldName, newName: name });
  }
}

async function apply(db, userId, profile, io) {
  ensureProfileTable(db);
  const user = db.prepare('SELECT * FROM users WHERE id=? AND oidc_subject IS NOT NULL AND is_admin=0').get(userId);
  if (!user || db.prepare('SELECT 1 FROM bans WHERE user_id=?').get(userId)) return user;
  const tracked = db.prepare('SELECT * FROM discord_profile_sync WHERE user_id=?').get(userId);
  const initialName = user.display_name ?? null;
  const initialAvatar = user.avatar ?? null;
  const name = safeName(db, user, profile.name);
  const picture = isDiscordAvatarUrl(profile.picture) ? profile.picture : null;
  let managedName = tracked ? tracked.managed_name : initialName;
  let managedAvatar = tracked ? tracked.managed_avatar : initialAvatar;
  let source = tracked?.avatar_source ?? null;
  if (name && name !== initialName && managedName === initialName) {
    const changed = db.prepare(
      'UPDATE users SET display_name=? WHERE id=? AND display_name IS ? AND COALESCE(display_name_locked,0)=0'
    ).run(name, user.id, initialName);
    if (changed.changes === 1) managedName = name;
  }
  if (picture && picture !== source && managedAvatar === initialAvatar) {
    try {
      const updated = await require('./auth').syncDiscordAvatar(db, user, picture, true);
      if (updated && updated !== initialAvatar) {
        managedAvatar = updated;
        source = picture;
      }
    } catch (error) {
      console.warn('[ferry] could not refresh a Discord avatar:', error.message);
    }
  }
  const now=Date.now();
  db.prepare('INSERT INTO discord_profile_sync (user_id,managed_name,managed_avatar,avatar_source,checked_at) ' +
    'VALUES (?,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET managed_name=excluded.managed_name, ' +
    'managed_avatar=excluded.managed_avatar, avatar_source=excluded.avatar_source, checked_at=excluded.checked_at'
  ).run(user.id,managedName,managedAvatar,source,now);
  const current=db.prepare('SELECT * FROM users WHERE id=?').get(user.id);
  if (current) notify(io,user,current);
  return current;
}

function syncProfile(db, userId, profile, io) {
  if (inFlight.has(userId)) return inFlight.get(userId);
  const result=apply(db,userId,profile,io).finally(() => inFlight.delete(userId));
  inFlight.set(userId,result);
  return result;
}

function createProfileReconciler({ db, io, getMember, connected, guildId }) {
  const known = new Map();
  let active = false;
  function getIssuer() {
    return require('./oidc').getOidcConfig().issuerKey;
  }
  function handle(guild, author) {
    if (!guildId || guild !== guildId || typeof author?.id !== 'string' ||
        !/^\d{17,20}$/.test(author.id) || author.bot) return;
    const profile={ name:author.global_name || author.username, picture:discordAvatarUrl(author,128) };
    const marker=JSON.stringify(profile);
    if (known.get(author.id) === marker) return;
    if (known.size >= 300) known.delete(known.keys().next().value);
    known.set(author.id,marker);
    const user=db.prepare('SELECT id FROM users WHERE oidc_issuer=? AND oidc_subject=? AND is_admin=0')
      .get(getIssuer(),author.id);
    if (user) syncProfile(db,user.id,profile,io).catch(error => console.warn('[ferry] Discord profile refresh:',error.message));
  }
  async function reconcile() {
    if (active || !guildId || !connected()) return;
    const issuer=getIssuer();
    if (!issuer) return;
    ensureProfileTable(db);
    const row=db.prepare('SELECT u.id,u.oidc_subject FROM users u LEFT JOIN discord_profile_sync s ON s.user_id=u.id ' +
      'WHERE u.is_admin=0 AND u.oidc_issuer=? AND u.oidc_subject IS NOT NULL ' +
      'AND COALESCE(s.checked_at,0) < ? ORDER BY COALESCE(s.checked_at,0),u.id LIMIT 1')
      .get(issuer,Date.now()-REVIEW_MS);
    if (!row || !/^\d{17,20}$/.test(row.oidc_subject) || inFlight.has(row.id)) return;
    active=true;
    try {
      const member=await getMember(guildId,row.oidc_subject);
      if (member?.user?.id===row.oidc_subject) {
        const profile={name:member.user.global_name || member.user.username,picture:discordAvatarUrl(member.user,128)};
        await syncProfile(db,row.id,profile,io);
      }
    } catch (error) {
      if (error.status!==404) console.warn('[ferry] Discord profile check:',error.message);
    } finally {
      active=false;
      // Even if someone has left Discord, do not retry that member on every tick.
      db.prepare('INSERT INTO discord_profile_sync (user_id,managed_name,managed_avatar,checked_at) ' +
        'SELECT id,display_name,avatar,? FROM users WHERE id=? ' +
        'ON CONFLICT(user_id) DO UPDATE SET checked_at=excluded.checked_at').run(Date.now(),row.id);
    }
  }
  return { handle,reconcile };
}

module.exports={ createProfileReconciler,syncProfile };

