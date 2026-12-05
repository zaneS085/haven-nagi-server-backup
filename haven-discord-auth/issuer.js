'use strict';

const { createHash, createPrivateKey, createPublicKey, randomBytes, sign, timingSafeEqual } = require('node:crypto');

const PREFIX = '/_discord/oidc';
const CALLBACK = '/api/auth/oidc/callback';
const CLIENT = 'haven-discord';
const MAX_CODES = 5000;
const CODE_TTL = 60_000;
const HEX_64 = /^[a-f0-9]{64}$/;
const BASE64URL_43 = /^[A-Za-z0-9_-]{43}$/;
const SUBJECT = /^\d{17,20}$/;
const SCOPES = 'openid profile';

function json(response, status, value) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(value));
}

function go(response, location) {
  response.writeHead(302, { Location: location });
  response.end();
}

function equalSecret(actual, expected) {
  const a = Buffer.from(actual);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

function fields(data, keys) {
  if (!keys.every(key => data.getAll(key).length === 1)) return null;
  return Object.fromEntries(keys.map(key => [key, data.get(key)]));
}

async function tokenBody(request) {
  if (!/^application\/x-www-form-urlencoded(?:\s*;|$)/i.test(request.headers['content-type'] || '')) return null;
  let length = 0;
  const chunks = [];
  for await (const chunk of request) {
    length += chunk.length;
    if (length > 4096) return null;
    chunks.push(chunk);
  }
  return new URLSearchParams(Buffer.concat(chunks).toString('utf8'));
}

function createIssuer({ primaryHost, hosts, secret, pem, currentSession, beginDiscord, time = Date.now }) {
  if (!hosts.includes(primaryHost) || !HEX_64.test(secret)) throw new Error('Invalid Haven SSO configuration');

  const issuer = 'https://' + primaryHost + PREFIX;
  const privateKey = createPrivateKey(pem);
  if (privateKey.asymmetricKeyType !== 'rsa') throw new Error('Haven SSO requires an RSA signing key');
  const publicKey = createPublicKey(privateKey).export({ format: 'jwk' });
  const kid = createHash('sha256').update(publicKey.n).digest('base64url');
  const jwks = { keys: [{ ...publicKey, kid, use: 'sig', alg: 'RS256' }] };
  const discovery = {
    issuer,
    authorization_endpoint: issuer + '/authorize',
    token_endpoint: issuer + '/token',
    jwks_uri: issuer + '/jwks',
    response_types_supported: ['code'],
    grant_types_supported: ['authorization_code'],
    subject_types_supported: ['public'],
    id_token_signing_alg_values_supported: ['RS256'],
    scopes_supported: SCOPES.split(' '),
    token_endpoint_auth_methods_supported: ['client_secret_basic'],
    code_challenge_methods_supported: ['S256']
  };
  const allowedCallbacks = new Map(hosts.map(host => ['https://' + host + CALLBACK, host]));
  const grants = new Map();

  function expireOldCodes() {
    const now = time();
    for (const [code, grant] of grants) {
      if (grant.expires <= now) grants.delete(code);
    }
  }

  function signedIdToken(profile, nonce) {
    const now = Math.floor(time() / 1000);
    const claims = {
      iss: issuer, aud: CLIENT, sub: profile.id, iat: now, exp: now + 90, nonce,
      preferred_username: profile.username,
      name: profile.name,
      picture: profile.picture || undefined
    };
    const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url');
    const message = encode({ alg: 'RS256', kid, typ: 'JWT' }) + '.' + encode(claims);
    return message + '.' + sign('sha256', Buffer.from(message), privateKey).toString('base64url');
  }

  async function authorize(request, response, url, host) {
    const args = fields(url.searchParams, [
      'response_type', 'client_id', 'redirect_uri', 'scope', 'state', 'nonce',
      'code_challenge', 'code_challenge_method'
    ]);
    const callbackHost = allowedCallbacks.get(args?.redirect_uri);
    if (!callbackHost || args.client_id !== CLIENT || args.response_type !== 'code' ||
        args.scope !== SCOPES || args.code_challenge_method !== 'S256' ||
        !HEX_64.test(args.state) || !HEX_64.test(args.nonce) || !BASE64URL_43.test(args.code_challenge)) {
      return json(response, 400, { error: 'invalid_request' });
    }
    // Discord authorization uses the source host's cookie. The allowed
    // callback may still be on either Haven entry point for browser binding.
    if (host !== primaryHost) {
      return go(response, issuer + '/authorize?' + url.searchParams.toString());
    }
    const session = await currentSession(request, host);
    if (!session?.profile || !SUBJECT.test(session.profile.id) || session.oidcState !== args.state) {
      return beginDiscord(response, url, host, args.state);
    }
    session.oidcState = null;
    expireOldCodes();
    if (grants.size >= MAX_CODES) return json(response, 503, { error: 'temporarily_unavailable' });
    const code = randomBytes(32).toString('base64url');
    grants.set(code, { ...args, profile:session.profile, expires:time() + CODE_TTL });
    const target = new URL(args.redirect_uri);
    target.searchParams.set('state', args.state);
    target.searchParams.set('code', code);
    return go(response, target.href);
  }

  async function token(request, response) {
    const credentials = 'Basic ' + Buffer.from(CLIENT + ':' + secret).toString('base64');
    if (!equalSecret(request.headers.authorization || '', credentials)) {
      return json(response, 401, { error: 'invalid_client' });
    }
    const form = await tokenBody(request);
    const args = form && fields(form, ['grant_type', 'code', 'redirect_uri', 'client_id', 'code_verifier']);
    if (!args || args.grant_type !== 'authorization_code' || args.client_id !== CLIENT ||
        !BASE64URL_43.test(args.code_verifier)) return json(response, 400, { error: 'invalid_request' });
    const grant = grants.get(args.code);
    const challenge = createHash('sha256').update(args.code_verifier).digest('base64url');
    if (!grant || grant.expires <= time() || grant.redirect_uri !== args.redirect_uri ||
        !equalSecret(challenge, grant.code_challenge)) return json(response, 400, { error: 'invalid_grant' });
    grants.delete(args.code);
    return json(response, 200, {
      token_type: 'Bearer',
      access_token: randomBytes(32).toString('base64url'),
      expires_in: 90,
      id_token: signedIdToken(grant.profile, grant.nonce)
    });
  }

  return async (request, response, url, host) => {
    if (request.method === 'GET') {
      if (url.pathname === PREFIX + '/.well-known/openid-configuration') return json(response, 200, discovery);
      if (url.pathname === PREFIX + '/jwks') return json(response, 200, jwks);
      if (url.pathname === PREFIX + '/authorize') return await authorize(request, response, url, host);
    }
    if (request.method === 'POST' && url.pathname === PREFIX + '/token' && host === primaryHost) {
      return await token(request, response);
    }
    return json(response, 404, { error: 'not_found' });
  };
}

module.exports = { createIssuer };
