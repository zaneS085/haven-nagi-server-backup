'use strict';

const { createHash, randomBytes } = require('node:crypto');
const { createServer } = require('node:http');
const { readFileSync } = require('node:fs');
const { createIssuer } = require('./issuer');
const { discordAvatarUrl } = require('./discord-avatar');

const PREFIX = '/_discord';
const STATE_COOKIE = '__Host-haven_discord_state';
const SESSION_COOKIE = '__Host-haven_discord_session';
const STATE_TTL = 300_000;
const SESSION_TTL = 8 * 60 * 60_000;
const RECHECK = 60_000;
const MAX_RECORDS = 5000;
const DISCORD = 'https://discord.com';
const KEY_FORMAT = /^[A-Za-z0-9_-]{43}$/;
const DISCORD_ID = /^\d{17,20}$/;
const randomKey = () => randomBytes(32).toString('base64url');

function readCookie(request, name) {
  const values = (request.headers.cookie || '').split(';').map(value => value.trim());
  const found = values.find(value => value.startsWith(name + '='));
  const key = found?.slice(name.length + 1);
  return KEY_FORMAT.test(key || '') ? key : null;
}

function cookie(name, value, maxAge) {
  return name + '=' + value + '; Path=/; Max-Age=' + maxAge + '; HttpOnly; Secure; SameSite=Lax';
}

function safePath(value, host) {
  if (typeof value !== 'string' || value.length > 2000 ||
      !value.startsWith('/') || value.startsWith('//') || value.includes('\\') ||
      /[\u0000-\u001f\u007f]/.test(value)) return '/';
  const base = 'https://' + host;
  const url = new URL(value, base);
  if (url.origin !== base || url.pathname === PREFIX || url.pathname.startsWith(PREFIX + '/')) return '/';
  return url.pathname + url.search;
}

function plain(response, status, message) {
  response.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
  response.end(message);
}

function redirect(response, location, cookies = []) {
  if (cookies.length) response.setHeader('Set-Cookie', cookies);
  response.writeHead(302, { Location: location });
  response.end();
}

