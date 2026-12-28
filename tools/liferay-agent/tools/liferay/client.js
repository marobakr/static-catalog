'use strict';

// Shared HTTP client for Liferay automation scripts.
//
// Auth resolution order:
//   1. LIFERAY_TOKEN                                   → Bearer <token>
//   2. LIFERAY_CLIENT_ID (+ secret)                    → OAuth2 client_credentials
//   3. LIFERAY_USER (+ password)                       → Basic
// Secrets come from env vars first, then Windows Credential Manager.
// TLS: auto-loads tools/vodafone-ca.pem if present (corporate CA).

const https = require('https');
const http = require('http');
const tls = require('tls');
const fs = require('fs');
const path = require('path');
const { execFileSync, execSync } = require('child_process');

const CONFIG_DIR = path.join(__dirname, '..', '..', 'liferay');
const CONFIG_FILE = path.join(CONFIG_DIR, 'config.json');
const LOCAL_CONFIG_FILE = path.join(CONFIG_DIR, 'config.local.json');

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

function isDummyUser(user) {
  if (!user || typeof user !== 'string') return true;
  const trimmed = user.trim().toLowerCase();
  return (
    !trimmed ||
    trimmed === 'user@vodafone.com' ||
    trimmed === 'user@vodafone.com.eg' ||
    trimmed.includes('example.com') ||
    trimmed.includes('dummy') ||
    trimmed.includes('your-email') ||
    trimmed.startsWith('<')
  );
}

function promptUserEmail() {
  try {
    const psCmd = `
Add-Type -AssemblyName Microsoft.VisualBasic;
$email = [Microsoft.VisualBasic.Interaction]::InputBox('Enter your Liferay user email:', 'Liferay Authentication', '');
if ($email) { [Console]::Out.Write($email.Trim()) }
`;
    const res = execSync(`powershell -NoProfile -Command "${psCmd.replace(/\r?\n/g, ' ')}"`, {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'ignore'],
    }).trim();
    return res || null;
  } catch {
    return null;
  }
}

// LIFERAY_ENV=test overlays liferay/config.test.json onto the base config.
// liferay/config.local.json (git-ignored) overlays user-specific overrides.
function loadConfig() {
  const base = readJson(CONFIG_FILE) || {};
  const env = process.env.LIFERAY_ENV;
  let overlay = {};
  if (env) {
    const envConfig = readJson(path.join(CONFIG_DIR, `config.${env}.json`));
    if (!envConfig) {
      process.stderr.write(`WARNING: LIFERAY_ENV=${env} but liferay/config.${env}.json was not found.\n\n`);
    } else {
      overlay = envConfig;
    }
  }

  const localConfig = readJson(LOCAL_CONFIG_FILE) || {};
  let merged = { ...base, ...overlay, ...localConfig };

  if (!process.env.LIFERAY_USER && isDummyUser(merged.user)) {
    const prompted = promptUserEmail();
    if (prompted) {
      merged.user = prompted;
      // Persist to git-ignored config.local.json so the user is only asked once
      try {
        fs.writeFileSync(
          LOCAL_CONFIG_FILE,
          JSON.stringify({ ...localConfig, user: prompted }, null, 2) + '\n',
          'utf8'
        );
        process.stderr.write(`Saved user email to liferay/config.local.json\n`);
      } catch {
        /* ignore write failure */
      }
    }
  }

  return merged;
}

const config = loadConfig();

const BASE_URL = (process.env.LIFERAY_URL || config.baseUrl || 'https://cms-admin.internal.eg.vodafone.com').replace(
  /\/+$/,
  ''
);

const CRED_BASIC = config.credentialTarget || 'liferay-cms-password';
const CRED_OAUTH = config.oauthCredentialTarget || 'liferay-cms-oauth-secret';
const CRED_COOKIE = config.cookieCredentialTarget || 'liferay-cms-cookie';

