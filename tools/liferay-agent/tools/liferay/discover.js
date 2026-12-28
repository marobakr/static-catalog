#!/usr/bin/env node
'use strict';

// Probes a Liferay 7.4 instance to answer the questions needed before any
// structure/template automation can be written:
//   - do my credentials work?
//   - what portal version is this?
//   - is JSONWS enabled? (required for DDM template creation)
//   - does headless-delivery support POST /content-structures on this build?
//   - which sites exist, and what are their groupIds?
//
// Usage:
//   node tools/liferay/discover.js                    full probe
//   node tools/liferay/discover.js --probe-site 664   also test a specific groupId
//   node tools/liferay/discover.js save-password      store Basic-auth password
//   node tools/liferay/discover.js save-cookie        store a browser session cookie
//   node tools/liferay/discover.js save-oauth-secret  store OAuth2 client secret
//
// Writes a machine-readable summary to liferay/discovery.json.

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const {
  BASE_URL,
  CRED_BASIC,
  CRED_OAUTH,
  CRED_COOKIE,
  config,
  request,
  authRequest,
  getAuthHeaders,
  requestTokenResponse,
  readCredential,
  saveCredential,
  hasCorporateCA,
} = require('./client');

const OUT_FILE = path.join(__dirname, '..', '..', 'liferay', 'discovery.json');

const argv = process.argv.slice(2);
const command = argv.find((a) => !a.startsWith('-'));
const probeSiteIdx = argv.indexOf('--probe-site');
const probeSiteId = probeSiteIdx !== -1 ? argv[probeSiteIdx + 1] : config.siteId || '664';

// ---------------------------------------------------------------- credentials

function promptSecret(label, target, user) {
  process.stdout.write(`Paste ${label} and press Enter: `);
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: false });
  rl.once('line', (line) => {
    const secret = line.trim();
    if (!secret) {
      process.stderr.write('Empty value, aborting.\n');
      process.exit(1);
    }
    saveCredential(target, user, secret);
    process.stdout.write(`Saved to Windows Credential Manager as "${target}".\n`);
    process.exit(0);
  });
}

if (command === 'save-password') {
  promptSecret('your Liferay password', CRED_BASIC, process.env.LIFERAY_USER || config.user || 'liferay');
  return;
}
if (command === 'save-oauth-secret') {
  promptSecret('your OAuth2 client secret', CRED_OAUTH, process.env.LIFERAY_CLIENT_ID || config.clientId || 'liferay');
  return;
}
if (command === 'save-cookie') {
  promptSecret('the whole browser "cookie:" header value', CRED_COOKIE, 'session');
  return;
}

if (command === 'auth-debug') {
  authDebug();
  return;
}

if (command === 'token-info') {
  tokenInfo();
  return;
}

if (command === 'get') {
  rawGet(argv[argv.indexOf('get') + 1]);
  return;
}

if (command === 'gql') {
  graphql(argv[argv.indexOf('gql') + 1]);
  return;
}

if (command === 'jsonws') {
  jsonws(argv[argv.indexOf('jsonws') + 1]);
  return;
}

if (command === 'methods') {
  methods(argv[argv.indexOf('methods') + 1]);
  return;
}

if (command === 'header-test') {
  headerTest();
  return;
}

if (command === 'headless') {
  headless(argv[argv.indexOf('headless') + 1]);
  return;
}

if (command === 'api') {
  api(argv[argv.indexOf('api') + 1]);
  return;
}

// ---------------------------------------------------------------- reporting

const report = {
  baseUrl: BASE_URL,
  probedAt: new Date().toISOString(),
  corporateCALoaded: hasCorporateCA,
  connectivity: null,
  authentication: null,
  portalVersion: null,
  jsonws: null,
  headlessDelivery: null,
  probedSite: null,
  sites: [],
  recommendations: [],
};

const ok = (s) => `  [OK]    ${s}`;
const bad = (s) => `  [FAIL]  ${s}`;
const warn = (s) => `  [WARN]  ${s}`;
const info = (s) => `          ${s}`;

function log(s) {
  process.stdout.write(s + '\n');
}

function section(title) {
  log('');
  log(title);
  log('-'.repeat(title.length));
}

/** Liferay stamps this header on most responses; cheapest version signal we have. */
function captureVersionHeader(res) {
  const v = res.headers && (res.headers['liferay-portal'] || res.headers['Liferay-Portal']);
  if (v && !report.portalVersion) report.portalVersion = v;
}

