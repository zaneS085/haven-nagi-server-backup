'use strict';

const ID = /^\d{17,20}$/;
const PAGE_SIZE = 50;
const MAX_PAGES = 2;
const DELETE_CHECKS = 5;
const CONTINUE_MS = 4_000;
const RETRY_MS = 30_000;

function createRecovery({ db, request, onNew, onEdit, onDeleted, onPins, supportsHistory }) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS ferry_recovery_cursor (
      discord_channel_id TEXT NOT NULL, guild_id TEXT NOT NULL, message_id TEXT NOT NULL,
      PRIMARY KEY (discord_channel_id, guild_id)
    );
    CREATE TABLE IF NOT EXISTS ferry_recovery_scan (
      channel TEXT NOT NULL, guild TEXT NOT NULL, previous TEXT NOT NULL,
      newest TEXT NOT NULL, before_id TEXT NOT NULL DEFAULT '', ready INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (channel, guild)
    );
    CREATE TABLE IF NOT EXISTS ferry_recovery_queue (
      channel TEXT NOT NULL, guild TEXT NOT NULL, id TEXT NOT NULL, payload TEXT NOT NULL,
      PRIMARY KEY (channel, guild, id)
    );
    CREATE TABLE IF NOT EXISTS ferry_recovery_delete_cursor (
      channel TEXT NOT NULL, guild TEXT NOT NULL, id TEXT NOT NULL,
      PRIMARY KEY (channel, guild)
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
  const mapping = db.prepare(`
    SELECT MAX(m.discord_message_id=f.discord_message_id AND m.user_id IS NULL) AS inbound
    FROM ferry_message_map f JOIN messages m ON m.id=f.haven_message_id
    JOIN ferry_links l ON l.channel_id=m.channel_id AND l.discord_channel_id=f.discord_channel_id
    WHERE f.discord_channel_id=? AND l.guild_id=? AND l.is_active=1
      AND f.discord_message_id=? AND m.is_archived=0 AND m.imported_from IS NULL
    GROUP BY f.discord_message_id
  `);
  const scan = db.prepare('SELECT * FROM ferry_recovery_scan WHERE channel=? AND guild=?');
  const begin = db.prepare('INSERT INTO ferry_recovery_scan (channel,guild,previous,newest) VALUES (?,?,?,?)');
  const progress = db.prepare('UPDATE ferry_recovery_scan SET newest=?,before_id=?,ready=? WHERE channel=? AND guild=?');
  const queue = db.prepare('INSERT OR IGNORE INTO ferry_recovery_queue VALUES (?,?,?,?)');
  const batch = db.prepare(`
    SELECT id,payload FROM ferry_recovery_queue WHERE channel=? AND guild=?
    ORDER BY length(id),id LIMIT ?
  `);
  const queued = db.prepare('SELECT 1 FROM ferry_recovery_queue WHERE channel=? AND guild=? AND id=?');
  const dequeue = db.prepare('DELETE FROM ferry_recovery_queue WHERE channel=? AND guild=? AND id=?');
  const clearScan = db.prepare('DELETE FROM ferry_recovery_scan WHERE channel=? AND guild=?');
  const savePage = db.transaction((state, messages, before, done, inbound) => {
    let newest = state.newest;
    for (const msg of messages) {
      if (newer(msg.id,newest)) newest = msg.id;
      const row = mapping.get(state.channel,state.guild,msg.id);
      if ((row?.inbound && msg.edited_timestamp) || (!row && inbound && newer(msg.id,state.previous))) {
        queue.run(state.channel,state.guild,msg.id,JSON.stringify(msg));
      }
    }
    progress.run(newest,before || state.before_id,Number(done),state.channel,state.guild);
  });
  const finish = db.transaction(state => {
    advance.run(state.channel,state.guild,state.newest);
    clearScan.run(state.channel,state.guild);
  });
  const deleteCursor = db.prepare('SELECT id FROM ferry_recovery_delete_cursor WHERE channel=? AND guild=?');
  const updateDeleteCursor = db.prepare(`
    INSERT INTO ferry_recovery_delete_cursor VALUES (?,?,?)
    ON CONFLICT(channel,guild) DO UPDATE SET id=excluded.id
  `);
  const deletionCandidates = db.prepare(`
    SELECT f.discord_message_id AS id
    FROM ferry_message_map f JOIN messages m ON m.id=f.haven_message_id
    JOIN ferry_links l ON l.channel_id=m.channel_id AND l.discord_channel_id=f.discord_channel_id
    WHERE f.discord_channel_id=@channel AND l.guild_id=@guild AND l.is_active=1
      AND m.is_archived=0 AND m.imported_from IS NULL AND
      (length(f.discord_message_id)<length(@before)
        OR (length(f.discord_message_id)=length(@before) AND f.discord_message_id<@before))
    GROUP BY f.discord_message_id ORDER BY length(f.discord_message_id) DESC,f.discord_message_id DESC LIMIT @limit
  `);

  let timer;
  let running = false;
  let again = false;
  let generation = 0;
  let stopped = false;
  const newer = (a,b) => BigInt(a) > BigInt(b);
  // A fresh channel starts from the deployment time, so pairing does not import history.
  const baseline = () => String(BigInt(Date.now() - 1420070400000) << 22n);

  async function checkDeletions(channel,guild,current,newest) {
    const before = deleteCursor.get(channel,guild)?.id || '999999999999999999999';
    const rows = deletionCandidates.all({channel,guild,before,limit:DELETE_CHECKS});
    for (const {id} of rows) {
      if (current !== generation) return;
      if (!ID.test(id)) continue;
      if (!newest.has(id)) {
        try {
          const message = await request('GET', `/channels/${channel}/messages/${id}`);
          if (current === generation && message?.edited_timestamp && mapping.get(channel,guild,id)?.inbound) {
            await onEdit({ ...message, guild_id:guild });
          }
        } catch (err) {
          if (current !== generation) return;
          if (err.status === 404 && err.discordCode === 10008) await onDeleted({id,guild_id:guild,channel_id:channel});
          else throw err;
        }
      }
      if (current !== generation) return;
      updateDeleteCursor.run(channel,guild,id);
    }
    if (rows.length < DELETE_CHECKS && current === generation) updateDeleteCursor.run(channel,guild,'999999999999999999999');
  }

  async function recoverLink(link,current) {
    const {channel,guild,inbound} = link;
    if (!ID.test(channel) || !ID.test(guild) || !supportsHistory(channel,guild)) return false;
    let state = scan.get(channel,guild);
    if (!state) {
      const previous = cursor.get(channel,guild)?.message_id || baseline();
      begin.run(channel,guild,previous,previous);
      state = scan.get(channel,guild);
    }
    const newest = new Set();
    for (let page=0; page<MAX_PAGES && !state.ready; page++) {
      const suffix = state.before_id ? '&before=' + state.before_id : '';
      const result = await request('GET', `/channels/${channel}/messages?limit=${PAGE_SIZE}${suffix}`);
      if (current !== generation) return false;
      if (!Array.isArray(result) || result.some(msg => !ID.test(msg?.id || '') || msg.channel_id !== channel)) {
        throw new Error('Invalid Discord history response');
      }
      const before = result.reduce((id,msg) => !id || newer(id,msg.id) ? msg.id : id,'');
      if (before && state.before_id && !newer(state.before_id,before)) throw new Error('Discord history cursor did not advance');
      for (const msg of result) newest.add(msg.id);
      savePage(state,result,before,result.length<PAGE_SIZE || !newer(before,state.previous),inbound);
      state = scan.get(channel,guild);
    }
    if (!state.ready) return true;
    // Apply oldest first so replies to other recovered messages have their map.
    for (const {id,payload} of batch.all(channel,guild,PAGE_SIZE)) {
      if (current !== generation) return false;
      if (!queued.get(channel,guild,id)) continue;
      const row = mapping.get(channel,guild,id);
      const msg = { ...JSON.parse(payload), guild_id:guild };
      if (row?.inbound && msg.edited_timestamp) await onEdit(msg);
      else if (!row && inbound && newer(id,state.previous)) await onNew(msg);
      if (current !== generation) return false;
      if (!queued.get(channel,guild,id)) await onDeleted({id,guild_id:guild,channel_id:channel});
      dequeue.run(channel,guild,id);
    }
    if (batch.get(channel,guild,1)) return true;
    finish(state);
    await checkDeletions(channel,guild,current,newest);
    if (current === generation) onPins(channel,guild);
    return false;
  }

  async function run(current) {
    timer = null;
    if (stopped || current !== generation) return;
    running = true;
    let next = 0;
    try {
      for (const link of linked.all()) {
        if (current !== generation) break;
        try {
          if (await recoverLink(link,current)) next = CONTINUE_MS;
        } catch (err) {
          console.warn('[ferry] recent message recovery:', err.status || err.name);
          if (!next) next = RETRY_MS;
        }
      }
    } finally {
      running = false;
      if (again && !stopped) schedule();
      else if (next && current === generation) schedule(next);
    }
  }

  function schedule(delay = 1500) {
    if (stopped) return;
    if (running) { again = true; return; }
    again = false;
    clearTimeout(timer);
    timer = setTimeout(() => run(generation),delay);
    timer.unref();
  }

  return { schedule,
    forget(event) {
      for (const id of event.ids || [event.id]) {
        if (ID.test(id || '') && ID.test(event.guild_id || '') && ID.test(event.channel_id || '')) {
          dequeue.run(event.channel_id,event.guild_id,id);
        }
      }
    },
    pause() { generation++; again = false; clearTimeout(timer); },
    stop() { stopped = true; generation++; clearTimeout(timer); }
  };
}

module.exports = { createRecovery };