function createGate({ hosts, clientId, guildId, discordFetch = fetch, time = Date.now, sso = null }) {
  if (hosts.length !== 2 || new Set(hosts).size !== 2 ||
      !hosts.every(host => /^[a-z0-9.-]+$/.test(host)) ||
      !DISCORD_ID.test(clientId) || !DISCORD_ID.test(guildId)) {
    throw new Error('Invalid Discord or Haven configuration');
  }

  const allowedHosts = new Set(hosts);
  const pending = new Map();
  const sessions = new Map();
  const cleanup = setInterval(() => {
    const now = time();
    for (const [id, state] of pending) if (state.expires <= now) pending.delete(id);
    for (const [id, session] of sessions) if (session.expires <= now) sessions.delete(id);
  }, RECHECK);
  cleanup.unref();

  const callbackUrl = host => 'https://' + host + PREFIX + '/callback';

  async function checkMembership(accessToken) {
    const url = DISCORD + '/api/v10/users/@me/guilds/' + guildId + '/member';
    const result = await discordFetch(url, {
      headers: { Authorization: 'Bearer ' + accessToken },
      redirect: 'error',
      signal: AbortSignal.timeout(7000)
    });
    if ([401, 403, 404].includes(result.status)) return false;
    if (!result.ok) throw new Error('Discord membership endpoint unavailable');
    const member = await result.json();
    return Array.isArray(member.roles) && member.pending !== true;
  }

  async function getDiscordProfile(accessToken) {
    const result = await discordFetch(DISCORD + '/api/v10/users/@me', {
      headers: { Authorization: 'Bearer ' + accessToken },
      redirect: 'error',
      signal: AbortSignal.timeout(7000)
    });
    if (!result.ok) throw new Error('Discord user endpoint unavailable');
    const profile = await result.json();
    if (!/^\d{17,20}$/.test(profile.id) || typeof profile.username !== 'string') {
      throw new Error('Invalid Discord identity');
    }
    return { id: profile.id, username: profile.username.slice(0, 100), picture: discordAvatarUrl(profile, 128),
      name: typeof profile.global_name === 'string' ? profile.global_name.slice(0, 100) : profile.username.slice(0, 100) };
  }

  async function currentSession(request, host) {
    const id = readCookie(request, SESSION_COOKIE);
    const session = sessions.get(id);
    if (session && session.host === host && session.expires > time()) {
      if (session.recheck <= time()) {
        session.checking ??= checkMembership(session.token)
          .then(allowed => {
            if (allowed) session.recheck = time() + RECHECK;
            else sessions.delete(id);
            return allowed;
          })
          .finally(() => { session.checking = null; });
        if (!await session.checking) return null;
      }
      return session;
    }
    return null;
  }

  const issuer = sso && createIssuer({
    ...sso, hosts, time, currentSession,
    beginDiscord: (response, url, host, oidcState) =>
      startLogin(response, url, host, { resume: url.pathname + '?' + url.searchParams.toString(), oidcState })
  });

  async function authorizeRequest(request, response, host) {
    if (await currentSession(request, host)) {
      response.writeHead(204);
      return response.end();
    }
    const method = request.headers['x-forwarded-method'];
    const target = safePath(request.headers['x-forwarded-uri'], host);
    const navigation = request.headers['sec-fetch-mode'] === 'navigate' ||
      (request.headers.accept || '').includes('text/html');
    if (method === 'GET' && navigation) {
      return redirect(response, PREFIX + '/login?' + new URLSearchParams({ next: target }));
    }
    return plain(response, 401, '请先通过 Discord 登录。');
  }

  function startLogin(response, url, host, federation = null) {
    if (pending.size >= MAX_RECORDS) return plain(response, 503, '请稍后再试。');
    const state = randomKey();
    const verifier = randomKey();
    pending.set(state, {
      host,
      verifier,
      next: safePath(url.searchParams.get('next'), host),
      resume: federation?.resume,
      oidcState: federation?.oidcState,
      expires: time() + STATE_TTL
    });
    const authorization = new URL(DISCORD + '/oauth2/authorize');
    authorization.search = new URLSearchParams({
      client_id: clientId,
      response_type: 'code',
      scope: 'identify guilds.members.read',
      redirect_uri: callbackUrl(host),
      state,
      code_challenge_method: 'S256',
      code_challenge: createHash('sha256').update(verifier).digest('base64url')
    });
    return redirect(response, authorization.href, [cookie(STATE_COOKIE, state, STATE_TTL / 1000)]);
  }

  async function completeLogin(request, response, url, host) {
    const states = url.searchParams.getAll('state');
    const codes = url.searchParams.getAll('code');
    const issuer = url.searchParams.get('iss');
    const state = readCookie(request, STATE_COOKIE);
    const flow = pending.get(state);
    if (!flow || flow.expires <= time() || flow.host !== host ||
        states.length !== 1 || states[0] !== state || (issuer && issuer !== DISCORD)) {
      return plain(response, 400, '登录验证已失效，请重新打开网站。');
    }
    pending.delete(state);
    response.setHeader('Set-Cookie', cookie(STATE_COOKIE, '', 0));
    if (codes.length !== 1 || !codes[0] || codes[0].length > 512) {
      return plain(response, 400, 'Discord 登录已取消或未完成。请重新打开网站。');
    }
    const result = await discordFetch(DISCORD + '/api/oauth2/token', {
      method: 'POST',
      body: new URLSearchParams({
        client_id: clientId,
        grant_type: 'authorization_code',
        redirect_uri: callbackUrl(host),
        code: codes[0],
        code_verifier: flow.verifier
      }),
      redirect: 'error',
      signal: AbortSignal.timeout(7000)
    });
    if (!result.ok) return plain(response, result.status < 500 ? 400 : 503, 'Discord 登录未完成，请重新打开网站。');
    const grant = await result.json();
    const expiresIn = Math.min(SESSION_TTL, Number(grant.expires_in) * 1000);
    if (typeof grant.access_token !== 'string' || grant.token_type?.toLowerCase() !== 'bearer' ||
        !Number.isFinite(expiresIn) || expiresIn <= 0) {
      throw new Error('Invalid authorization grant');
    }
    if (!await checkMembership(grant.access_token)) {
      return plain(response, 403, '此网站仅供「ZaneS085的服务器」成员使用。加入 Discord 服务器后，请重新打开网站。');
    }
    const profile = sso ? await getDiscordProfile(grant.access_token) : null;
    if (sessions.size >= MAX_RECORDS) return plain(response, 503, '请稍后再试。');

    const previous = readCookie(request, SESSION_COOKIE);
    if (sessions.get(previous)?.host === host) sessions.delete(previous);
    const id = randomKey();
    const now = time();
    sessions.set(id, { host, token: grant.access_token, profile, oidcState: flow.oidcState,
      expires: now + expiresIn, recheck: now + RECHECK });
    return redirect(response, flow.resume || flow.next, [
      cookie(STATE_COOKIE, '', 0), cookie(SESSION_COOKIE, id, Math.floor(expiresIn / 1000))
    ]);
  }

  return async (request, response) => {
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('Referrer-Policy', 'no-referrer');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    const host = request.headers['x-haven-host'];
    if (!allowedHosts.has(host)) {
      return plain(response, 404, '未找到。');
    }
    try {
      const url = new URL(request.url, 'https://' + host);
      if (issuer && url.pathname.startsWith(PREFIX + '/oidc/')) {
        return await issuer(request, response, url, host);
      }
      if (request.method !== 'GET') return plain(response, 404, '未找到。');
      if (url.pathname === '/verify') return await authorizeRequest(request, response, host);
      if (url.pathname === PREFIX + '/login') return startLogin(response, url, host);
      if (url.pathname === PREFIX + '/callback') return await completeLogin(request, response, url, host);
      return plain(response, 404, '未找到。');
    } catch {
      return plain(response, 503, 'Discord 暂时无法验证成员资格，请稍后重试。');
    }
  };
}

module.exports = { createGate };

if (require.main === module) {
  const gate = createGate({
    hosts: process.env.HAVEN_HOSTS.split(','),
    clientId: process.env.DISCORD_CLIENT_ID,
    guildId: process.env.DISCORD_GUILD_ID,
    sso: process.env.OIDC_CLIENT_SECRET && {
      primaryHost: process.env.HAVEN_PRIMARY_HOST,
      secret: process.env.OIDC_CLIENT_SECRET,
      pem: readFileSync('/run/haven-issuer/private.pem')
    }
  });
  const server = createServer({ maxHeaderSize: 16384, requestTimeout: 15000 }, gate);
  server.listen(8080, '0.0.0.0', () => console.log('Haven Discord authorization service listening'));
}