// ---------------------------------------------------------------- probes

async function probeConnectivity() {
  section('1. Connectivity');
  try {
    const res = await request('GET', '/', { timeout: 15000 });
    captureVersionHeader(res);
    report.connectivity = { reachable: true, status: res.status };
    log(ok(`${BASE_URL} reachable (HTTP ${res.status})`));
    return true;
  } catch (err) {
    report.connectivity = { reachable: false, error: err.message };
    log(bad(`Cannot reach ${BASE_URL}`));
    log(info(err.message));
    const altnames = /altnames: (.+)$/.exec(err.message);
    if (altnames) {
      const names = altnames[1].split(',').map((s) => s.trim().replace(/^DNS:/i, ''));
      log(info('The host presents a certificate issued for other names.'));
      log(info('If that is expected for this environment, allow them explicitly:'));
      log(info(`  $env:LIFERAY_TLS_ALLOWED_HOSTS = "${names.join(',')}"`));
      report.recommendations.push(`Set LIFERAY_TLS_ALLOWED_HOSTS=${names.join(',')}`);
    } else if (/certificate|self.signed|CERT_/i.test(err.message)) {
      log(info('TLS issue. Export the certificate chain with:'));
      log(info('  powershell -File tools/liferay/export-ca.ps1'));
      report.recommendations.push('Export corporate CA chain to tools/vodafone-ca.pem');
    }
    if (/ENOTFOUND|EAI_AGAIN|ETIMEDOUT/i.test(err.message)) {
      log(info('Host did not resolve or timed out — are you on the corporate network/VPN?'));
    }
    return false;
  }
}

// headless-admin-user is admin-only, so a 403 there proves nothing about the login itself.
// JSONWS user/get-current-user works for any authenticated account, which makes it the
// reliable signal; the rest of the ladder maps out what this account is allowed to do.
const AUTH_PROBES = [
  { label: 'headless-delivery openapi', path: '/o/headless-delivery/v1.0/openapi.json', accessOnly: true },
  { label: 'headless-admin-user my-user-account', path: '/o/headless-admin-user/v1.0/my-user-account' },
  { label: 'JSONWS user/get-current-user', path: '/api/jsonws/user/get-current-user' },
];

function extractUser(body) {
  if (!body || body.exception || body.error) return null;
  const id = body.userId || body.id;
  if (!id) return null;
  return {
    userId: String(id),
    name: body.name || [body.firstName, body.lastName].filter(Boolean).join(' ').trim(),
    email: body.emailAddress,
    screenName: body.screenName,
  };
}

let credentialsAvailable = true;

async function probeAuth() {
  section('2. Authentication');
  report.authentication = { ok: false, attempts: [] };

  for (const probe of AUTH_PROBES) {
    let res;
    try {
      res = await authRequest('GET', probe.path, { timeout: 15000 });
    } catch (err) {
      const noCreds = /No Liferay credentials configured/.test(err.message);
      if (noCreds) credentialsAvailable = false;
      log(warn(`${probe.label} \u2192 ${err.message.split('\n')[0]}`));
      report.authentication.attempts.push({ path: probe.path, error: err.message });
      if (noCreds) {
        err.message.split('\n').slice(1).forEach((l) => log(info(l)));
        report.authentication.error = err.message;
        return false;
      }
      continue;
    }
    captureVersionHeader(res);

    const user = res.status === 200 ? extractUser(res.json) : null;
    const success = probe.accessOnly ? res.status === 200 : Boolean(user);
    report.authentication.attempts.push({ path: probe.path, status: res.status, ok: success });

    if (success) {
      if (!report.authentication.ok) {
        Object.assign(report.authentication, { ok: true, via: probe.label }, user || {});
        log(
          ok(
            user
              ? `Authenticated as ${user.name || user.email || user.screenName} (userId ${user.userId})`
              : `Credentials accepted \u2014 ${probe.label} returned 200 (guests get 403 here)`
          )
        );
      } else if (user && !report.authentication.userId) {
        Object.assign(report.authentication, user);
        log(info(`Identified as ${user.name || user.email} (userId ${user.userId})`));
      }
      if (res.json && Array.isArray(res.json.roleBriefs)) {
        report.authentication.roles = res.json.roleBriefs.map((r) => r.name);
        log(info(`Roles: ${report.authentication.roles.join(', ')}`));
      }
    } else {
      const msg = res.json && (res.json.message || res.json.title || res.json.exception);
      log(warn(`${probe.label} → HTTP ${res.status}${msg ? ` — ${String(msg).slice(0, 120)}` : ''}`));
    }
  }

  if (report.authentication.ok) {
    const denied = report.authentication.attempts.filter((a) => !a.ok);
    if (denied.length) {
      log(info('Some admin APIs are denied for this account — that is expected for a non-portal-admin.'));
      log(info('It does not block structure/template work as long as you have site permissions.'));
    }
    return true;
  }

  log(bad('Login not confirmed by any probe'));
  log(info('If every probe returned 401: username or password is wrong.'));
  log(info('If every probe returned 403: the account exists but headless/JSONWS access is denied.'));
  log(info('Continuing anyway — the site probes below will show what this account can reach.'));
  return false;
}