const caPath = config.caFile
  ? path.join(__dirname, '..', '..', config.caFile)
  : path.join(__dirname, '..', 'vodafone-ca.pem');
const extraCA = fs.existsSync(caPath) ? fs.readFileSync(caPath, 'utf8') : undefined;
const insecure = process.env.LIFERAY_INSECURE === '1';

// Internal hosts often sit behind a load balancer presenting a certificate issued for a
// different name. Listing those names here keeps chain validation intact and relaxes only
// the hostname match.
const allowedCertNames = (process.env.LIFERAY_TLS_ALLOWED_HOSTS || (config.tlsAllowedHosts || []).join(','))
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

let warnedInsecure = false;
let warnedAllowlist = false;
let cachedAuthHeaders = null;
let cachedCsrfToken = null;

function readCredential(target) {
  try {
    const psScript = path.join(__dirname, '..', 'read-credential.ps1');
    const out = execSync(
      `powershell -NoProfile -ExecutionPolicy Bypass -File "${psScript}" "${target}"`,
      { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }
    ).trim();
    return out || null;
  } catch {
    return null;
  }
}

// cmdkey.exe truncates/rejects long values, so a full cookie header cannot go through it.
function saveCredential(target, user, secret) {
  const psScript = path.join(__dirname, '..', 'write-credential.ps1');
  execFileSync(
    'powershell',
    ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', psScript, target, user],
    { input: secret, encoding: 'utf8', stdio: ['pipe', 'pipe', 'inherit'] }
  );
}

function certNames(cert) {
  const names = [];
  if (cert.subject && cert.subject.CN) names.push(cert.subject.CN);
  String(cert.subjectaltname || '')
    .split(',')
    .forEach((entry) => {
      const name = entry.trim().replace(/^(DNS|IP Address):/i, '');
      if (name) names.push(name);
    });
  return names;
}

// Some internal test hosts present a certificate that can never pass normal validation
// (expired, or CN-only with no subjectAltName). Pinning its SHA-256 fingerprint keeps
// protection against interception without disabling verification wholesale.
const pinnedFingerprint = (process.env.LIFERAY_CERT_PIN || config.pinnedCertSha256 || '')
  .toUpperCase()
  .replace(/[^0-9A-F]/g, '');

let warnedPinned = false;

function tlsOptions() {
  const opts = {};
  if (extraCA) opts.ca = extraCA;

  if (pinnedFingerprint) {
    opts.rejectUnauthorized = false;
    if (!warnedPinned) {
      warnedPinned = true;
      process.stderr.write(
        `NOTE: pinning certificate ${pinnedFingerprint.slice(0, 16)}... for ${BASE_URL}.\n` +
          '      Chain and expiry checks are replaced by an exact fingerprint match.\n\n'
      );
    }
    return opts;
  }

  if (allowedCertNames.length) {
    opts.checkServerIdentity = (host, cert) => {
      if (certNames(cert).some((n) => allowedCertNames.includes(n))) return undefined;
      return tls.checkServerIdentity(host, cert);
    };
    if (!warnedAllowlist) {
      warnedAllowlist = true;
      process.stderr.write(
        `NOTE: accepting certificate names [${allowedCertNames.join(', ')}] for ${BASE_URL}.\n` +
          '      Certificate chain is still fully verified; only the hostname match is relaxed.\n\n'
      );
    }
  }

  if (insecure) {
    opts.rejectUnauthorized = false;
    if (!warnedInsecure) {
      warnedInsecure = true;
      process.stderr.write(
        'WARNING: LIFERAY_INSECURE=1 — TLS certificate verification is disabled.\n' +
          '         Use this only to diagnose CA issues, never for writes.\n\n'
      );
    }
  }
  return opts;
}

/**
 * Low-level request. Never throws on HTTP status — returns { status, headers, text, json }.
 */
