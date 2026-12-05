'use strict';

const { deleteMessage, deletePin } = require('./db/messageManagement');
const { releasableUploads } = require('./socketHandlers/helpers');
const { extractUploadPaths } = require('./uploadTags');
const protectedMessages = require('./protectedMessages');
const selfDestruct = require('./selfDestruct');
const storage = require('./storage');

const ID = /^\d{5,25}$/;
const PLACEHOLDER = '〔原 Discord 消息已删除〕';

function discordCopies(db, event) {
  if (!ID.test(event?.guild_id || '') || !ID.test(event?.channel_id || '')) return [];
  const ids = Array.isArray(event.ids) ? event.ids : [event.id];
  const query = db.prepare(`
    WITH matches (id, outgoing, legacy) AS (
      SELECT f.haven_message_id, f.discord_author_id IS NULL, 0
      FROM ferry_message_map f
      WHERE f.discord_message_id = @id AND f.discord_channel_id = @channel
      UNION
      SELECT m.id, 0, 1 FROM messages m
      JOIN ferry_links l ON l.channel_id = m.channel_id
      WHERE m.discord_message_id = @id AND l.guild_id = @guild AND l.discord_channel_id = @channel
      UNION
      SELECT t.topic_message_id, t.origin = 'haven', 0 FROM ferry_forum_threads t
      WHERE t.discord_thread_id = @channel AND t.discord_thread_id = @id AND t.guild_id = @guild
    )
    SELECT DISTINCT m.id, m.user_id, m.content, m.thread_id, m.destruct_at, c.code
    FROM matches f
    JOIN messages m ON m.id = f.id
    JOIN channels c ON c.id = m.channel_id
    WHERE c.is_dm = 0 AND m.is_archived = 0 AND m.imported_from IS NULL
      AND ((f.outgoing = 1 AND m.user_id IS NOT NULL) OR
           (f.outgoing = 0 AND m.user_id IS NULL AND m.is_webhook = 1))
      AND EXISTS (
        SELECT 1 FROM ferry_links l
        WHERE l.channel_id = m.channel_id AND l.guild_id = @guild AND l.is_active = 1
          AND (l.direction = 'both' OR l.direction = CASE f.outgoing WHEN 1 THEN 'to_discord' ELSE 'to_haven' END)
          AND (l.discord_channel_id = @channel
            OR (f.outgoing = 0 AND f.legacy = 0)
            OR EXISTS (
              SELECT 1 FROM ferry_forum_threads t
              WHERE t.discord_thread_id = @channel AND t.guild_id = @guild AND t.channel_id = m.channel_id
                AND t.discord_forum_id = l.discord_channel_id AND t.topic_message_id = COALESCE(m.thread_id, m.id)
            ))
      )
  `);
  const rows = new Map();
  for (const id of ids.slice(0, 100)) {
    if (typeof id !== 'string' || !ID.test(id)) continue;
    for (const row of query.all({ guild: event.guild_id, channel: event.channel_id, id })) rows.set(row.id, row);
  }
  return [...rows.values()];
}

async function deleteDiscordCopies(db, io, event) {
  const rows = discordCopies(db, event);
  if (!rows.length) return 0;
  const hasReplies = db.prepare('SELECT 1 FROM messages WHERE thread_id = ? LIMIT 1');
  const removed = db.transaction(() => {
    const changed = [];
    // Let replies removed in this bulk event go first. Any surviving replies
    // keep their parent row; a hard delete would cascade into unrelated posts.
    rows.sort((a, b) => Number(b.thread_id != null) - Number(a.thread_id != null));
    for (const row of rows) {
      if (protectedMessages.refusal(db, row.id) || row.content === PLACEHOLDER) continue;
      if (hasReplies.get(row.id)) {
        const edited = db.prepare('UPDATE messages SET content = ?, edited_at = CURRENT_TIMESTAMP WHERE id = ?')
          .run(PLACEHOLDER, row.id);
        if (edited.changes) changed.push({ ...row, placeholder: true });
        continue;
      }
      deletePin(db, row.id);
      db.prepare('DELETE FROM reactions WHERE message_id = ?').run(row.id);
      if (!deleteMessage(db, row.id).changes) continue;
      db.prepare('DELETE FROM ferry_message_map WHERE haven_message_id = ?').run(row.id);
      changed.push(row);
    }
    return changed;
  })();

  for (const row of removed) {
    const room = io?.to('channel:' + row.code);
    if (row.placeholder) {
      room?.emit('message-edited', {
        channelCode: row.code, messageId: row.id, content: PLACEHOLDER, editedAt: new Date().toISOString(),
      });
    } else {
      if (row.destruct_at) selfDestruct.forget(row.destruct_at);
      room?.emit('message-deleted', { channelCode: row.code, messageId: row.id });
    }
    const uploads = extractUploadPaths(row.content).map(url => url.slice('/uploads/'.length));
    if (uploads.length) {
      for (const rel of releasableUploads(db, uploads, [row.user_id])) {
        await storage.softDelete(rel).catch(error => console.warn('[ferry] Discord attachment cleanup:', error.message));
      }
    }
    if (row.thread_id != null && room) {
      const last = db.prepare('SELECT id, created_at FROM messages WHERE thread_id = ? ORDER BY id DESC LIMIT 1').get(row.thread_id);
      const count = db.prepare('SELECT count(*) AS n FROM messages WHERE thread_id = ?').get(row.thread_id).n;
      room.emit('thread-updated', { channelCode: row.code, parentId: row.thread_id,
        thread: { count, lastReplyAt: last?.created_at || null, lastReplyId: last?.id || null } });
    }
  }
  return removed.length;
}

module.exports = { deleteDiscordCopies };