async function probePortalVersion() {
  section('3. Portal version');
  const res = await request('GET', '/api/jsonws/portal/get-build-number');
  captureVersionHeader(res);
  if (res.status === 200 && res.json != null) {
    report.portalVersion = report.portalVersion || String(res.json);
    log(ok(`Build number: ${res.json}`));
  } else if (report.portalVersion) {
    log(ok(`Liferay-Portal header: ${report.portalVersion}`));
  } else {
    log(warn('Version not exposed. Read it from Control Panel > System > Server Administration.'));
    report.recommendations.push('Confirm exact Liferay version manually via Server Administration');
  }
}

async function probeJsonws() {
  section('4. JSONWS (required for DDM template creation)');
  const res = await request('GET', '/api/jsonws');
  captureVersionHeader(res);
  const enabled = res.status === 200 && /json(ws)?/i.test(res.text);
  report.jsonws = { enabled, status: res.status };
  if (enabled) {
    log(ok('JSONWS is reachable — ddm.ddmtemplate/add-template should be usable'));
  } else {
    log(warn(`JSONWS not reachable (HTTP ${res.status})`));
    log(info('Template creation will need the LAR / Site Initializer route instead.'));
    report.recommendations.push('JSONWS disabled — plan template creation via Site Initializer import');
  }
}

async function probeHeadlessDelivery() {
  section('5. headless-delivery capabilities');
  const res = await authRequest('GET', '/o/headless-delivery/v1.0/openapi.json');
  captureVersionHeader(res);

  if (res.status !== 200 || !res.json || !res.json.paths) {
    report.headlessDelivery = { available: false, status: res.status };
    log(bad(`Could not read OpenAPI spec (HTTP ${res.status})`));
    return;
  }

  const paths = res.json.paths;
  const methodsFor = (p) => Object.keys(paths[p] || {}).map((m) => m.toUpperCase()).sort();

  const structuresPath = Object.keys(paths).find((p) => /sites\/\{siteId\}\/content-structures$/.test(p));
  const templatesPath = Object.keys(paths).find((p) => /content-structures\/\{contentStructureId\}\/content-templates$/.test(p));
  const contentsPath = Object.keys(paths).find((p) => /sites\/\{siteId\}\/structured-contents$/.test(p));

  const structureMethods = structuresPath ? methodsFor(structuresPath) : [];
  const templateMethods = templatesPath ? methodsFor(templatesPath) : [];
  const contentMethods = contentsPath ? methodsFor(contentsPath) : [];

  report.headlessDelivery = {
    available: true,
    apiVersion: res.json.info && res.json.info.version,
    contentStructures: { path: structuresPath, methods: structureMethods },
    contentTemplates: { path: templatesPath, methods: templateMethods },
    structuredContents: { path: contentsPath, methods: contentMethods },
    canCreateStructures: structureMethods.includes('POST'),
    canCreateTemplates: templateMethods.includes('POST'),
  };

  log(ok(`OpenAPI spec readable (API version ${report.headlessDelivery.apiVersion || 'unknown'})`));
  log(info(`content-structures    : ${structureMethods.join(', ') || 'not present'}`));
  log(info(`content-templates     : ${templateMethods.join(', ') || 'not present'}`));
  log(info(`structured-contents   : ${contentMethods.join(', ') || 'not present'}`));

  if (report.headlessDelivery.canCreateStructures) {
    log(ok('Structures CAN be created via headless-delivery'));
  } else {
    log(warn('Structures CANNOT be created via headless-delivery on this build'));
    log(info('Fall back to JSONWS ddm.ddmstructure/add-structure.'));
    report.recommendations.push('Use JSONWS ddm.ddmstructure/add-structure for structure creation');
  }
  if (!report.headlessDelivery.canCreateTemplates) {
    log(info('Templates are read-only here, as expected — JSONWS remains the path for step 3.'));
  }
}

