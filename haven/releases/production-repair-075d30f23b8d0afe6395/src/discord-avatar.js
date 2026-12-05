'use strict';

const CDN = 'https://cdn.discordapp.com';
const ID = /^\d{17,20}$/;
const HASH = /^(?:a_)?[0-9a-f]{32}$/;
const CDN_PATH = /^\/(?:avatars\/\d{17,20}\/(?:a_)?[0-9a-f]{32}\.(?:png|gif)|guilds\/\d{17,20}\/users\/\d{17,20}\/avatars\/(?:a_)?[0-9a-f]{32}\.(?:png|gif)|embed\/avatars\/[0-5]\.png)$/;

function sizedAvatar(path, hash, size) {
  return CDN + path + '.' + (hash.startsWith('a_') ? 'gif' : 'png') + '?size=' + size;
}

function discordAvatarUrl(author, size = 64) {
  if (!author || typeof author.id !== 'string' || !ID.test(author.id)) return null;
  if (typeof author.avatar === 'string' && /^(?:a_)?[0-9a-z]{1,64}$/i.test(author.avatar)) {
    return sizedAvatar('/avatars/' + author.id + '/' + author.avatar, author.avatar, size);
  }
  const discriminator = Number(author.discriminator || 0);
  const index = Number.isInteger(discriminator) && discriminator > 0 && discriminator <= 9999
    ? discriminator % 5 : Number((BigInt(author.id) >> 22n) % 6n);
  return CDN + '/embed/avatars/' + index + '.png';
}

function discordMessageAvatarUrl(message, size = 64) {
  const author = message?.author;
  const guildId = message?.guild_id;
  const memberAvatar = message?.member?.avatar;
  if (typeof guildId === 'string' && ID.test(guildId) && typeof author?.id === 'string' &&
      ID.test(author.id) && typeof memberAvatar === 'string' && HASH.test(memberAvatar)) {
    return sizedAvatar('/guilds/' + guildId + '/users/' + author.id + '/avatars/' + memberAvatar, memberAvatar, size);
  }
  return discordAvatarUrl(author, size);
}

function isDiscordAvatarUrl(value) {
  if (typeof value !== 'string' || value.length > 200) return false;
  try {
    const url = new URL(value);
    return url.origin === CDN && !url.username && !url.password && !url.hash &&
      CDN_PATH.test(url.pathname) && (!url.search || /^\?size=(64|128)$/.test(url.search));
  } catch {
    return false;
  }
}

module.exports = { discordAvatarUrl, discordMessageAvatarUrl, isDiscordAvatarUrl };

