#!/usr/bin/env node
'use strict';

// Fetches a Jira issue or runs a JQL search and writes the result as JSON to stdout.
// Usage:
//   node tools/fetch-jira.js issue ABC-123
//   node tools/fetch-jira.js search "project = PORTAL AND type = Story"
//   node tools/fetch-jira.js save-pat          (stores PAT in Windows Credential Manager)
//
// PAT resolution order: JIRA_PAT env var → Windows Credential Manager ("jira-vf-pat").
// TLS: auto-loads tools/vodafone-ca.pem if present (corporate CA).

const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const JIRA_URL = (process.env.JIRA_URL || 'https://jira.vf-eg.internal.vodafone.com').replace(/\/+$/, '');
const CRED_TARGET = 'jira-vf-pat';

// Load corporate CA bundle if available
const caPath = path.join(__dirname, 'vodafone-ca.pem');
let extraCA;
if (fs.existsSync(caPath)) {
  extraCA = fs.readFileSync(caPath, 'utf8');
}

function getPatFromCredManager() {
  try {
    const psScript = path.join(__dirname, 'read-credential.ps1');
    const out = execSync(
      `powershell -NoProfile -ExecutionPolicy Bypass -File "${psScript}" "${CRED_TARGET}"`,
      { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }
    ).trim();
    if (out) return out;
  } catch {}
  return null;
}

function savePatToCredManager(pat) {
  execSync(
    `cmdkey /generic:${CRED_TARGET} /user:jira /pass:${pat}`,
    { stdio: ['pipe', 'pipe', 'pipe'] }
  );
}

function getPat() {
  if (process.env.JIRA_PAT) return process.env.JIRA_PAT;
  const stored = getPatFromCredManager();
  if (stored) return stored;
  process.stderr.write('Error: No PAT found. Set it once with:\n');
  process.stderr.write('  node tools/fetch-jira.js save-pat\n');
  process.stderr.write('Or per-session: $env:JIRA_PAT = Read-Host "PAT" -MaskInput\n');
  process.exit(1);
}

const [, , command, ...rest] = process.argv;

if (command === 'save-pat') {
  // Read PAT from stdin
  process.stdout.write('Paste your Jira PAT and press Enter: ');
  const readline = require('readline');
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: false });
  rl.once('line', (line) => {
    const pat = line.trim();
    if (!pat) { process.stderr.write('Empty PAT, aborting.\n'); process.exit(1); }
    savePatToCredManager(pat);
    process.stdout.write('PAT saved to Windows Credential Manager. All terminals will use it automatically.\n');
    process.exit(0);
  });
  return;
}

if (!command || !['issue', 'search'].includes(command)) {
  process.stderr.write('Usage:\n');
  process.stderr.write('  node tools/fetch-jira.js issue <KEY>\n');
  process.stderr.write('  node tools/fetch-jira.js search "<JQL>"\n');
  process.stderr.write('  node tools/fetch-jira.js save-pat\n');
  process.exit(1);
}

function request(path) {
  const PAT = getPat();
  return new Promise((resolve, reject) => {
    const url = new URL(path, JIRA_URL);
    const mod = url.protocol === 'https:' ? https : http;
    const options = {
      headers: {
        'Authorization': `Bearer ${PAT}`,
        'Accept': 'application/json',
      },
    };
    if (extraCA) options.ca = extraCA;
    const req = mod.get(url.href, options, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => {
        const body = Buffer.concat(chunks).toString();
        if (res.statusCode >= 400) {
          reject(new Error(`HTTP ${res.statusCode}: ${body.slice(0, 500)}`));
        } else {
          resolve(JSON.parse(body));
        }
      });
    });
    req.on('error', reject);
    req.end();
  });
}

async function getIssue(key) {
  const fields = 'summary,description,status,issuetype,priority,assignee,reporter,labels,components,fixVersions,customfield_10014,comment,attachment,issuelinks';
  const data = await request(`/rest/api/2/issue/${encodeURIComponent(key)}?fields=${fields}`);
  return {
    key: data.key,
    summary: data.fields.summary,
    status: data.fields.status?.name,
    type: data.fields.issuetype?.name,
    priority: data.fields.priority?.name,
    assignee: data.fields.assignee?.displayName,
    reporter: data.fields.reporter?.displayName,
    labels: data.fields.labels,
    components: (data.fields.components || []).map(c => c.name),
    fixVersions: (data.fields.fixVersions || []).map(v => v.name),
    epicKey: data.fields.customfield_10014 || null,
    description: data.fields.description,
    comments: (data.fields.comment?.comments || []).map(c => ({
      author: c.author?.displayName,
      created: c.created,
      body: c.body,
    })),
    attachments: (data.fields.attachment || []).map(a => ({
      filename: a.filename,
      mimeType: a.mimeType,
      url: a.content,
    })),
    links: (data.fields.issuelinks || []).map(l => ({
      type: l.type?.name,
      direction: l.inwardIssue ? 'inward' : 'outward',
      key: (l.inwardIssue || l.outwardIssue)?.key,
      summary: (l.inwardIssue || l.outwardIssue)?.fields?.summary,
    })),
  };
}

async function searchIssues(jql) {
  const data = await request(`/rest/api/2/search?jql=${encodeURIComponent(jql)}&maxResults=20&fields=summary,status,issuetype,priority,assignee`);
  return {
    total: data.total,
    issues: (data.issues || []).map(i => ({
      key: i.key,
      summary: i.fields.summary,
      status: i.fields.status?.name,
      type: i.fields.issuetype?.name,
      priority: i.fields.priority?.name,
      assignee: i.fields.assignee?.displayName,
    })),
  };
}

(async () => {
  try {
    let result;
    if (command === 'issue') {
      if (!rest[0]) { process.stderr.write('Error: issue key required\n'); process.exit(1); }
      result = await getIssue(rest[0]);
    } else {
      const jql = rest.join(' ');
      if (!jql) { process.stderr.write('Error: JQL query required\n'); process.exit(1); }
      result = await searchIssues(jql);
    }
    process.stdout.write(JSON.stringify(result, null, 2) + '\n');
  } catch (err) {
    process.stderr.write(`Error: ${err.message}\n`);
    process.exit(1);
  }
})();