async function probeSpecificSite(siteId) {
  section(`6. Probing site "${siteId}" (from your CMS URL)`);
  const res = await authRequest(
    'GET',
    `/o/headless-delivery/v1.0/sites/${encodeURIComponent(siteId)}/content-structures?page=1&pageSize=1`
  );
  captureVersionHeader(res);

  if (res.status === 200 && res.json) {
    report.probedSite = { siteId, valid: true, contentStructureCount: res.json.totalCount };
    log(ok(`${siteId} is a valid groupId — ${res.json.totalCount} content structure(s) visible`));
    return true;
  }

  report.probedSite = { siteId, valid: false, status: res.status };
  log(warn(`${siteId} is not usable as a groupId (HTTP ${res.status})`));
  log(info('It is probably a friendly-URL segment. The site list below has the real IDs.'));
  return false;
}

async function probeSites() {
  section('7. Site / groupId discovery');

  const candidates = [
    { label: 'headless-admin-user my sites', path: '/o/headless-admin-user/v1.0/my-user-account/sites' },
    { label: 'headless-site sites', path: '/o/headless-site/v1.0/sites' },
    { label: 'headless-admin-user sites', path: '/o/headless-admin-user/v1.0/sites' },
    { label: 'JSONWS get-user-sites-groups', path: '/api/jsonws/group/get-user-sites-groups' },
  ];

  for (const c of candidates) {
    const res = await authRequest('GET', c.path);
    captureVersionHeader(res);
    if (res.status !== 200 || !res.json) continue;

    const items = Array.isArray(res.json) ? res.json : res.json.items;
    if (!Array.isArray(items) || items.length === 0) continue;

    report.sites = items.map((s) => ({
      id: String(s.id || s.groupId || s.siteId || ''),
      name: s.name || s.descriptiveName || (s.nameCurrentValue ?? ''),
      friendlyUrl: s.friendlyUrlPath || s.friendlyURL || '',
      key: s.key || s.groupKey || '',
    }));
    report.siteSource = c.path;

    log(ok(`Found ${report.sites.length} site(s) via ${c.label}`));
    log('');
    log('  groupId      friendlyURL                     name');
    log('  ' + '-'.repeat(74));
    for (const s of report.sites) {
      log(`  ${String(s.id).padEnd(12)} ${String(s.friendlyUrl).padEnd(31)} ${s.name}`);
    }

    const match = report.sites.find(
      (s) => String(s.id) === String(probeSiteId) || String(s.friendlyUrl).replace(/^\//, '') === String(probeSiteId)
    );
    if (match) {
      log('');
      log(ok(`"${probeSiteId}" from your URL maps to groupId ${match.id} — "${match.name}"`));
      report.resolvedSiteId = String(match.id);
    }
    return;
  }

  log(warn('No site-listing endpoint responded successfully.'));
  log(info('Workaround: open Liferay > Control Panel > Sites, select the site, and read the'));
  log(info('groupId from the browser URL (…/group/<groupId>/… or the _x_groupId parameter).'));
  report.recommendations.push('Obtain groupId manually from Control Panel > Sites');
}

// ---------------------------------------------------------------- main

(async () => {
  log('');
  log(`Liferay discovery — ${BASE_URL}`);
  log('='.repeat(60));

  if (!(await probeConnectivity())) {
    writeReport();
    process.exit(1);
  }

  await probeAuth();
  await probePortalVersion();
  await probeJsonws();

  // Run regardless of the auth verdict: site-level permissions are independent of the
  // admin APIs probed above, so these may well succeed even when those returned 403.
  if (credentialsAvailable) {
    await probeHeadlessDelivery();
    await probeSpecificSite(probeSiteId);
    await probeSites();
  } else {
    log('');
    log(warn('Skipping capability and site probes — no credentials are configured yet.'));
    log(info('Set your login once in liferay/config.json ("user"), then store the password:'));
    log(info('  node tools/liferay/discover.js save-password'));
  }

  section('Summary');
  log(`  Portal version        : ${report.portalVersion || 'unknown'}`);
  log(`  Authenticated         : ${report.authentication && report.authentication.ok ? 'yes' : 'no'}`);
  log(`  JSONWS enabled        : ${report.jsonws ? (report.jsonws.enabled ? 'yes' : 'no') : 'unknown'}`);
  log(
    `  Create structures API : ${
      report.headlessDelivery
        ? report.headlessDelivery.canCreateStructures
          ? 'headless-delivery'
          : 'JSONWS fallback needed'
        : 'unknown'
    }`
  );
  log(`  Resolved siteId       : ${report.resolvedSiteId || (report.probedSite && report.probedSite.valid ? probeSiteId : 'not resolved')}`);
  if (report.recommendations.length) {
    log('');
    log('  Follow-ups:');
    report.recommendations.forEach((r) => log(`    - ${r}`));
  }

  writeReport();
  log('');
  log(`Full report written to liferay/discovery.json`);
  log('');
})().catch((err) => {
  process.stderr.write(`\nUnexpected error: ${err.message}\n`);
  writeReport();
  process.exit(1);
});

function writeReport() {
  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(report, null, 2) + '\n', 'utf8');
}

