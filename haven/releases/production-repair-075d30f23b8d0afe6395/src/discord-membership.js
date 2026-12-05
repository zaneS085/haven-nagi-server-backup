'use strict';

const ID = /^\d{17,20}$/;
const CHECK_MS = 45_000;
const MAX_AGE_MS = 90_000;
const TICK_MS = 8_000;
const NETWORK_RETRY_MS = 15_000;
const enabled = process.env.HAVEN_REQUIRE_DISCORD_MEMBERSHIP === 'true';
const configuredIssuer = process.env.HAVEN_DISCORD_ISSUER;
const exemptUsers = new Set((process.env.HAVEN_DISCORD_EXEMPT_USER_IDS || '').split(',')
  .map(id => id.trim()).filter(id => /^[1-9]\d*$/.test(id)));
let engine = null;

function discordSubject(user) {
  const subject = user?.oidc_subject;
  return configuredIssuer && user?.oidc_issuer === configuredIssuer && ID.test(subject || '') ? subject : null;
}

function exempt(user) {
  return user && (user.is_bot || (!user.is_admin && !user.is_guest && !user.oidc_subject &&
    exemptUsers.has(String(user.id))));
}

function controlled(user) {
  return Boolean(enabled && user && !user.is_bot && discordSubject(user));
}

function start({ db, io, guildId, getMember, forgetSession, now = Date.now }) {
  engine?.stop();
  if (!enabled) return;
  if (!configuredIssuer || !ID.test(guildId || '')) throw new Error('Discord membership gate is missing its issuer or guild');
  db.exec(`
    CREATE TABLE IF NOT EXISTS discord_membership_gate (
      user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      subject TEXT NOT NULL,
      member INTEGER NOT NULL,
      checked_at INTEGER NOT NULL
    );
  `);
  const accounts = db.prepare(`
    SELECT id, oidc_subject, oidc_issuer, is_admin, is_bot FROM users
    WHERE oidc_issuer = ? AND oidc_subject IS NOT NULL AND is_bot = 0
  `);
  const account = db.prepare('SELECT id, oidc_subject, oidc_issuer, is_admin, is_bot FROM users WHERE id = ?');
  const save = db.prepare(`
    INSERT INTO discord_membership_gate (user_id, subject, member, checked_at) VALUES (?, ?, ?, ?)
    ON CONFLICT(user_id) DO UPDATE SET subject = excluded.subject,
      member = excluded.member, checked_at = excluded.checked_at
  `);
  const revoke = db.prepare('UPDATE users SET password_version = COALESCE(password_version, 1) + 1 WHERE id = ?');
  const seen = new Map(db.prepare('SELECT user_id, subject, member, checked_at FROM discord_membership_gate').all()
    .map(row => [row.user_id, row]));
  const checked = db.transaction((user, member) => {
    const current = account.get(user.id);
    if (!controlled(current) || current.oidc_subject !== user.oidc_subject) return null;
    const previous = seen.get(user.id);
    const record = { subject: user.oidc_subject, member: Number(member), checked_at: now() };
    const lost = !member && (previous?.member !== 0 || previous.subject !== record.subject);
    save.run(user.id, record.subject, record.member, record.checked_at);
    if (lost) revoke.run(user.id);
    return { record, lost };
  });
  const attempts = new Map();
  const inFlight = new Map();
  let sweeping = false;
  let stopped = false;

  function verdict(user) {
    const row = seen.get(user.id);
    if (row?.subject !== user.oidc_subject) return 'unavailable';
    if (!row.member) return 'denied';
    return now() - row.checked_at < MAX_AGE_MS ? 'allowed' : 'unavailable';
  }

  function disconnect(userId) {
    for (const socket of io?.sockets?.sockets?.values() || []) {
      if (socket.user?.id !== userId) continue;
      socket.emit('force-logout', { reason: 'sessions_revoked', trigger: 'discord_membership' });
      socket.disconnect(true);
    }
  }

  function check(user) {
    if (inFlight.has(user.id)) return inFlight.get(user.id);
    if ((attempts.get(user.id) || 0) > now()) return Promise.resolve(verdict(user));
    const work = (async () => {
      let member;
      try {
        const remote = await getMember(guildId, user.oidc_subject);
        if (remote?.user?.id !== user.oidc_subject) throw new Error('Discord member lookup did not match');
        member = remote.pending !== true;
      } catch (error) {
        if (error.status === 404 && error.discordCode === 10007) member = false;
        else {
          attempts.set(user.id, now() + NETWORK_RETRY_MS);
          return verdict(user);
        }
      }
      if (stopped) return 'unavailable';
      attempts.delete(user.id);
      const saved = checked(user, member);
      if (!saved) return 'unavailable';
      seen.set(user.id, saved.record);
      if (saved.lost) forgetSession(user.id);
      if (!member) disconnect(user.id);
      return member ? 'allowed' : 'denied';
    })().finally(() => inFlight.delete(user.id));
    inFlight.set(user.id, work);
    return work;
  }

  async function sweep() {
    const users = accounts.all(configuredIssuer).filter(controlled);
    const current = new Map(users.map(user => [user.id, user]));
    for (const id of seen.keys()) if (!current.has(id)) seen.delete(id);
    for (const id of attempts.keys()) if (!current.has(id)) attempts.delete(id);
    const sockets = new Set();
    for (const socket of io?.sockets?.sockets?.values() || []) {
      if (current.has(socket.user?.id)) sockets.add(socket.user.id);
    }
    for (const id of sockets) if (verdict(current.get(id)) !== 'allowed') disconnect(id);
    if (sweeping || stopped) return;
    sweeping = true;
    try {
      const due = users.filter(user => {
        const row = seen.get(user.id);
        if (row?.subject === user.oidc_subject && row.member === 0 && !sockets.has(user.id)) return false;
        return (attempts.get(user.id) || 0) <= now() &&
          (row?.subject !== user.oidc_subject || now() - row.checked_at >= CHECK_MS);
      }).sort((a, b) => (seen.get(a.id)?.checked_at || 0) - (seen.get(b.id)?.checked_at || 0));
      for (const user of due.slice(0, 12)) {
        if (stopped) break;
        await check(user);
      }
    } finally { sweeping = false; }
  }

  const tick = () => sweep().catch(() => console.warn('[membership] Discord membership sweep failed'));
  const timer = setInterval(tick, TICK_MS);
  timer.unref();
  engine = { check, verdict, stop() { stopped = true; clearInterval(timer); } };
  tick();
}

function sessionAllowed(user) {
  return !enabled || Boolean(exempt(user) || (controlled(user) && engine?.verdict(user) === 'allowed'));
}

async function signIn(user) {
  if (!enabled || exempt(user)) return 'allowed';
  if (!controlled(user)) return 'denied';
  if (!engine) return 'unavailable';
  // An old denial must not prevent someone who rejoined from signing in.
  return engine.check(user);
}

module.exports = { start, sessionAllowed, signIn, enabled, discordSubject };
