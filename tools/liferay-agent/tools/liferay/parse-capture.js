#!/usr/bin/env node
'use strict';

// Parses a request captured from browser DevTools ("Copy as cURL") and prints the
// form parameters without exposing the session cookie or any auth header.
//
// Capture a real template save in Liferay, save it to a file, then:
//   node tools/liferay/parse-capture.js liferay/capture.txt

const fs = require('fs');

const SECRET_KEYS = /^(cookie|authorization|x-csrf-token|p_auth|p_p_auth)$/i;
const SECRET_PARAMS = /(p_auth|p_p_auth|formDate|_csrf)/i;

function unquote(s) {
  return s.replace(/^\$?['"]/, '').replace(/['"]$/, '');
}

// Bash ANSI-C quoting ($'...') is what Chrome emits for multipart bodies.
function unescapeAnsiC(s) {
  return s
    .replace(/\\r/g, '\r')
    .replace(/\\n/g, '\n')
    .replace(/\\t/g, '\t')
    .replace(/\\'/g, "'")
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, '\\');
}

function parse(raw) {
  const text = raw.replace(/\\\r?\n/g, ' ').replace(/\^\r?\n/g, ' ');

  const urlMatch = text.match(/curl\s+(?:-[A-Za-z-]+\s+)*['"]([^'"]+)['"]/);
  const url = urlMatch ? urlMatch[1] : null;

  const headers = [];
  const headerRe = /-H\s+(['"])(.*?)\1/g;
  let m;
  while ((m = headerRe.exec(text))) {
    const [name, ...rest] = m[2].split(':');
    headers.push({ name: name.trim(), value: rest.join(':').trim() });
  }

  const bodies = [];
  const bodyRe = /--data(?:-raw|-binary|-urlencode)?\s+\$?'((?:[^'\\]|\\.)*)'/g;
  while ((m = bodyRe.exec(text))) bodies.push(unescapeAnsiC(m[1]));

  const doubleQuoted = /--data(?:-raw|-binary|-urlencode)?\s+"((?:[^"\\]|\\.)*)"/g;
  while ((m = doubleQuoted.exec(text))) bodies.push(unescapeAnsiC(m[1]));

  return { url, headers, body: bodies.join('\n') };
}

/** Splits a multipart/form-data body into [{name, value}]. */
function parseMultipart(body, contentType) {
  let boundary = (/boundary=([^;\s]+)/.exec(contentType || '') || [])[1];
  if (!boundary) {
    // DevTools "view source" payloads have no headers - read the boundary off line 1.
    const first = body.trimStart().split(/\r?\n/)[0];
    if (/^--\S+$/.test(first)) boundary = first.slice(2);
  }
  if (!boundary) return null;

  const parts = body.split(`--${boundary}`);
  const out = [];
  for (const part of parts) {
    const nameMatch = /name="([^"]*)"/.exec(part);
    if (!nameMatch) continue;
    const split = part.indexOf('\r\n\r\n') !== -1 ? part.indexOf('\r\n\r\n') + 4 : part.indexOf('\n\n') + 2;
    const value = split > 1 ? part.slice(split).replace(/\r?\n--$/, '').trim() : '';
    out.push({ name: nameMatch[1], value });
  }
  return out;
}

function main() {
  const file = process.argv[2];
  if (!file) {
    console.error('Usage: node tools/liferay/parse-capture.js <file-with-copied-curl>');
    process.exit(1);
  }

  if (!fs.existsSync(file)) {
    console.error(`No such file: ${file}`);
    process.exit(1);
  }

  const raw = fs.readFileSync(file, 'utf8');
  const isCurl = /^\s*curl\s/.test(raw);
  const { url, headers, body } = isCurl ? parse(raw) : { url: null, headers: [], body: raw };

  if (isCurl && !url) {
    console.error('No curl URL found. Use DevTools > Network > right-click the request > Copy > Copy as cURL.');
    process.exit(1);
  }

  if (url) {
    const u = new URL(url);
    console.log('METHOD  : POST (assumed from --data)');
    console.log(`HOST    : ${u.origin}`);
    console.log(`PATH    : ${u.pathname}`);
    console.log('');
    console.log('QUERY PARAMETERS');
    console.log('='.repeat(70));
    for (const [k, v] of u.searchParams) {
      console.log(`  ${k.padEnd(40)} ${SECRET_PARAMS.test(k) ? '<redacted - rotates per request>' : v}`);
    }

    console.log('');
    console.log('HEADERS (secrets omitted)');
    console.log('='.repeat(70));
    headers.forEach((h) => {
      if (SECRET_KEYS.test(h.name)) console.log(`  ${h.name.padEnd(40)} <redacted>`);
      else console.log(`  ${h.name.padEnd(40)} ${h.value}`);
    });
  } else {
    console.log('Reading file as a raw request payload (no curl command found).');
  }

  console.log('');
  console.log('FORM PARAMETERS');
  console.log('='.repeat(70));

  const contentType = (headers.find((h) => /^content-type$/i.test(h.name)) || {}).value;
  const multipart = body ? parseMultipart(body, contentType) : null;
  const entries = multipart || (body ? [...new URLSearchParams(body)].map(([name, value]) => ({ name, value })) : []);

  if (!entries.length) {
    console.log('  (none captured)');
    console.log('');
    console.log('Tip: DevTools > Network > the request > Payload tab > "view source" >');
    console.log('     select all, copy, and save that text on its own to a file.');
  } else {
    const seen = new Set();
    for (const { name, value } of entries) {
      if (seen.has(name)) continue;
      seen.add(name);
      const shown = SECRET_PARAMS.test(name) ? '<redacted - rotates per request>' : value;
      console.log(`  ${name}`);
      console.log(`      = ${String(shown).replace(/\s+/g, ' ').slice(0, 200)}`);
    }
  }
  console.log('');
  console.log('Nothing above includes your session cookie. Safe to share.');
}

main();
