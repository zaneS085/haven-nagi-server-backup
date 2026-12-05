'use strict';

const ID = /^\d{5,25}$/;

function createManualDeleteRelay(db, queue) {
  const targets = db.prepare(`
    WITH copies AS (
      SELECT f.discord_message_id AS id, f.discord_channel_id AS channel,
             f.discord_author_id IS NULL AS outgoing
      FROM ferry_message_map f WHERE f.haven_message_id = @id
      UNION
      SELECT m.discord_message_id, l.discord_channel_id, 0
      FROM messages m JOIN ferry_links l ON l.channel_id = m.channel_id
      WHERE m.id = @id AND m.discord_message_id IS NOT NULL AND m.user_id IS NULL AND m.is_webhook = 1
        AND l.is_active = 1 AND l.direction IN ('both','to_haven')
        AND NOT EXISTS (SELECT 1 FROM ferry_message_map f WHERE f.haven_message_id = m.id)
        AND (SELECT COUNT(*) FROM ferry_links ll WHERE ll.channel_id = m.channel_id
             AND ll.is_active = 1 AND ll.direction IN ('both','to_haven')) = 1
      UNION
      SELECT t.discord_thread_id, t.discord_thread_id, t.origin = 'haven'
      FROM ferry_forum_threads t WHERE t.topic_message_id = @id
        AND NOT EXISTS (SELECT 1 FROM ferry_message_map f WHERE f.haven_message_id = @id)
    )
    SELECT DISTINCT p.id, p.channel, p.outgoing, l.webhook_id, l.webhook_token,
           CASE WHEN l.discord_channel_id <> p.channel THEN p.channel END AS thread
    FROM copies p
    JOIN messages m ON m.id = @id
    JOIN channels c ON c.id = m.channel_id
    JOIN ferry_links l ON l.channel_id = c.id AND l.is_active = 1
    WHERE c.is_dm = 0 AND m.imported_from IS NULL AND m.is_archived = 0
      AND ((p.outgoing = 1 AND m.user_id IS NOT NULL) OR
           (p.outgoing = 0 AND m.user_id IS NULL AND m.is_webhook = 1))
      AND l.direction IN ('both', CASE WHEN p.outgoing THEN 'to_discord' ELSE 'to_haven' END)
      AND (l.discord_channel_id = p.channel OR EXISTS (
        SELECT 1 FROM ferry_forum_threads t WHERE t.guild_id = l.guild_id AND t.channel_id = c.id
          AND t.discord_forum_id = l.discord_channel_id AND t.discord_thread_id = p.channel
          AND t.topic_message_id = COALESCE(m.thread_id, m.id)
      ))
  `);

  // Called in the same SQLite transaction as the Haven delete. A rollback
  // also rolls back the queue entries, so Discord sees only committed deletes.
  return function schedule(ids) {
    const now = Date.now();
    for (const havenMessageId of new Set(ids)) {
      for (const row of targets.all({ id: havenMessageId })) {
        if (!ID.test(row.id || '') || !ID.test(row.channel || '')) continue;
        const webhook = row.outgoing && row.webhook_id && row.webhook_token
          ? { id: row.webhook_id, token: row.webhook_token } : null;
        queue.track({ messageId: row.id, channelId: row.channel, havenMessageId, webhook,
          threadId: row.thread || null, expires: now, manual: true });
      }
    }
  };
}

module.exports = { createManualDeleteRelay };
