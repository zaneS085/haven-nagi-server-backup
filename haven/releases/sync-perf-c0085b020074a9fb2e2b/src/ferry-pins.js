'use strict';

const { clearDestructAt } = require('./db/messageManagement');
const { forget } = require('./selfDestruct');
const ID = /^\d{17,20}$/;

function allowDiscordPinAuthor(db) {
  if (!db.pragma('table_info(pinned_messages)').some(c => c.name === 'pinned_by' && c.notnull)) return;
  db.transaction(() => db.exec(`
    CREATE TABLE pinned_messages_ferry (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      message_id INTEGER NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
      channel_id INTEGER NOT NULL REFERENCES channels(id) ON DELETE CASCADE,
      pinned_by INTEGER REFERENCES users(id),
      pinned_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(message_id)
    );
    INSERT INTO pinned_messages_ferry SELECT id,message_id,channel_id,pinned_by,pinned_at FROM pinned_messages;
    DROP TABLE pinned_messages;
    ALTER TABLE pinned_messages_ferry RENAME TO pinned_messages;
    CREATE INDEX idx_pinned_channel ON pinned_messages(channel_id);
  `))();
}

function createPinSync({ db, io, request, enqueue, allowed = () => true }) {
  allowDiscordPinAuthor(db);
  const links = db.prepare(`
    SELECT DISTINCT f.discord_message_id AS remote, f.discord_channel_id AS channel, l.guild_id AS guild,
      m.id, m.channel_id AS haven, m.destruct_at, c.code
    FROM ferry_message_map f
    JOIN messages m ON m.id=f.haven_message_id
    JOIN channels c ON c.id=m.channel_id
    JOIN ferry_links l ON l.channel_id=c.id AND l.discord_channel_id=f.discord_channel_id
    WHERE l.is_active=1 AND l.direction='both' AND c.is_dm=0 AND c.is_forum=0
      AND m.is_archived=0 AND (@id IS NULL OR m.id=@id)
      AND (@channel IS NULL OR (f.discord_channel_id=@channel AND l.guild_id=@guild))
  `);
  const linkExists = db.prepare(`SELECT 1 FROM ferry_links WHERE discord_channel_id=? AND guild_id=?
    AND is_active=1 AND direction='both' LIMIT 1`);
  const find = db.prepare('SELECT pinned_by FROM pinned_messages WHERE message_id=?');
  const add = db.prepare('INSERT OR IGNORE INTO pinned_messages (message_id,channel_id,pinned_by) VALUES (?,?,NULL)');
  const drop = db.prepare('DELETE FROM pinned_messages WHERE message_id=?');
  const refreshTimers = new Map();
  let active = true;

  // A reconciled snapshot owns its mapped pins. Unmapped Haven pins stay local.
  const apply = db.transaction((rows, remoteIds) => {
    const changes = [];
    for (const row of rows) {
      const pinned = remoteIds.has(row.remote);
      if (pinned === Boolean(find.get(row.id))) continue;
      if (pinned) {
        add.run(row.id,row.haven);
        if (row.destruct_at) clearDestructAt(db,row.id);
      } else {
        drop.run(row.id);
      }
      changes.push({ row,pinned });
    }
    return changes;
  });

  async function refresh(channel,guild) {
    if (!active || !allowed(channel,guild) || !linkExists.get(channel,guild)) return;
    const remoteIds = new Set();
    let before = '';
    // A truncated list cannot prove that a pin was removed.
    for (let page = 0; page < 20; page++) {
      const url = `/channels/${channel}/messages/pins?limit=50${before ? '&before=' + encodeURIComponent(before) : ''}`;
      const response = await request('GET',url);
      if (!active || !linkExists.get(channel,guild) || !Array.isArray(response?.items)) return;
      for (const pin of response.items) if (ID.test(pin?.message?.id || '')) remoteIds.add(pin.message.id);
      if (!response.has_more) {
        for (const {row,pinned} of apply(links.all({id:null,channel,guild}),remoteIds)) {
          if (pinned && row.destruct_at) forget(row.destruct_at);
          io?.to('channel:'+row.code).emit(pinned?'message-pinned':'message-unpinned',
            {channelCode:row.code,messageId:row.id,...(pinned && {pinnedBy:'Discord'})});
        }
        return;
      }
      const next = response.items.at(-1)?.pinned_at;
      if (!next || next === before) return;
      before = next;
    }
  }

  function schedule(channel,guild) {
    if (!active || !ID.test(channel || '') || !ID.test(guild || '') || !linkExists.get(channel,guild)) return;
    clearTimeout(refreshTimers.get(channel));
    const timer=setTimeout(()=>{
      refreshTimers.delete(channel);
      if (!active) return;
      enqueue('ch:'+channel,()=>refresh(channel,guild))
        .catch(err=>console.warn('[ferry] Discord pins refresh:',err.status || err.name));
    },300);
    timer.unref();
    refreshTimers.set(channel,timer);
  }

  async function push(id,pinned,onlyRemote = null) {
    if (!active || !Number.isInteger(id)) return;
    const rows=links.all({id,channel:null,guild:null}).filter(row=>!onlyRemote || row.remote===onlyRemote);
    await Promise.all(rows.map(row=>enqueue('ch:'+row.channel, async()=>{
      if (!active || !linkExists.get(row.channel,row.guild) || !ID.test(row.remote)) return;
      if (pinned!==Boolean(find.get(id))) return;
      await request(pinned?'PUT':'DELETE',`/channels/${row.channel}/messages/pins/${row.remote}`);
    })));
  }

  return { schedule,push,stop() {
    active=false;
    for (const timer of refreshTimers.values()) clearTimeout(timer);
    refreshTimers.clear();
  } };
}

module.exports = { createPinSync };
