#!/usr/bin/env node
'use strict';

// Determines WHERE a 403 on /o/headless-* comes from: Liferay's authorization layer,
// or something in front of it refusing to pass the request through.
//
// The reliable test is a nonexistent sibling path. If Liferay is serving the prefix it
// answers 404 with a JSON body; a network-level prefix block would refuse everything alike.
// Response headers are NOT a reliable signal here - Apache rewrites cache-control and
// referrer-policy onto every /o/* response, including ones that demonstrably reach Liferay.
//
// Usage:
//   node tools/liferay/reachability.js            anonymous
//   $env:LIFERAY_COOKIE='JSESSIONID=...'; node tools/liferay/reachability.js
//
// With credentials present it also reports whether the headless layer recognises them.

const fs = require('fs');
const path = require('path');
const { BASE_URL, request, getAuthHeaders, config } = require('./client');

const OUT_FILE = path.join(__dirname, '..', '..', 'liferay', 'reachability.txt');
const siteId = config.siteId || '31803';

const PREFIXES = [
  { name: 'headless-delivery', real: '/o/headless-delivery/v1.0/openapi.json', missing: '/o/headless-delivery/v1.0/zz-no-such-path' },
  { name: 'headless-admin-user', real: '/o/headless-admin-user/v1.0/my-user-account', missing: '/o/headless-admin-user/v1.0/zz-no-such-path' },
  { name: 'jsonws', real: '/api/jsonws/user/get-current-user', missing: '/api/jsonws/zz-no-such/zz' },
];

const AUTH_CHECKS = [
  '/o/headless-admin-user/v1.0/my-user-account',
  `/o/headless-delivery/v1.0/sites/${siteId}/content-structures`,
];

async function get(p, headers) {
  return request('GET', p, { headers, timeout: 20000 })
    .catch((e) => ({ status: 'ERR', headers: {}, text: e.message }));
}

async function main() {
  const lines = [];
  const out = (s = '') => {
    lines.push(s);
    console.log(s);
  };

  let auth = {};
  let authLabel = 'anonymous';
  try {
    auth = await getAuthHeaders();
    authLabel = Object.keys(auth).join(', ') || 'anonymous';
  } catch (err) {
    authLabel = `none (${err.message.split('\n')[0]})`;
  }

  out('Liferay reachability and authorization report');
  out(`host       : ${BASE_URL}`);
  out(`generated  : ${new Date().toISOString()}`);
  out(`credentials: ${authLabel}`);
  out('');
  out('1) Is each application served by Liferay?');
  out('   A JSON 404 on a nonexistent path proves Liferay is handling the prefix.');
  out('-'.repeat(74));

  for (const p of PREFIXES) {
    const missing = await get(p.missing);
    const reachable = String(missing.status) === '404';
    out(`${p.name.padEnd(22)} missing-path -> ${String(missing.status).padEnd(5)} ${reachable ? 'SERVED BY LIFERAY' : 'NOT SERVED / BLOCKED'}`);
  }

  out('');
  out('2) Does the headless layer accept our credentials?');
  out('-'.repeat(74));

  for (const p of AUTH_CHECKS) {
    const anon = await get(p);
    const authed = await get(p, auth);
    let verdict;
    if (String(authed.status).startsWith('2')) verdict = 'AUTHORIZED';
    else if (authed.status !== anon.status) verdict = 'credentials changed the outcome';
    else verdict = 'credentials made NO difference';
    out(`${String(anon.status).padEnd(5)} anon | ${String(authed.status).padEnd(5)} auth | ${verdict}`);
    out(`      ${p}`);
    if (!String(authed.status).startsWith('2')) {
      out(`      body: ${String(authed.text || '').slice(0, 200)}`);
    }
  }

  out('');
  out('-'.repeat(74));
  out('If an application is SERVED BY LIFERAY but credentials make no difference, the');
  out('identity is not reaching the /o/* auth verifier. Check Control Panel >');
  out('Security > Service Access Policy, and the OAuth2 application assignment.');

  fs.writeFileSync(OUT_FILE, lines.join('\n'), 'utf8');
  console.log(`\nSaved -> ${OUT_FILE}`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
