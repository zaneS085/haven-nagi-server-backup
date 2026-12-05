'use strict';

const ID = /^\d{17,20}$/;

function requestPoll(poll) {
  if (!poll || poll.anonymous || poll.images?.some(Boolean) ||
      typeof poll.question !== 'string' || !poll.question.trim() || poll.question.length > 300 ||
      !Array.isArray(poll.options) || poll.options.length < 2 || poll.options.length > 10 ||
      poll.options.some(text => typeof text !== 'string' || !text.trim() || text.length > 55)) return null;
  return {
    question: { text: poll.question },
    answers: poll.options.map(text => ({ poll_media: { text } })),
    allow_multiselect: !!poll.multiVote,
    duration: 24,
  };
}

function discordPoll(message, guildId = message?.guild_id, sanitize = text => text) {
  const { poll } = message || {};
  const guild = String(guildId || '');
  const channel = message?.channel_id;
  const id = message?.id;
  if (![guild, channel, id].every(value => typeof value === 'string' && ID.test(value)) ||
      typeof poll?.question?.text !== 'string' || !Array.isArray(poll.answers) ||
      poll.answers.length < 2 || poll.answers.length > 10) return null;
  const question = sanitize(poll.question.text).slice(0, 300);
  const options = poll.answers.map(answer => sanitize(String(answer?.poll_media?.text || answer?.poll_media?.emoji?.name || '')).slice(0, 55));
  if (!question.trim() || options.some(text => !text.trim())) return null;
  const counts = new Map((poll.results?.answer_counts || []).map(result => [result.id, result.count]));
  return {
    question, options, multiVote: !!poll.allow_multiselect, anonymous: false,
    discord: {
      guild, channel, id, expiry: Number.isFinite(Date.parse(poll.expiry)) ? poll.expiry : null,
      finalized: poll.results?.is_finalized === true,
      counts: poll.results ? poll.answers.map(answer => {
        const n = counts.get(answer.answer_id);
        return Number.isSafeInteger(n) && n > 0 ? n : 0;
      }) : null,
    },
  };
}

function storePoll(db, io, row, poll) {
  const serialized = JSON.stringify(poll);
  if (row.poll_data === serialized) return;
  if (db.prepare('UPDATE messages SET poll_data = ? WHERE id = ? AND poll_data IS NOT NULL').run(serialized, row.id).changes) {
    io?.to('channel:' + row.code).emit('poll-updated', { messageId: row.id, channelCode: row.code, poll });
  }
}

function createResultSync({ db, io, getMessage, sanitize }) {
  const pending = new Map();
  let running = false;
  let stopped = false;
  let timer = null;
  const matching = db.prepare(`
    SELECT m.id, m.poll_data, c.code FROM ferry_message_map f
    JOIN messages m ON m.id = f.haven_message_id JOIN channels c ON c.id = m.channel_id
    WHERE f.discord_message_id = ? AND f.discord_channel_id = ? AND m.poll_data IS NOT NULL
      AND EXISTS (
        SELECT 1 FROM ferry_links l WHERE l.channel_id = c.id AND l.guild_id = ?
        AND l.discord_channel_id = f.discord_channel_id AND l.is_active = 1
      )
  `);

  function arm() {
    if (stopped || running || timer || !pending.size) return;
    timer = setTimeout(drain, 550);
    timer.unref();
  }

  async function drain() {
    timer = null;
    if (stopped || running || !pending.size) return;
    running = true;
    const [key, event] = pending.entries().next().value;
    pending.delete(key);
    try {
      const { id, channel, guild } = event;
      const remote = await getMessage(channel, id);
      if (remote?.id !== id || remote.channel_id !== channel || !remote.poll?.results || stopped) return;
      const updated = discordPoll(remote, guild, sanitize);
      if (!updated) return;
      for (const row of matching.all(id, channel, guild)) {
        const current = JSON.parse(row.poll_data);
        if (current.discord?.id === id && current.discord.channel === channel && current.discord.guild === guild) {
          storePoll(db, io, row, { ...current, discord: updated.discord });
        }
      }
    } catch (error) {
      if (error.status !== 404) console.warn('[ferry] Discord poll result refresh:', error.status || error.name);
    } finally {
      running = false;
      arm();
    }
  }

  function schedule({ id, channel, guild }) {
    if (stopped || ![id, channel, guild].every(x => typeof x === 'string' && ID.test(x))) return;
    if (!matching.get(id, channel, guild)) return;
    if (!pending.has(id) && pending.size < 256) pending.set(id, { id, channel, guild });
    arm();
  }

  function recover() {
    const rows = db.prepare(`
      SELECT DISTINCT json_extract(poll_data, '$.discord') AS remote FROM messages
      WHERE poll_data IS NOT NULL AND json_valid(poll_data)
        AND json_type(poll_data, '$.discord') = 'object'
        AND json_extract(poll_data, '$.discord.finalized') = 0
      ORDER BY id DESC LIMIT 100
    `).all();
    for (const row of rows) schedule(JSON.parse(row.remote));
  }

  return { schedule, recover, stop() {
    stopped = true;
    clearTimeout(timer);
    pending.clear();
  } };
}

module.exports = { requestPoll, discordPoll, storePoll, createResultSync };