// Liferay rejects session-authenticated /api/jsonws calls without its CSRF token,
// which is only published inside rendered portal pages as Liferay.authToken.
async function fetchAuthToken(auth) {
  for (const page of ['/c/portal/login', '/', '/group/vodafone']) {
    const res = await request('GET', page, { headers: auth, timeout: 30000 }).catch(() => null);
    if (!res || !res.text) continue;
    const match = /Liferay\.authToken\s*=\s*['"]([^'"]+)['"]/.exec(res.text) ||
      /[?&]p_auth=([A-Za-z0-9]+)/.exec(res.text);
    if (match) return { token: match[1], page, status: res.status };
  }
  return null;
}

// Liferay returns localizable fields as {en_US: "..."} maps rather than strings.
function label(value) {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[config.defaultLocale || 'en_US'] || Object.values(value)[0] || '';
}

// Generic authenticated GET through the CSRF-aware client.
async function api(target) {
  if (!target) {
    log('Usage: api /o/headless-delivery/v1.0/sites/<siteId>/content-structures');
    return;
  }

  const res = await authRequest('GET', target, { timeout: 30000 })
    .catch((e) => ({ status: 'ERR', text: e.message, headers: {} }));

  log('');
  log(`GET ${target} -> ${res.status}`);
  log('='.repeat(70));

  if (res.json && Array.isArray(res.json.items)) {
    log(`totalCount: ${res.json.totalCount}`);
    res.json.items.forEach((i) => log(`  ${i.id}  ${label(i.name) || label(i.title) || ''}`));
  } else {
    log(res.json ? JSON.stringify(res.json, null, 2).slice(0, 3000) : String(res.text || '').slice(0, 800));
  }
  log('');
}

// Liferay's own admin UI calls the headless APIs with the session cookie plus an
// x-csrf-token header; without it the request is treated as unauthenticated.
async function headless(target) {
  const p = target || '/o/headless-admin-user/v1.0/my-user-account';

  let auth = {};
  try {
    auth = await getAuthHeaders();
  } catch (err) {
    log(`No credentials: ${err.message.split('\n')[0]}`);
  }

  if (!auth.Cookie) {
    log('This test needs a browser session cookie:');
    log("  $env:LIFERAY_COOKIE='JSESSIONID=<value from DevTools>'");
    return;
  }

  const found = await fetchAuthToken(auth);
  if (!found) {
    log('Could not read Liferay.authToken - the session cookie is not logged in.');
    return;
  }
  log(`csrf token: ${found.token}`);

  const variants = [
    { label: 'cookie only', headers: { ...auth, Accept: 'application/json' } },
    { label: 'cookie + x-csrf-token', headers: { ...auth, Accept: 'application/json', 'x-csrf-token': found.token } },
    { label: 'cookie + p_auth query', headers: { ...auth, Accept: 'application/json' }, query: `p_auth=${encodeURIComponent(found.token)}` },
  ];

  log('');
  log(`GET ${p}`);
  log('='.repeat(70));

  for (const v of variants) {
    const url = v.query ? `${p}${p.includes('?') ? '&' : '?'}${v.query}` : p;
    const res = await request('GET', url, { headers: v.headers, timeout: 30000 })
      .catch((e) => ({ status: 'ERR', text: e.message, headers: {} }));
    log(`${String(res.status).padEnd(5)} ${v.label}`);
    log(`      ${String(res.text || '').replace(/\s+/g, ' ').slice(0, 220)}`);
  }
  log('');
}

