'use strict';

const fs = require('node:fs');
const path = require('node:path');

const STICKER_PATH = /^stickers\/([a-z0-9][a-z0-9._-]*\.(?:png|gif|webp|jpe?g|svg))$/i;
const BUILTIN_SVG = /^starter-[a-z-]+\.svg$/;
const PREVIEWS = path.join(__dirname, '..', 'ferry-sticker-png');
const TYPES = { '.png': 'image/png', '.gif': 'image/gif', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };

function klipyMedia(value, extension) {
  if (typeof value !== 'string' || value.length > 1024 || /[\s|"'<>\\]/.test(value)) return '';
  try {
    const url = new URL(value);
    if (url.origin === 'https://static.klipy.com' && !url.username && !url.password &&
        !url.hash && extension.test(url.pathname)) return value;
  } catch { /* No valid media URL. */ }
  return '';
}

function gifLines(embeds) {
  if (!Array.isArray(embeds)) return [];
  const lines = [];
  for (const embed of embeds.slice(0, 10)) {
    if (embed?.type !== 'gifv') continue;
    const video = klipyMedia(embed.video?.url, /\.mp4$/i);
    if (!video) continue;
    const poster = klipyMedia(embed.thumbnail?.url, /\.(?:png|webp|jpe?g|gif)$/i);
    lines.push('ferry-gif:' + video + (poster ? '|' + poster : ''));
  }
  return [...new Set(lines)];
}

function discordStickerUrl(sticker) {
  const id = sticker?.id;
  if (typeof id !== 'string' || !/^\d{17,20}$/.test(id)) return '';
  if (sticker.format_type === 4) return 'https://media.discordapp.net/stickers/' + id + '.gif';
  if (sticker.format_type === 3) return '';
  return 'https://cdn.discordapp.com/stickers/' + id + '.png';
}

function stickerAttachment(db, stored) {
  const match = STICKER_PATH.exec(stored);
  if (!match) return null;
  const filename = match[1];
  // Only files in the server's public sticker picker can be sent by any
  // member. All ordinary uploads still go through Ferry's ownership check.
  const sticker = db.prepare('SELECT uploaded_by, pack_name FROM stickers WHERE filename = ? LIMIT 1').get(filename);
  if (!sticker) return null;
  const extension = path.extname(filename).toLowerCase();
  if (TYPES[extension]) return { name: filename, type: TYPES[extension] };
  if (sticker.uploaded_by !== null || sticker.pack_name !== 'Starter' || !BUILTIN_SVG.test(filename)) return null;
  const name = filename.replace(/\.svg$/, '.png');
  try {
    // These are pre-rendered from Haven's shipped artwork during deployment.
    const data = fs.readFileSync(path.join(PREVIEWS, name));
    return { name, type: TYPES['.png'], data };
  } catch {
    return null;
  }
}

// A pack installed directly on the source can predate the upload index.
async function indexLegacyStickers(db, storage) {
  const missing = db.prepare(`
    SELECT s.filename FROM stickers s
    LEFT JOIN media_objects m ON m.rel_path='stickers/'||s.filename
    WHERE m.rel_path IS NULL
  `).all();
  const add = db.prepare('INSERT OR IGNORE INTO media_objects (rel_path,bytes) VALUES (?,?)');
  let indexed = 0;
  for (const {filename} of missing) {
    const rel = 'stickers/' + filename;
    if (!STICKER_PATH.test(rel)) continue;
    const entry = await storage.head(rel);
    if (entry?.size > 0) indexed += add.run(rel,entry.size).changes;
  }
  return indexed;
}

module.exports = { discordStickerUrl, gifLines, stickerAttachment, indexLegacyStickers };