function request(method, urlOrPath, options = {}) {
  const { headers = {}, body, form, timeout = 30000 } = options;
  const url = new URL(urlOrPath, BASE_URL + '/');
  const mod = url.protocol === 'https:' ? https : http;

  let payload;
  const outHeaders = { Accept: 'application/json', ...headers };

  if (form) {
    payload = new URLSearchParams(form).toString();
    outHeaders['Content-Type'] = 'application/x-www-form-urlencoded';
  } else if (Buffer.isBuffer(body)) {
    // Multipart uploads arrive pre-encoded; the caller owns the Content-Type boundary.
    payload = body;
  } else if (body !== undefined) {
    payload = typeof body === 'string' ? body : JSON.stringify(body);
    outHeaders['Content-Type'] = outHeaders['Content-Type'] || 'application/json';
  }
  if (payload) outHeaders['Content-Length'] = Buffer.byteLength(payload);

  return new Promise((resolve, reject) => {
    const req = mod.request(
      url,
      { method, headers: outHeaders, ...tlsOptions() },
      (res) => {
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => {
          const text = Buffer.concat(chunks).toString('utf8');
          let json = null;
          try {
            json = JSON.parse(text);
          } catch {
            /* not JSON — fine, callers check */
          }
          resolve({ status: res.statusCode, headers: res.headers, text, json, url: url.href });
        });
      }
    );
    req.setTimeout(timeout, () => req.destroy(new Error(`Timeout after ${timeout}ms: ${url.href}`)));

    if (pinnedFingerprint && url.protocol === 'https:') {
      req.on('socket', (socket) => {
        socket.on('secureConnect', () => {
          // On a resumed session the server does not resend its certificate; the pin was
          // already checked during the full handshake that created the cached session.
          if (typeof socket.isSessionReused === 'function' && socket.isSessionReused()) return;

          const actual = String(socket.getPeerCertificate().fingerprint256 || '')
            .toUpperCase()
            .replace(/[^0-9A-F]/g, '');
          if (actual !== pinnedFingerprint) {
            req.destroy(
              new Error(
                `Certificate pin mismatch for ${url.host}.\n` +
                  `  expected ${pinnedFingerprint}\n  actual   ${actual || '(none presented)'}\n` +
                  '  The server certificate changed. Re-verify before updating pinnedCertSha256.'
              )
            );
          }
        });
      });
    }

    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function fetchOAuthToken(clientId, clientSecret) {
  const res = await request('POST', '/o/oauth2/token', {
    form: { grant_type: 'client_credentials', client_id: clientId, client_secret: clientSecret },
  });
  if (res.status >= 400 || !res.json || !res.json.access_token) {
    throw new Error(`OAuth2 token request failed (HTTP ${res.status}): ${res.text.slice(0, 300)}`);
  }
  return res.json.access_token;
}

/** Raw token endpoint response, for diagnosing which scopes were actually granted. */
async function requestTokenResponse() {
  const clientId = process.env.LIFERAY_CLIENT_ID || config.clientId;
  if (!clientId) throw new Error('No clientId configured in liferay/config.json');
  const secret = process.env.LIFERAY_CLIENT_SECRET || readCredential(CRED_OAUTH);
  if (!secret) throw new Error('No client secret stored. Run: node tools/liferay/discover.js save-oauth-secret');
  return request('POST', '/o/oauth2/token', {
    form: { grant_type: 'client_credentials', client_id: clientId, client_secret: secret },
  });
}

async function getAuthHeaders() {
  if (cachedAuthHeaders) return cachedAuthHeaders;

  function basicHeaders() {
    const user = process.env.LIFERAY_USER || config.user;
    if (!user) return null;
    const pw = process.env.LIFERAY_PASSWORD || readCredential(CRED_BASIC);
    if (!pw) return null;
    return { Authorization: 'Basic ' + Buffer.from(`${user}:${pw}`, 'utf8').toString('base64') };
  }

  // A copied browser session wins when present: it is the only thing that works on the
  // production host, where the gateway strips the Authorization header.
  const cookie = process.env.LIFERAY_COOKIE || config.cookie || readCredential(CRED_COOKIE);
  if (cookie) {
    // DevTools copies often carry a "Cookie:" prefix and hard line breaks, both of which
    // are illegal in a header value.
    const cleaned = String(cookie)
      .replace(/^\s*cookie\s*:\s*/i, '')
      .replace(/[\r\n\t]+/g, ' ')
      .trim();
    if (!cleaned) throw new Error('LIFERAY_COOKIE is set but empty after cleanup.');
    cachedAuthHeaders = { Cookie: cleaned };
    return cachedAuthHeaders;
  }

  if (process.env.LIFERAY_TOKEN) {
    cachedAuthHeaders = { Authorization: `Bearer ${process.env.LIFERAY_TOKEN}` };
    return cachedAuthHeaders;
  }

  const clientId = process.env.LIFERAY_CLIENT_ID || config.clientId;
  const secret = clientId && (process.env.LIFERAY_CLIENT_SECRET || readCredential(CRED_OAUTH));
  if (clientId && secret) {
    try {
      cachedAuthHeaders = { Authorization: `Bearer ${await fetchOAuthToken(clientId, secret)}` };
      return cachedAuthHeaders;
    } catch (err) {
      // The client may be registered on a different environment than the one in use.
      const fallback = basicHeaders();
      if (!fallback) throw err;
      process.stderr.write(`NOTE: OAuth2 failed (${err.message.split('\n')[0]}); using Basic auth.\n\n`);
      cachedAuthHeaders = fallback;
      return cachedAuthHeaders;
    }
  }

  const basic = basicHeaders();
  if (basic) {
    cachedAuthHeaders = basic;
    return cachedAuthHeaders;
  }

  if (process.env.LIFERAY_USER || config.user) {
    throw new Error(
      'A user is configured but no password was found.\n' +
        '  Store it once: node tools/liferay/discover.js save-password'
    );
  }

  throw new Error(
    'No Liferay credentials configured. Pick one:\n' +
      '  node tools/liferay/discover.js save-password        (Basic auth)\n' +
      '  $env:LIFERAY_COOKIE = "<browser session cookies>"\n' +
      '  $env:LIFERAY_TOKEN = "<bearer token>"'
  );
}

/**
 * Liferay rejects cookie-authenticated API calls without its CSRF token, on both
 * /o/headless-* and /api/jsonws. The token is only published inside rendered portal
 * pages, so it has to be scraped once per session.
 */
async function getCsrfToken() {
  if (cachedCsrfToken) return cachedCsrfToken;

  const auth = await getAuthHeaders();
  if (!auth.Cookie) return null;

  for (const page of ['/', '/c/portal/login']) {
    const res = await request('GET', page, { headers: auth, timeout: 30000 }).catch(() => null);
    const match = res && res.text && /Liferay\.authToken\s*=\s*['"]([^'"]+)['"]/.exec(res.text);
    if (match) {
      cachedCsrfToken = match[1];
      return cachedCsrfToken;
    }
  }

  throw new Error(
    'Signed in with a session cookie but Liferay.authToken was not found.\n' +
      '  The JSESSIONID is probably expired or not logged in. Copy a fresh one.'
  );
}

/** Authenticated request. Same non-throwing contract as request(). */
async function authRequest(method, urlOrPath, options = {}) {
  const auth = await getAuthHeaders();
  const extra = {};

  if (auth.Cookie) {
    const token = await getCsrfToken();
    if (token) extra['x-csrf-token'] = token;
  }

  return request(method, urlOrPath, {
    ...options,
    headers: { ...auth, ...extra, ...(options.headers || {}) },
  });
}

module.exports = {
  BASE_URL,
  CRED_BASIC,
  CRED_OAUTH,
  CRED_COOKIE,
  config,
  request,
  authRequest,
  getAuthHeaders,
  getCsrfToken,
  requestTokenResponse,
  readCredential,
  saveCredential,
  hasCorporateCA: Boolean(extraCA),
};