// Sends the SAME client credentials two ways to the one endpoint known to work:
// in the POST body, then in an Authorization header. Liferay accepts both, so a
// discrepancy means the Authorization header is being stripped before it arrives.
async function headerTest() {
  const id = process.env.LIFERAY_CLIENT_ID || config.clientId;
  const secret = process.env.LIFERAY_CLIENT_SECRET || readCredential(CRED_OAUTH);

  if (!id || !secret) {
    log('Need clientId in liferay/config.json and the secret in Credential Manager.');
    log('Run: node tools/liferay/discover.js save-oauth-secret');
    return;
  }

  const inBody = await request('POST', '/o/oauth2/token', {
    form: { grant_type: 'client_credentials', client_id: id, client_secret: secret },
    timeout: 30000,
  }).catch((e) => ({ status: 'ERR', text: e.message, headers: {} }));

  const basic = Buffer.from(`${id}:${secret}`).toString('base64');
  const inHeader = await request('POST', '/o/oauth2/token', {
    headers: { Authorization: `Basic ${basic}` },
    form: { grant_type: 'client_credentials' },
    timeout: 30000,
  }).catch((e) => ({ status: 'ERR', text: e.message, headers: {} }));

  const ok = (r) => (r.json && r.json.access_token ? 'TOKEN ISSUED' : `no token (${(r.json && r.json.error) || 'n/a'})`);

  log('');
  log('Same credentials, two transports, same endpoint:');
  log('-'.repeat(60));
  log(`credentials in POST body     : ${String(inBody.status).padEnd(5)} ${ok(inBody)}`);
  log(`credentials in Authorization : ${String(inHeader.status).padEnd(5)} ${ok(inHeader)}`);
  log('');

  if (inBody.json && inBody.json.access_token && !(inHeader.json && inHeader.json.access_token)) {
    log('=> The Authorization header is NOT reaching Liferay. This is why every');
    log('   headless call returns 403: the identity never arrives. Infrastructure fix.');
  } else if (inHeader.json && inHeader.json.access_token) {
    log('=> The Authorization header DOES reach Liferay, so the 403 is a Liferay');
    log('   authorization decision. Check Service Access Policy / OAuth2 app permissions.');
  } else {
    log('=> Inconclusive: neither transport issued a token. Check the client secret.');
  }
  log('');
}

// JSONWS is strict about parameter names, so the signatures must be read from
// the portal's own discovery document rather than guessed.
async function methods(filter) {
  let auth = {};
  try {
    auth = await getAuthHeaders();
  } catch (err) {
    log(`No credentials: ${err.message.split('\n')[0]}`);
  }

  const found = await fetchAuthToken(auth);
  if (!found) {
    log('Could not find Liferay.authToken. Is the session cookie logged in?');
    return;
  }

  const needle = (filter || '').toLowerCase();
  const contexts = ['', 'dynamic-data-mapping', 'journal'];
  for (const ctx of contexts) {
    const q = `/api/jsonws?discover${ctx ? `&contextName=${ctx}` : ''}&p_auth=${encodeURIComponent(found.token)}`;
    const res = await request('GET', q, { headers: auth, timeout: 60000 })
      .catch((e) => ({ status: 'ERR', text: e.message, headers: {} }));

    log('');
    log(`context "${ctx || '(portal)'}" -> status ${res.status}, ${String(res.text || '').length} bytes`);

    const dump = path.join(__dirname, '..', '..', 'liferay', `jsonws-${ctx || 'portal'}.json`);
    fs.writeFileSync(dump, String(res.text || ''), 'utf8');
    log(`saved -> ${dump}`);

    if (!res.json) {
      log(String(res.text || '').slice(0, 300));
      continue;
    }

    const services = Array.isArray(res.json) ? res.json : Object.values(res.json).flat();
    if (!Array.isArray(services) || !services.length) {
      log(`shape: ${Array.isArray(res.json) ? 'array' : typeof res.json}, keys: ${Object.keys(res.json).slice(0, 10).join(', ')}`);
      log(JSON.stringify(res.json).slice(0, 400));
      continue;
    }

    services.forEach((svc) => {
      (svc.methods || []).forEach((m) => {
        const sig = `${svc.path || ''}${m.path || ''}`;
        if (needle && !sig.toLowerCase().includes(needle)) return;
        const params = (m.parameters || []).map((p) => `${p.type} ${p.name}`).join(', ');
        log(`  ${sig}(${params})`);
      });
    });
  }
  log('');
}

