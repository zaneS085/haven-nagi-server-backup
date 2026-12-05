'use strict';

const ID = /^\d{17,20}$/;
const PAGE_SIZE = 50;
const MAX_PAGES = 2;
const DELETE_CHECKS = 5;

function createRecovery({ db, request, onNew, onEdit, onDeleted, onPins, supportsHistory }) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS ferry_recovery_cursor (
      discord_channel_id TEXT NOT NULL, guild_id TEXT NOT NULL, message_id TEXT NOT NULL,
      PRIMARY KEY (discord_channel_id, guild_id)
    );
  `);
  const linked = db.prepare(`
    SELECT DISTINCT l.discord_channel_id AS channel, l.guild_id AS guild,
      MAX(l.direction IN ('both','to_haven')) AS inbound
    FROM ferry_links l JOIN channels c ON c.id=l.channel_id
    WHERE l.is_active=1 AND c.is_dm=0 AND c.is_forum=0
      AND COALESCE(l.discord_channel_type,0) IN (0,5)
    GROUP BY l.discord_channel_id,l.guild_id
  `);
  const cursor = db.prepare('SELECT message_id FROM ferry_recovery_cursor WHERE discord_channel_id=? AND guild_id=?');
  const advance = db.prepare(`
    INSERT INTO ferry_recovery_cursor VALUES (?,?,?)
    ON CONFLICT(discord_channel_id,guild_id) DO UPDATE SET message_id=excluded.message_id
  `);
  const recent = db.prepare(`
    SELECT f.discord_message_id AS id, MAX(m.discord_message_id=f.discord_message_id AND m.user_id IS NULL) AS inbound
    FROM ferry_message_map f JOIN messages m ON m.id=f.haven_message_id
    JOIN ferry_links l ON l.channel_id=m.channel_id AND l.discord_channel_id=f.discord_channel_id
    WHERE f.discord_channel_id=? AND l.guild_id=? AND l.is_active=1
      AND m.is_archived=0 AND m.imported_from IS NULL
    GROUP BY f.discord_message_id ORDER BY length(f.discord_message_id) DESC,f.discord_message_id DESC LIMIT ?
  `);

  let timer;
  let running = false;
  let again = false;
  let generation = 0;
  let stopped = false;
  const newer = (a, b) => BigInt(a) > BigInt(b);
  // A fresh channel starts from the deployment time, so pairing does not import history.
  const baseline = () => String(BigInt(Date.now() - 1420070400000) << 22n);

  async function recoverLink(link, current) {
    const { channel, guild, inbound } = link;
    if (!ID.test(channel) || !ID.test(guild) || !supportsHistory(channel, guild)) return;
    const previous = cursor.get(channel, guild)?.message_id || baseline();
    let before = '';
    let newest = null;
    const remote = new Map();
    for (let page = 0; page < MAX_PAGES; page++) {
      const result = await request('GET', `/channels/${channel}/messages?limit=${PAGE_SIZE}${before ? '&before=' + before : ''}`);
      if (current !== generation || !Array.isArray(result)) return;
      const messages = result.filter(m => ID.test(m?.id || '') && m.channel_id === channel);
      if (!messages.length) break;
      for (const msg of messages) {
        remote.set(msg.id, msg);
        if (!newest || newer(msg.id, newest)) newest = msg.id;
      }
      before = messages.reduce((id, msg) => newer(id, msg.id) ? msg.id : id, messages[0].id);
      if (messages.length < PAGE_SIZE || !newer(before, previous)) break;
    }
    const rows = new Map(recent.all(channel, guild, PAGE_SIZE).map(row => [row.id, row]));
    const oldestFirst = [...remote.values()].sort((a,b) => newer(a.id,b.id) ? 1 : -1);
    for (const msg of oldestFirst) {
      if (current !== generation) return;
      const row = rows.get(msg.id);
      if (row?.inbound && msg.edited_timestamp) await onEdit({ ...msg, guild_id:guild });
      else if (!row && inbound && newer(msg.id,previous)) await onNew({ ...msg, guild_id:guild });
    }

    // Only Discord's explicit "Unknown Message" confirms a deletion.
    // Empty history, missing permissions, and throttling cannot delete a local message.
    const missing = [...rows.keys()].filter(id => !remote.has(id)).slice(0,DELETE_CHECKS);
    for (const id of missing) {
      if (current !== generation) return;
      try { await request('GET', `/channels/${channel}/messages/${id}`); }
      catch (err) {
        if (current === generation && err.status === 404 && err.discordCode === 10008) {
          await onDeleted({ id, guild_id:guild, channel_id:channel });
        }
      }
    }
    if (current === generation) {
      advance.run(channel,guild,newest && newer(newest,previous) ? newest : previous);
      onPins(channel,guild);
    }
  }

  async function run(current) {
    timer = null;
    if (stopped || current !== generation) return;
    running = true;
    try {
      for (const link of linked.all()) {
        if (current !== generation) break;
        try { await recoverLink(link,current); }
        catch (err) { console.warn('[ferry] recent message recovery:', err.status || err.name); }
      }
    } finally {
      running = false;
      if (again && !stopped) schedule();
    }
  }

  function schedule() {
    if (stopped) return;
    if (running) { again = true; return; }
    again = false;
    clearTimeout(timer);
    timer = setTimeout(() => run(generation), 1500);
    timer.unref();
  }

  return { schedule, pause() { generation++; again = false; clearTimeout(timer); },
    stop() { stopped = true; generation++; clearTimeout(timer); } };
}

module.exports = { createRecovery };
