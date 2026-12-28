'use strict';

// Documents & Media helpers. Image fields in a Web Content article cannot hold a local
// path: the value must point at an uploaded Document, so the images referenced by the
// source HTML are uploaded once into a dedicated folder and reused from then on.

const fs = require('fs');
const path = require('path');
const { config, authRequest } = require('../client');

const MIME = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
};

function mimeOf(file) {
  return MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
}

function odataQuote(value) {
  return String(value).replace(/'/g, "''");
}

/** Returns the folder, creating it only when the lookup finds nothing. */
async function ensureFolder(name, { siteId = config.siteId, apply = true } = {}) {
  const filter = encodeURIComponent(`name eq '${odataQuote(name)}'`);
  const found = await authRequest(
    'GET',
    `/o/headless-delivery/v1.0/sites/${siteId}/document-folders?filter=${filter}&pageSize=1`,
    { timeout: 45000 }
  );

  if (found.status === 200 && found.json && Array.isArray(found.json.items) && found.json.items.length) {
    return { folder: found.json.items[0], created: false };
  }
  if (found.status >= 400) {
    throw new Error(`Folder lookup failed (HTTP ${found.status}): ${String(found.text || '').slice(0, 300)}`);
  }
  if (!apply) return { folder: null, created: false };

  const res = await authRequest('POST', `/o/headless-delivery/v1.0/sites/${siteId}/document-folders`, {
    body: { name, description: 'Images uploaded by the liferay-cms pipeline.' },
    timeout: 45000,
  });
  if (res.status >= 400 || !res.json) {
    throw new Error(`Could not create folder "${name}" (HTTP ${res.status}): ${String(res.text || '').slice(0, 300)}`);
  }
  return { folder: res.json, created: true };
}

function multipart(fileName, buffer, contentType) {
  const boundary = `----liferay${Date.now().toString(16)}`;
  const head = Buffer.from(
    `--${boundary}\r\n` +
      `Content-Disposition: form-data; name="file"; filename="${fileName}"\r\n` +
      `Content-Type: ${contentType}\r\n\r\n`,
    'utf8'
  );
  const tail = Buffer.from(`\r\n--${boundary}--\r\n`, 'utf8');
  return { boundary, body: Buffer.concat([head, buffer, tail]) };
}

/** Finds a document in the folder by file name, which Liferay may store with or without its extension. */
async function findDocument(folderId, fileName) {
  const base = fileName.replace(/\.[^.]+$/, '');
  for (let page = 1; page <= 20; page++) {
    const res = await authRequest(
      'GET',
      `/o/headless-delivery/v1.0/document-folders/${folderId}/documents?page=${page}&pageSize=100`,
      { timeout: 45000 }
    );
    if (res.status !== 200 || !res.json || !Array.isArray(res.json.items)) return null;

    const hit = res.json.items.find(
      (d) => d.title === fileName || d.title === base || String(d.contentUrl || '').includes(fileName)
    );
    if (hit) return hit;
    if (page >= (res.json.lastPage || 1)) return null;
  }
  return null;
}

/** Uploads the file unless a document of the same file name is already in the folder. */
async function ensureDocument(folderId, filePath) {
  const title = path.basename(filePath);

  const found = await findDocument(folderId, title);
  if (found) return { document: found, uploaded: false };

  const { boundary, body } = multipart(title, fs.readFileSync(filePath), mimeOf(filePath));
  const res = await authRequest('POST', `/o/headless-delivery/v1.0/document-folders/${folderId}/documents`, {
    body,
    headers: { 'Content-Type': `multipart/form-data; boundary=${boundary}` },
    timeout: 120000,
  });

  // A 409 means someone else's naming scheme matched where the lookup did not.
  if (res.status === 409) {
    const existing = await findDocument(folderId, title);
    if (existing) return { document: existing, uploaded: false };
  }

  if (res.status >= 400 || !res.json) {
    const reason = (res.json && (res.json.title || res.json.detail)) || String(res.text || '').slice(0, 200);
    throw new Error(`Upload of ${title} failed (HTTP ${res.status}): ${reason}`);
  }
  return { document: res.json, uploaded: true };
}

/** The shape an image structure field expects. */
function imageFieldValue(doc) {
  return {
    image: {
      id: doc.id,
      contentUrl: doc.contentUrl,
      contentType: 'Document',
      fileExtension: doc.fileExtension,
      sizeInBytes: doc.sizeInBytes,
      title: doc.title,
      description: doc.description || '',
    },
  };
}

module.exports = { ensureFolder, ensureDocument, imageFieldValue, mimeOf };
