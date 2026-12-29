#!/usr/bin/env node
'use strict';

// Creates a Journal (web content) FreeMarker template against an existing DDM structure.
//
// Liferay 7.4 exposes no write API for DDM templates, so this replays the admin portlet
// form. The action URL carries a p_p_auth token that is regenerated on every page render,
// so it is always scraped immediately before posting, never stored.
//
// Requires a real browser session - Basic auth cannot create a portal session:
//   node tools/liferay/discover.js save-cookie
//
// Usage:
//   node tools/liferay/create-template.js <script.ftl> --structure <id> --name "My Template"
//   add --apply to actually create it
//
// Example:
//   $env:LIFERAY_ENV = "test"
//   node tools/liferay/create-template.js liferay/relation-overlay/template.ftl ^
//     --structure 11963922 --name "Relation Overlay" --apply

const fs = require('fs');
const path = require('path');
const { BASE_URL, config, authRequest } = require('./client');

const NS = '_com_liferay_journal_web_portlet_JournalPortlet_';
const EDIT_PATH =
  '/group/vodafone/~/control_panel/manage' +
  '?p_p_id=com_liferay_journal_web_portlet_JournalPortlet' +
  '&p_p_lifecycle=0&p_p_state=maximized&p_p_mode=view' +
  `&${NS}mvcPath=%2Fedit_ddm_template.jsp`;

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  return i !== -1 ? process.argv[i + 1] : fallback;
}

