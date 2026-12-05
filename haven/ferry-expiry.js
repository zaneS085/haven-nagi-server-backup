'use strict';

const { keptSql } = require('./protectedMessages');

const RETRY_FLOOR_MS = 2_000;
const RETRY_MAX_MS = 15 * 60_000;
const DB_RETRY_MS = 30_000;

function createExpiryQueue(db, deleteRemote) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS ferry_expiry (
      discord_message_id TEXT PRIMARY KEY,
      discord_channel_id TEXT NOT NULL,
      haven_message_id INTEGER NOT NULL,
      webhook_id TEXT NOT NULL,
      webhook_token TEXT NOT NULL,
      next_attempt INTEGER NOT NULL,
      attempts INTEGER NOT NULL DEFAULT 0
    );
    CREATE INDEX IF NOT EXISTS idx_ferry_expiry_next ON ferry_expiry(next_attempt);
  `);
  const columns = db.prepare('PRAGMA table_info(ferry_expiry)').all().map(row => row.name);
  if (!columns.includes('manual')) db.exec('ALTER TABLE ferry_expiry ADD COLUMN manual INTEGER NOT NULL DEFAULT 0');
  if (!columns.includes('thread_id')) db.exec('ALTER TABLE ferry_expiry ADD COLUMN thread_id TEXT');
  const add = db.prepare(`
    INSERT INTO ferry_expiry
      (discord_message_id, discord_channel_id, haven_message_id, webhook_id, webhook_token, next_attempt, manual, thread_id)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(discord_message_id) DO UPDATE SET
      haven_message_id = excluded.haven_message_id,
      manual = 1,
      next_attempt = MIN(ferry_expiry.next_attempt, excluded.next_attempt)
    WHERE excluded.manual = 1 AND ferry_expiry.discord_channel_id = excluded.discord_channel_id
  `);
  const first = db.prepare('SELECT * FROM ferry_expiry ORDER BY next_attempt LIMIT 1');
  const discard = db.prepare('DELETE FROM ferry_expiry WHERE discord_message_id = ?');
  const retry = db.prepare('UPDATE ferry_expiry SET attempts = attempts + 1, next_attempt = ? WHERE discord_message_id = ?');
  const waitUntil = db.prepare('UPDATE ferry_expiry SET next_attempt = ? WHERE discord_message_id = ?');
  const localMessage = db.prepare(`SELECT destruct_at, ${keptSql('m')} AS kept FROM messages m WHERE m.id = ?`);

  let timer = null;
  let running = false;
  let stopped = false;
  let dbUnavailableUntil = 0;

  function arm() {
    if (stopped || running) return;
    clearTimeout(timer);
    let next;
    try { next = first.get()?.next_attempt; }
    catch {
      dbUnavailableUntil = Date.now() + DB_RETRY_MS;
      next = dbUnavailableUntil;
    }
    if (next == null) return;
    const delay = Math.max(0, Math.max(next, dbUnavailableUntil) - Date.now());
    timer = setTimeout(drain, Math.min(delay, 2 ** 31 - 1));
    timer.unref();
  }

  async function drain() {
    if (stopped || running) return;
    running = true;
    try {
      for (let i = 0; i < 30 && !stopped; i++) {
        const job = first.get();
        if (!job || job.next_attempt > Date.now()) break;
        const current = localMessage.get(job.haven_message_id);
        if (current && (job.manual || !current.destruct_at || current.kept)) {
          discard.run(job.discord_message_id); // Pinned or protected in Haven.
          continue;
        }
        const deadline = Date.parse(current?.destruct_at);
        if (deadline > Date.now()) {
          waitUntil.run(deadline, job.discord_message_id);
          continue;
        }
        try {
          await deleteRemote(job);
          discard.run(job.discord_message_id);
        } catch (error) {
          const backoff = Math.min(RETRY_MAX_MS, RETRY_FLOOR_MS * 2 ** Math.min(job.attempts, 10));
          // Use Discord's retry window when given. Log status, never a URL
          // or exception message since the webhook URL carries a token.
          const serverWait = Number.isFinite(error.retryMs) ? error.retryMs : 0;
          retry.run(Date.now() + Math.ceil(Math.max(backoff, serverWait)), job.discord_message_id);
          if (job.attempts === 0 || job.attempts === 5) {
            console.warn('[ferry] Discord message deletion will retry', { status: error.status ?? null });
          }
        }
      }
      dbUnavailableUntil = 0;
    } catch {
      console.warn('[ferry] Discord deletion queue unavailable; retrying');
      dbUnavailableUntil = Date.now() + DB_RETRY_MS;
    } finally {
      running = false;
      arm();
    }
  }

  arm();
  return {
    track({ messageId, channelId, havenMessageId, webhook, expires, manual = false, threadId = null }) {
      add.run(messageId, channelId, havenMessageId, webhook?.id || '', webhook?.token || '', expires,
        manual ? 1 : 0, threadId);
      arm();
    },
    stop() {
      stopped = true;
      clearTimeout(timer);
    },
  };
}

module.exports = { createExpiryQueue };
