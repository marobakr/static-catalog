#!/usr/bin/env node
'use strict';

// Creates a Liferay Web Content structure from a reviewed fields.json.
//
// Writes nothing to Liferay unless --apply is passed. The default is a dry run that
// saves the exact request body to liferay/<feature>/structure.json for inspection.
//
// Structures are created through the Data Engine API, which is what the 7.4 structure
// editor itself uses. headless-delivery exposes content-structures as read-only.
//
// Usage:
//   node tools/liferay/create-structure.js liferay/<feature>/fields.json
//   node tools/liferay/create-structure.js liferay/<feature>/fields.json --apply
//   ... --name "Override Name"   --site 31803

const fs = require('fs');
const path = require('path');
const { authRequest, config } = require('./client');

const CONTENT_TYPE = 'journal';

const DATA_TYPES = {
  text: 'string',
  rich_text: 'html',
  image: 'image',
  document_library: 'document-library',
  link_to_layout: 'link-to-page',
  journal_article: 'journal-article',
  numeric: 'double',
  checkbox: 'boolean',
  date: 'date',
  color: 'string',
  select: 'string',
  radio: 'string',
  separator: '',
  fieldset: '',
};

function localized(locales, value) {
  return locales.reduce((acc, l) => {
    acc[l] = value;
    return acc;
  }, {});
}

function buildField(field, locales, defaultLocale) {
  const fieldType = field.type || 'text';
  const isContainer = fieldType === 'fieldset';

  const label = {};
  const tip = {};
  const placeholder = {};
  locales.forEach((l) => {
    label[l] = l === defaultLocale ? field.label || field.name : '';
    tip[l] = '';
    placeholder[l] = '';
  });

  const customProperties = {
    fieldReference: field.name,
    dataType: DATA_TYPES[fieldType] !== undefined ? DATA_TYPES[fieldType] : 'string',
    labelAtStructureLevel: true,
    hideField: false,
    nativeField: false,
    visibilityExpression: '',
    tooltip: tip,
  };

  if (fieldType === 'text') {
    customProperties.displayStyle = 'singleline';
    customProperties.placeholder = placeholder;
    customProperties.autocomplete = false;
    customProperties.requireConfirmation = false;
    customProperties.direction = ['vertical'];
    customProperties.options = {};
  }

  if (fieldType === 'select' || fieldType === 'radio') {
    customProperties.options = field.options || {};
    customProperties.multiple = false;
    customProperties.direction = ['vertical'];
  }

  const nested = (field.fields || []).map((f) => buildField(f, locales, defaultLocale));

  // A fieldset's children are only kept if its layout rows reference them by name.
  if (isContainer) {
    customProperties.rows = nested.map((f) => ({ columns: [{ size: 12, fields: [f.name] }] }));
  }

  const built = {
    name: field.name,
    fieldType,
    label,
    tip,
    localizable: true,
    indexable: !isContainer,
    indexType: fieldType === 'rich_text' ? 'text' : 'keyword',
    readOnly: false,
    repeatable: Boolean(field.repeatable),
    required: Boolean(field.required),
    showLabel: true,
    defaultValue: localized(locales, ''),
    nestedDataDefinitionFields: nested,
    customProperties,
  };

  return built;
}

function buildPayload(doc, structureName) {
  const defaultLocale = doc.defaultLanguageId || 'en_US';
  const locales = doc.availableLanguageIds && doc.availableLanguageIds.length
    ? doc.availableLanguageIds
    : [defaultLocale];

  const name = {};
  const description = {};
  locales.forEach((l) => {
    name[l] = l === defaultLocale ? structureName : '';
    description[l] = '';
  });

  const fields = doc.fields.map((f) => buildField(f, locales, defaultLocale));

  return {
    name,
    description,
    contentType: doc.contentType || CONTENT_TYPE,
    storageType: 'default',
    defaultLanguageId: defaultLocale,
    availableLanguageIds: locales,
    dataDefinitionFields: fields,
    // The structure editor renders this layout, not the field list. Without it the builder
    // shows an empty form even though the fields exist on the definition.
    defaultDataLayout: {
      name,
      paginationMode: 'single-page',
      dataRules: [],
      dataLayoutPages: [
        {
          title: localized(locales, ''),
          description: localized(locales, ''),
          dataLayoutRows: fields.map((f) => ({
            dataLayoutColumns: [{ columnSize: 12, fieldNames: [f.name] }],
          })),
        },
      ],
    },
  };
}