function decodeEntities(s) {
  return String(s)
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x2F;/g, '/')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function attr(tag, name) {
  const m = new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`, 'i').exec(tag);
  return m ? decodeEntities(m[1]) : '';
}

/** Pulls the form action and the hidden fields Liferay regenerates per render. */
function scrapeForm(html) {
  const form = (html.match(/<form[\s\S]*?<\/form>/gi) || []).find((f) => f.includes(`${NS}fm`));
  if (!form) throw new Error('Template form not found. The session is probably not signed in.');

  const action = attr(form.match(/<form[^>]*>/i)[0], 'action');
  if (!action) throw new Error('Form has no action URL.');

  const hidden = {};
  (form.match(/<input[^>]*>/gi) || []).forEach((tag) => {
    const name = attr(tag, 'name');
    if (name && name.startsWith(NS)) hidden[name.slice(NS.length)] = attr(tag, 'value');
  });

  return { action, hidden };
}

/** Liferay reads this action through an upload request, so the body must be multipart. */
function buildMultipart(fields, file) {
  const boundary = `----liferayAutomation${Date.now().toString(16)}`;
  const parts = Object.entries(fields).map(
    ([name, value]) =>
      `--${boundary}\r\nContent-Disposition: form-data; name="${name}"\r\n\r\n${value}\r\n`
  );

  // The editor uploads the template body as a file rather than a plain field; sending it
  // as a field makes Liferay reject it as an empty script.
  parts.push(
    `--${boundary}\r\nContent-Disposition: form-data; name="${file.name}"; filename="${file.filename}"\r\n` +
      `Content-Type: application/octet-stream\r\n\r\n${file.content}\r\n`
  );

  return { boundary, body: parts.join('') + `--${boundary}--\r\n` };
}

/** Liferay reports validation failures as a portlet message inside the redirect target. */
function errorFrom(res) {
  const location = res.headers.location || '';
  const m = /error|exception/i.test(location) ? location : null;
  if (m) return decodeURIComponent(m);

  const inline = /<div[^>]*class="[^"]*alert-danger[^"]*"[^>]*>([\s\S]*?)<\/div>/i.exec(res.text || '');
  return inline ? inline[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : null;
}

async function main() {
  const scriptFile = process.argv[2];
  if (!scriptFile || scriptFile.startsWith('--')) {
    console.error('Usage: node tools/liferay/create-template.js <script.ftl> --structure <id> --name "Name"');
    process.exit(1);
  }
  if (!fs.existsSync(scriptFile)) {
    console.error(`No such file: ${scriptFile}`);
    process.exit(1);
  }

  const structureId = arg('structure');
  if (!structureId) {
    console.error('Missing --structure <dataDefinitionId>');
    process.exit(1);
  }

  const name = arg('name', path.basename(scriptFile, path.extname(scriptFile)));
  const updateId = arg('update');
  const description = arg('description', '');
  const locale = config.defaultLocale || 'en_US';
  const apply = process.argv.includes('--apply');
  const script = fs.readFileSync(scriptFile, 'utf8');

  // The form must be scraped from the template's own edit render, otherwise the action
  // adds a new template instead of overwriting the one being edited.
  const renderUrl = updateId
    ? `${EDIT_PATH}&${NS}ddmTemplateId=${encodeURIComponent(updateId)}`
    : `${EDIT_PATH}&${NS}classPK=${encodeURIComponent(structureId)}`;
  const page = await authRequest('GET', renderUrl, { timeout: 45000 });
  if (page.status !== 200) {
    throw new Error(`Could not open the template editor (HTTP ${page.status}).`);
  }

  const existing = await findTemplate(name);
  if (existing && !updateId) {
    throw new Error(`A template named "${name}" already exists (id ${existing.id}). Choose another --name.`);
  }

  const scraped = scrapeForm(page.text);
  const hidden = scraped.hidden;
  // The edit render can still carry the add action; posting it with an id silently creates a duplicate.
  const action = updateId ? scraped.action.replace('%2Fjournal%2Fadd_ddm_template', '%2Fjournal%2Fupdate_ddm_template') : scraped.action;

  const form = {
    [`${NS}formDate`]: hidden.formDate || Date.now(),
    [`${NS}redirect`]: '',
    // A non-zero id makes the same action overwrite that template instead of adding one.
    [`${NS}ddmTemplateId`]: updateId || '0',
    [`${NS}groupId`]: hidden.groupId || config.siteId,
    [`${NS}classPK`]: structureId,
    [`${NS}saveAndContinue`]: 'false',
    [`${NS}name`]: name,
    [`${NS}name_${locale}`]: name,
    [`${NS}description`]: description,
    [`${NS}description_${locale}`]: description,
    [`${NS}language`]: 'ftl',
    [`${NS}type`]: 'display',
    [`${NS}mode`]: '',
    [`${NS}cacheable`]: 'true',
    [`${NS}smallImage`]: 'false',
    [`${NS}smallImageURL`]: '',
  };

  console.log(`structure : ${structureId}`);
  console.log(`name      : ${name}`);
  console.log(`script    : ${scriptFile} (${script.length} bytes)`);
  console.log(`action    : ${action.replace(/p_p_auth=[^&]*/, 'p_p_auth=<scraped>')}`);

  if (!apply) {
    const out = path.join(path.dirname(scriptFile), 'template-request.json');
    fs.writeFileSync(out, JSON.stringify({ action, form }, null, 2), 'utf8');
    console.log('');
    console.log(`Dry run. Request written to ${out}`);
    console.log('Re-run with --apply to create the template.');
    return;
  }

  const { boundary, body } = buildMultipart(form, {
    name: `${NS}scriptContent`,
    filename: 'scriptContent',
    content: script,
  });
  const res = await authRequest('POST', action, {
    body,
    timeout: 60000,
    headers: {
      Accept: 'text/html,application/xhtml+xml',
      'Content-Type': `multipart/form-data; boundary=${boundary}`,
      Referer: new URL(renderUrl, BASE_URL).href,
    },
  });

  console.log('');
  console.log(`status    : ${res.status}`);

  const err = errorFrom(res);
  if (err) {
    console.error(`Liferay reported: ${err}`);
    process.exit(1);
  }
  if (res.status >= 400) {
    console.error(res.text.slice(0, 600));
    process.exit(1);
  }

  const created = await findTemplate(name);
  if (!created) {
    const dump = path.join(path.dirname(scriptFile), 'template-response.html');
    fs.writeFileSync(dump, res.text || '', 'utf8');
    console.error('The POST succeeded but the template is not listed. Nothing was created.');
    console.error(`Response saved to ${dump} for inspection.`);
    process.exit(1);
  }

  console.log(`templateId: ${created.id}`);
  console.log(`key       : ${created.key}`);
  console.log('Verified by reading it back.');
}

/** A 2xx from a portlet action proves nothing, so the template is always re-read. */
async function findTemplate(name) {
  // The content-templates endpoint ignores `search`, so the list is paged and matched here.
  for (let page = 1; page <= 20; page++) {
    const res = await authRequest(
      'GET',
      `/o/headless-delivery/v1.0/sites/${config.siteId}/content-templates?page=${page}&pageSize=200`,
      { timeout: 60000 }
    );
    if (res.status !== 200 || !res.json) return null;

    const match = (res.json.items || []).find((t) => {
      const n = t.name && typeof t.name === 'object' ? Object.values(t.name)[0] : t.name;
      return n === name;
    });
    if (match) return { id: match.id, key: match.templateKey || match.key || '' };
    if (page >= (res.json.lastPage || 1)) return null;
  }
  return null;
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
