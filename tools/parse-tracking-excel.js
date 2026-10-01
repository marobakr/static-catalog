/**
 * Excel-to-Tracking-Config Parser
 * 
 * Usage: node parse-tracking-excel.js <excel-file> [sheet-name]
 * 
 * Reads a business Excel sheet and outputs a tracking-config.ts structure.
 * Install dependency: npm install xlsx --save-dev
 */

const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');

// Column header pattern matching
const COLUMN_PATTERNS = {
  page: /^(page\s*name|screen|page|section)$/i,
  event: /^(event\s*name|element|component|button|cta|interaction)$/i,
  type: /^(event\s*type|type|action\s*type|tracking\s*type)$/i,
  tag: /^(tracking\s*key|tag\s*name|tealium\s*tag|button\s*name|key|tag)$/i,
  status: /^(status|success\s*\/?\s*failure|result)$/i,
  subsection: /^(sub\s*-?\s*section|category|sub\s*category)$/i,
  notes: /^(notes?|description|comment)$/i,
};

function detectColumns(headers) {
  const mapping = {};
  headers.forEach((header, idx) => {
    if (!header) return;
    const trimmed = header.trim();
    for (const [field, pattern] of Object.entries(COLUMN_PATTERNS)) {
      if (pattern.test(trimmed)) {
        mapping[field] = idx;
        break;
      }
    }
  });
  return mapping;
}

function normalizeType(raw) {
  if (!raw) return 'click';
  const lower = raw.toString().toLowerCase().trim();
  if (lower.includes('view') || lower.includes('page')) return 'view';
  if (lower.includes('action') || lower.includes('submit') || lower.includes('confirm')) return 'action';
  return 'click';
}

function toCamelCase(str) {
  return str
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .trim()
    .split(/\s+/)
    .map((word, i) => i === 0 ? word.toLowerCase() : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('');
}

function toScreamingSnake(str) {
  return str
    .replace(/[^a-zA-Z0-9\s-_]/g, '')
    .trim()
    .replace(/[-\s]+/g, '_')
    .toUpperCase();
}

function parseExcel(filePath, sheetName) {
  const workbook = XLSX.readFile(filePath);
  const sheet = sheetName
    ? workbook.Sheets[sheetName]
    : workbook.Sheets[workbook.SheetNames[0]];

  if (!sheet) {
    console.error(`Sheet "${sheetName || workbook.SheetNames[0]}" not found.`);
    console.error(`Available sheets: ${workbook.SheetNames.join(', ')}`);
    process.exit(1);
  }

  const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });
  if (data.length < 2) {
    console.error('Sheet has insufficient data (needs header + at least 1 row).');
    process.exit(1);
  }

  // Find the header row (first row with 3+ non-empty cells)
  let headerIdx = 0;
  for (let i = 0; i < Math.min(5, data.length); i++) {
    const nonEmpty = (data[i] || []).filter(c => c != null && c.toString().trim() !== '').length;
    if (nonEmpty >= 3) {
      headerIdx = i;
      break;
    }
  }

  const headers = data[headerIdx];
  const colMap = detectColumns(headers);

  if (!colMap.tag && !colMap.event) {
    console.error('Could not detect required columns (tag/event). Headers found:', headers);
    console.error('Detected mapping:', colMap);
    process.exit(1);
  }

  const views = [];
  const clicks = [];
  const actions = [];

  for (let i = headerIdx + 1; i < data.length; i++) {
    const row = data[i];
    if (!row || row.every(c => c == null || c.toString().trim() === '')) continue;

    const eventName = colMap.event != null ? (row[colMap.event] || '').toString().trim() : '';
    const tagName = colMap.tag != null ? (row[colMap.tag] || '').toString().trim() : '';
    const rawType = colMap.type != null ? (row[colMap.type] || '').toString().trim() : '';
    const page = colMap.page != null ? (row[colMap.page] || '').toString().trim() : '';
    const status = colMap.status != null ? (row[colMap.status] || '').toString().trim() : '';
    const subsection = colMap.subsection != null ? (row[colMap.subsection] || '').toString().trim() : '';

    if (!eventName && !tagName) continue;

    const type = normalizeType(rawType);
    const keyBase = toCamelCase(eventName || tagName.split(':').pop());
    const buttonName = tagName || `AVA:${page}:${eventName}`;

    const entry = { keyBase, buttonName, status, page, subsection };

    switch (type) {
      case 'view': views.push(entry); break;
      case 'action': actions.push(entry); break;
      default: clicks.push(entry); break;
    }
  }

  return { views, clicks, actions, sheetName: sheetName || workbook.SheetNames[0] };
}