async function jsonws(method) {
  const target = method || 'user/get-current-user';
  let auth = {};
  try {
    auth = await getAuthHeaders();
  } catch (err) {
    log(`No credentials: ${err.message.split('\n')[0]}`);
  }

  log('');
  log(`auth: ${Object.keys(auth).join(', ') || '(anonymous)'}`);

  // p_auth is a CSRF guard for session-cookie callers; header auth does not need it.
  let url = `/api/jsonws/${target}`;
  if (auth.Cookie) {
    const found = await fetchAuthToken(auth);
    if (!found) {
      log('Could not find Liferay.authToken in any portal page.');
      log('The session cookie is probably not logged in. Copy a fresh JSESSIONID.');
      return;
    }
    log(`p_auth token found on ${found.page} (status ${found.status})`);
    url += `${target.includes('?') ? '&' : '?'}p_auth=${encodeURIComponent(found.token)}`;
  }

  log(`GET ${url}`);
  log('='.repeat(70));

  const res = await request('GET', url, { headers: auth, timeout: 30000 })
    .catch((e) => ({ status: 'ERR', text: e.message, headers: {} }));

  log(`status: ${res.status}`);
  log(`content-type: ${res.headers['content-type'] || '-'}`);
  log(res.json ? JSON.stringify(res.json, null, 2).slice(0, 3000) : String(res.text || '').slice(0, 600));
  log('');
}

// The gateway blocks /o/headless-* but allows /o/graphql, which exposes the same
// operations. This command probes whether credentials survive on that route.
async function graphql(query) {
  if (!query) {
    log('Usage: node tools/liferay/discover.js gql "{ myUserAccount { id name } }"');
    return;
  }

  let auth = {};
  try {
    auth = await getAuthHeaders();
  } catch (err) {
    log(`No credentials: ${err.message.split('\n')[0]}`);
  }

  log('');
  log(`POST /o/graphql`);
  log(`auth: ${Object.keys(auth).join(', ') || '(anonymous)'}`);
  log(`query: ${query}`);
  log('='.repeat(70));

  const res = await request('POST', '/o/graphql', {
    headers: { ...auth, 'Content-Type': 'application/json' },
    body: { query },
    timeout: 30000,
  }).catch((e) => ({ status: 'ERR', text: e.message, headers: {} }));

  log(`status: ${res.status}`);
  Object.entries(res.headers || {}).forEach(([k, v]) => log(`  ${k}: ${v}`));
  log(`body length: ${String(res.text || '').length}`);
  log(res.json ? JSON.stringify(res.json, null, 2).slice(0, 4000) : String(res.text || '').slice(0, 1000));
  log('');
}

// Full request/response dump for one path, for diagnosing proxy or policy interference.
async function rawGet(target) {
  if (!target) {
    log('Usage: node tools/liferay/discover.js get <path>');
    return;
  }
  log('');
  log(`GET ${target}`);
  log('='.repeat(70));

  for (const mode of ['anonymous', 'authenticated']) {
    let headers = {};
    if (mode === 'authenticated') {
      try {
        headers = await getAuthHeaders();
      } catch (err) {
        log(`${mode}: ${err.message.split('\n')[0]}`);
        continue;
      }
    }
    const res = await request('GET', target, { headers, timeout: 20000 }).catch((e) => ({
      status: 'ERR',
      headers: {},
      text: e.message,
    }));

    log('');
    log(`--- ${mode} ---`);
    log(`sent headers: ${Object.keys(headers).join(', ') || '(none)'}`);
    Object.entries(headers).forEach(([k, v]) => log(`  ${k}: ${String(v).slice(0, 60)}... (${String(v).length} chars)`));
    log(`status: ${res.status}`);
    Object.entries(res.headers || {}).forEach(([k, v]) => log(`  ${k}: ${v}`));
    log(`body: ${String(res.text || '').replace(/\s+/g, ' ').slice(0, 400)}`);
  }
  log('');
}

