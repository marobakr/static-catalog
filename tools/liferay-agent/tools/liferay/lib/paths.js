const fs = require('fs');
const path = require('path');

// Where generated output (fields.json, template.ftl, content.json) goes:
// LIFERAY_OUTPUT_DIR, else <monorepo>/packages/liferay when vendored there, else liferay/.
function outputDir() {
  if (process.env.LIFERAY_OUTPUT_DIR) return process.env.LIFERAY_OUTPUT_DIR;
  const monorepoOut = path.resolve(__dirname, '..', '..', '..', '..', '..', 'packages', 'liferay');
  if (fs.existsSync(path.join(monorepoOut, 'package.json'))) return path.relative(process.cwd(), monorepoOut);
  return 'liferay';
}

module.exports = { outputDir };
