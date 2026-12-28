#!/usr/bin/env node
'use strict';

// Fetches an authenticated Liferay admin page and reports the forms it contains:
// action URL, method, and every field name. Used to learn the exact portlet action
// and parameter names for operations that have no REST API (DDM structures/templates),
// without having to capture the request by hand in DevTools.
//
// Usage:
//   tools\liferay\with-session.ps1 ... is not used here; set the cookie yourself:
//   $env:LIFERAY_COOKIE='JSESSIONID=...'
//   node tools/liferay/inspect-form.js "<url or path of the admin page>"

const fs = require('fs');
const path = require('path');
const { authRequest } = require('./client');

const OUT_DIR = path.join(__dirname, '..', '..', 'liferay');

function decode(s) {
  return String(s)
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x2F;/g, '/')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function attr(tag, name) {
  const m = new RegExp(`${name}\\s*=\\s*["']([^"']*)["']`, 'i').exec(tag);
  return m ? decode(m[1]) : '';
}

async function main() {
  const target = process.argv[2];
  if (!target) {
    console.error('Usage: node tools/liferay/inspect-form.js "<url or path>"');
    process.exit(1);
  }

  const res = await authRequest('GET', target, { timeout: 45000 });
  const html = String(res.text || '');

  console.log(`status : ${res.status}`);
  console.log(`bytes  : ${html.length}`);

  if (res.status !== 200) {
    console.log(html.slice(0, 400));
    process.exit(1);
  }

  const dump = path.join(OUT_DIR, 'form-page.html');
  fs.writeFileSync(dump, html, 'utf8');
  console.log(`saved  : ${dump}`);

  const forms = html.match(/<form[\s\S]*?<\/form>/gi) || [];
  console.log(`forms  : ${forms.length}`);

  forms.forEach((form, i) => {
    const open = form.match(/<form[^>]*>/i)[0];
    const action = attr(open, 'action');
    const id = attr(open, 'id') || attr(open, 'name');
    const method = (attr(open, 'method') || 'GET').toUpperCase();

    console.log('');
    console.log(`--- form #${i + 1}  ${id}`);
    console.log(`${method} ${action}`);

    const fields = [];
    const tags = form.match(/<(input|select|textarea)[^>]*>/gi) || [];
    tags.forEach((t) => {
      const name = attr(t, 'name');
      if (!name) return;
      const type = attr(t, 'type') || t.match(/^<(\w+)/)[1].toLowerCase();
      const value = attr(t, 'value');
      fields.push(`  ${type.padEnd(10)} ${name}${value ? ` = ${value.slice(0, 60)}` : ''}`);
    });
    console.log(fields.length ? fields.join('\n') : '  (no named fields - likely rendered by JavaScript)');
  });

  // The DDM editor is a JS app, so the real action often appears only in inline config.
  const cmds = [...new Set((html.match(/(?:javax\.portlet\.action|mvcRenderCommandName|cmd)["'=:\s]+([\w./-]+)/gi) || []))];
  if (cmds.length) {
    console.log('');
    console.log('portlet action hints:');
    cmds.slice(0, 25).forEach((c) => console.log(`  ${c.replace(/\s+/g, ' ')}`));
  }

  const urls = [...new Set(html.match(/[^"'\s]*p_p_lifecycle=1[^"'\s]*/g) || [])];
  if (urls.length) {
    console.log('');
    console.log('action URLs found on the page (p_p_lifecycle=1):');
    urls.slice(0, 15).forEach((u) => console.log(`  ${decode(u).slice(0, 220)}`));
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