async function findExisting(siteId, name) {
  for (let page = 1; page <= 20; page++) {
    const res = await authRequest(
      'GET',
      `/o/data-engine/v2.0/sites/${siteId}/data-definitions/by-content-type/${CONTENT_TYPE}?page=${page}&pageSize=100`,
      { timeout: 60000 }
    );
    if (res.status !== 200 || !res.json || !Array.isArray(res.json.items)) return null;

    const hit = res.json.items.find((d) => d.name && Object.values(d.name).includes(name));
    if (hit) return hit;

    if (res.json.items.length < 100) return null;
  }
  return null;
}

async function main() {
  const argv = process.argv.slice(2);
  const file = argv.find((a) => !a.startsWith('--') && a.endsWith('.json'));
  if (!file) {
    console.error('Usage: node tools/liferay/create-structure.js <fields.json> [--apply] [--name "..."] [--site <id>]');
    process.exit(1);
  }

  const apply = argv.includes('--apply');
  const nameIdx = argv.indexOf('--name');
  const siteIdx = argv.indexOf('--site');
  const updateIdx = argv.indexOf('--update');
  const updateId = updateIdx !== -1 ? argv[updateIdx + 1] : null;

  const doc = JSON.parse(fs.readFileSync(file, 'utf8'));
  const siteId = siteIdx !== -1 ? argv[siteIdx + 1] : config.siteId;
  const structureName = nameIdx !== -1 ? argv[nameIdx + 1] : doc.structureName;

  if (!siteId) {
    console.error('No siteId. Set "siteId" in liferay/config.json or pass --site <id>.');
    process.exit(1);
  }

  const payload = buildPayload(doc, structureName);

  const outFile = path.join(path.dirname(file), 'structure.json');
  fs.writeFileSync(outFile, JSON.stringify(payload, null, 2), 'utf8');

  const countFields = (list) => list.reduce((n, f) => n + 1 + countFields(f.nestedDataDefinitionFields || []), 0);

  console.log(`structure : ${structureName}`);
  console.log(`site      : ${siteId}`);
  console.log(`locales   : ${payload.availableLanguageIds.join(', ')}`);
  console.log(`fields    : ${countFields(payload.dataDefinitionFields)}`);
  console.log(`payload   : ${outFile}`);
  console.log(`mode      : ${updateId ? `update ${updateId}` : 'create'}`);
  console.log('');

  if (!apply) {
    console.log('DRY RUN - nothing was sent to Liferay.');
    console.log(`Review the payload above, then re-run with --apply to ${updateId ? 'update' : 'create'} it.`);
    return;
  }

  // Replacing the definition keeps the id, so the template and existing articles stay attached.
  if (updateId) {
    const res = await authRequest('PUT', `/o/data-engine/v2.0/data-definitions/${updateId}`, {
      body: payload,
      timeout: 60000,
    });
    if (res.status >= 400) {
      console.error(`FAILED  status ${res.status}`);
      console.error(String(res.text || '').slice(0, 1500));
      process.exit(1);
    }

    const check = await authRequest('GET', `/o/data-engine/v2.0/data-definitions/${updateId}`, { timeout: 45000 });
    if (check.status !== 200 || !check.json) {
      console.error('Updated, but reading it back failed. Verify in the UI.');
      process.exit(1);
    }
    console.log(`UPDATED  id=${updateId}  fields=${countFields(check.json.dataDefinitionFields || [])}`);
    console.log('Verified by reading it back.');
    return;
  }

  const existing = await findExisting(siteId, structureName);
  if (existing) {
    console.log(`A structure named "${structureName}" already exists (id ${existing.id}).`);
    console.log('Refusing to create a duplicate. Rename it, or delete the existing one first.');
    process.exit(1);
  }

  const res = await authRequest(
    'POST',
    `/o/data-engine/v2.0/sites/${siteId}/data-definitions/by-content-type/${CONTENT_TYPE}`,
    { body: payload, timeout: 60000 }
  );

  if (res.status >= 200 && res.status < 300 && res.json) {
    console.log(`CREATED  id=${res.json.id}  key=${res.json.dataDefinitionKey}`);
    fs.writeFileSync(
      path.join(path.dirname(file), 'created-structure.json'),
      JSON.stringify(res.json, null, 2),
      'utf8'
    );
    console.log(`Saved response to ${path.join(path.dirname(file), 'created-structure.json')}`);
    return;
  }

  console.error(`FAILED  status ${res.status}`);
  console.error(String(res.text || '').slice(0, 1500));
  process.exit(1);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