function generateConfig(parsed, moduleName) {
  const prefix = toScreamingSnake(moduleName);
  const lines = [];

  if (parsed.views.length > 0) {
    lines.push(`export const ${prefix}_VIEWS = {`);
    parsed.views.forEach(entry => {
      const key = entry.keyBase.endsWith('View') ? entry.keyBase : `${entry.keyBase}View`;
      lines.push(`  ${key}: {`);
      lines.push(`    page_views_event: 'view',`);
      lines.push(`    page_url: '${entry.page || entry.keyBase}',`);
      lines.push(`    page_name: '${entry.buttonName}',`);
      lines.push(`    page_type: 'MGMT',`);
      lines.push(`  },`);
    });
    lines.push(`};\n`);
  }

  if (parsed.clicks.length > 0) {
    lines.push(`export const ${prefix}_CLICKS = {`);
    parsed.clicks.forEach(entry => {
      const key = entry.keyBase.endsWith('Click') ? entry.keyBase : `${entry.keyBase}Click`;
      lines.push(`  ${key}: {`);
      lines.push(`    button_name: '${entry.buttonName}',`);
      lines.push(`    button_click: 'click',`);
      lines.push(`  },`);
    });
    lines.push(`};\n`);
  }

  if (parsed.actions.length > 0) {
    lines.push(`export const ${prefix}_ACTIONS = {`);
    parsed.actions.forEach(entry => {
      const key = entry.keyBase;
      lines.push(`  ${key}: {`);
      lines.push(`    button_name: '${entry.buttonName}',`);
      lines.push(`    button_click: 'click',`);
      lines.push(`  },`);
    });
    lines.push(`};\n`);

    lines.push(`export const taggingSuccessStatus = {`);
    lines.push(`  action_status: 'Success',`);
    lines.push(`  error_type: 'NoError',`);
    lines.push(`  page_errors: '0',`);
    lines.push(`  page_errors_messages: 'NoMessage',`);
    lines.push(`};\n`);

    lines.push(`export const taggingErrorStatus = {`);
    lines.push(`  error_messages: 'error',`);
    lines.push(`  action_status: 'Failure',`);
    lines.push(`};\n`);
  }

  return lines.join('\n');
}

// CLI execution
if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length < 1) {
    console.log('Usage: node parse-tracking-excel.js <excel-file> [sheet-name] [module-name]');
    console.log('');
    console.log('Arguments:');
    console.log('  excel-file   Path to the Excel file with tracking requirements');
    console.log('  sheet-name   (optional) Name of the worksheet tab to parse');
    console.log('  module-name  (optional) Module name for constant prefix (derived from sheet if omitted)');
    process.exit(0);
  }

  const excelPath = path.resolve(args[0]);
  const sheetName = args[1] || null;
  const moduleName = args[2] || sheetName || path.basename(excelPath, path.extname(excelPath));

  if (!fs.existsSync(excelPath)) {
    console.error(`File not found: ${excelPath}`);
    process.exit(1);
  }

  const parsed = parseExcel(excelPath, sheetName);
  const output = generateConfig(parsed, moduleName);

  console.log('// Generated tracking config');
  console.log(`// Source: ${path.basename(excelPath)}${sheetName ? ` (sheet: ${sheetName})` : ''}`);
  console.log(`// Generated: ${new Date().toISOString().split('T')[0]}`);
  console.log('');
  console.log(output);

  // Also write to file if a target path is specified via env
  const targetPath = process.env.TRACKING_OUTPUT;
  if (targetPath) {
    const dir = path.dirname(targetPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const fileContent = [
      `// Source: ${path.basename(excelPath)}${sheetName ? ` (sheet: ${sheetName})` : ''}`,
      `// Generated: ${new Date().toISOString().split('T')[0]}`,
      '',
      output,
    ].join('\n');
    fs.writeFileSync(targetPath, fileContent);
    console.log(`\nWritten to: ${targetPath}`);
  }
}

module.exports = { parseExcel, generateConfig, detectColumns, normalizeType, toCamelCase, toScreamingSnake };