// Reports what the OAuth2 token actually grants. A token with an empty or missing `scope`
// explains blanket 403s just as well as a rejected login does.
async function tokenInfo() {
  log('');
  log('OAuth2 token diagnostic');
  log('='.repeat(70));
  log(`Client ID: ${process.env.LIFERAY_CLIENT_ID || config.clientId || '(none configured)'}`);
  log('');

  let res;
  try {
    res = await requestTokenResponse();
  } catch (err) {
    log(`  Could not request a token: ${err.message}`);
    return;
  }

  log(`  token endpoint status : ${res.status}`);
  if (res.status >= 400 || !res.json) {
    log(`  response              : ${String(res.text || '').replace(/\s+/g, ' ').slice(0, 400)}`);
    log('');
    log('  invalid_client        -> client ID or secret is wrong');
    log('  unauthorized_client   -> Client Credentials grant type not enabled on the app');
    log('');
    return;
  }

  const { access_token: token, ...meta } = res.json;
  log(`  token received        : ${token ? `yes (${token.length} chars)` : 'NO'}`);
  Object.entries(meta).forEach(([k, v]) => log(`  ${k.padEnd(21)} : ${v}`));

  if (!meta.scope) {
    log('');
    log('  No "scope" returned -> the application has no scopes assigned.');
    log('  That alone causes 403 on every API call. Assign scopes and re-run.');
  }

  if (!token) return;

  log('');
  log('  Calling endpoints with this token:');
  for (const p of [
    '/o/headless-delivery/v1.0/openapi.json',
    '/o/headless-admin-user/v1.0/my-user-account',
  ]) {
    const r = await request('GET', p, {
      headers: { Authorization: `Bearer ${token}` },
      timeout: 15000,
    }).catch((e) => ({ status: 'ERR', text: e.message }));
    log(`    ${String(r.status).padEnd(5)} ${p}`);
    if (r.status !== 200) log(`          ${String(r.text || '').replace(/\s+/g, ' ').slice(0, 160)}`);
  }
  log('');
}

// Distinguishes "credentials rejected" from "credentials ignored". If a deliberately wrong
// password produces the same response as the real one, Basic auth is not being evaluated
// at all and OAuth2 is the only viable path.
async function authDebug() {
  // Must be an endpoint guests cannot read; openapi.json is public on some builds,
  // which makes every case look like a success.
  const target = '/o/headless-admin-user/v1.0/my-user-account';
  const user = process.env.LIFERAY_USER || config.user || '';
  const password = process.env.LIFERAY_PASSWORD || readCredential(CRED_BASIC);
  let real = null;
  let realError = null;
  try {
    real = await getAuthHeaders();
  } catch (e) {
    realError = e.message;
  }

  const basic = (u, p) => ({ Authorization: 'Basic ' + Buffer.from(`${u}:${p}`).toString('base64') });

  const cases = [
    { label: 'no credentials', headers: {} },
    { label: 'deliberately wrong password', headers: basic(user, 'definitely-not-the-password') },
    { label: 'nonexistent user', headers: basic('no-such-user@example.com', 'whatever') },
    { label: 'Basic with your real password', headers: password && user ? basic(user, password) : null },
    { label: 'whatever getAuthHeaders() resolves to', headers: real },
  ];

  log('');
  log(`Auth diagnostic against ${target}`);
  log('='.repeat(70));
  log(`Account under test: ${user || '(none configured)'}`);
  if (realError) log(`  ${realError.split('\n')[0]}`);
  log('');

  for (const c of cases) {
    if (!c.headers) {
      log(`${c.label}\n  skipped \u2014 not configured\n`);
      continue;
    }
    const res = await request('GET', target, { headers: c.headers, timeout: 15000 }).catch((e) => ({
      status: 'ERR',
      text: e.message,
      headers: {},
    }));

    const authHeader = res.headers['www-authenticate'];
    log(`${c.label}`);
    log(`  sent             : ${Object.keys(c.headers).join(', ') || '(nothing)'}`);
    log(`  status           : ${res.status}`);
    if (authHeader) log(`  www-authenticate : ${authHeader}`);
    log(`  body             : ${String(res.text || '').replace(/\s+/g, ' ').slice(0, 180)}`);
    log('');
  }

  log('How to read this:');
  log('  wrong password gives 401, yours gives 200  -> auth works, you are in.');
  log('  wrong password gives 401, yours gives 403  -> login OK, but account lacks API permission.');
  log('  every Basic case identical                 -> Basic auth is disabled; use OAuth2 or a session cookie.');
  log('');
}

