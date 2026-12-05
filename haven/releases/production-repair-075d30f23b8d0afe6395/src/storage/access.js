'use strict';

const { groupHistoryFloor } = require('../groupHistory');

function createUploadAccess({ getDb, getUser, extractPaths, roleGateAllows }) {
  let db, ownership, publicReference, account, reference, membership;
  return (req, rel) => {
    if (/^(stickers|badges)\//.test(rel)) return 'public';
    const current = getDb();
    if (db !== current) {
      // Paths used by the public appearance settings and first-party media library
      // retain their existing response and caching, including legacy imports.
      ownership = current.prepare('SELECT user_id, scope FROM upload_ownership WHERE rel_path = ?');
      publicReference = current.prepare(`
        SELECT 1 WHERE EXISTS(SELECT 1 FROM custom_sounds WHERE filename = @rel)
          OR EXISTS(SELECT 1 FROM custom_emojis WHERE filename = @rel)
          OR EXISTS(SELECT 1 FROM users WHERE @url IN (avatar, banner, border))
          OR EXISTS(SELECT 1 FROM user_personas WHERE avatar = @url)
          OR EXISTS(SELECT 1 FROM webhooks WHERE avatar_url = @url)
          OR EXISTS(SELECT 1 FROM roles WHERE icon = @url)
          OR EXISTS(SELECT 1 FROM server_settings WHERE value = @url)
      `);
      account = current.prepare(`SELECT is_admin FROM users WHERE id = ?
        AND NOT EXISTS (SELECT 1 FROM bans WHERE user_id = users.id)`);
      reference = current.prepare(`
        SELECT m.id AS message_id, m.content, m.e2e_files, m.destruct_at,
          json_valid(m.e2e_files) AS valid_json, c.id, c.role_gate, c.is_dm, c.is_group
        FROM messages m JOIN channels c ON c.id = m.channel_id
        WHERE instr(m.content, '/uploads/') > 0 AND
          (instr(m.content, @url) > 0 OR instr(m.content, @encodedUrl) > 0)
          OR EXISTS (SELECT 1 FROM json_each(CASE WHEN json_valid(m.e2e_files) THEN m.e2e_files END)
            WHERE value = @rel OR value = @url)
        ORDER BY m.id
      `);
      membership = current.prepare('SELECT 1 FROM channel_members WHERE channel_id = ? AND user_id = ?');
      db = current;
    }
    const owner = ownership.get(rel);
    const url = '/uploads/' + rel;
    // A profile may refer to another URL. That cannot publish a file which
    // was uploaded as a message attachment.
    if ((!owner || owner.scope === 'profile') && publicReference.get({ rel, url })) return 'public';

    const user = getUser(req);
    const active = user?.id && account.get(user.id);
    if (!active) return null;
    const encodedUrl = '/uploads/' + rel.split('/').map(encodeURIComponent).join('/');
    let original = null;
    for (const row of reference.iterate({ rel, url, encodedUrl })) {
      const encrypted = row.valid_json && JSON.parse(row.e2e_files);
      if ((Array.isArray(encrypted) && (encrypted.includes(rel) || encrypted.includes(url))) ||
          extractPaths([row.content]).has(rel)) {
        original = row;
        break;
      }
    }
    if (!original) return owner?.user_id === user.id ? 'private' : null;
    if (original.destruct_at && Date.parse(original.destruct_at.replace(' ', 'T') +
        (/Z$|[+-]\d\d:\d\d$/.test(original.destruct_at) ? '' : 'Z')) <= Date.now()) return null;

    // Always use the original message's channel so pasting a protected link
    // into a different channel does not publish the file to that channel.
    if (!membership.get(original.id, user.id)) return null;
    if (original.is_dm) {
      if (original.message_id <= groupHistoryFloor(db, original, user.id)) return null;
    } else if (original.role_gate && !active.is_admin && !roleGateAllows(user.id, original)) {
      return null;
    }
    return 'private';
  };
}

module.exports = { createUploadAccess };
