const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const TARGET_DIRS = ['src', 'tests', 'scripts'];
let hasError = false;

function collectJsFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectJsFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.js')) {
      files.push(fullPath);
    }
  }
  return files;
}

for (const dir of TARGET_DIRS) {
  for (const file of collectJsFiles(dir)) {
    try {
      execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
      console.log(`OK: ${file}`);
    } catch (err) {
      hasError = true;
      console.error(`SYNTAX ERROR: ${file}`);
      console.error(err.stderr.toString());
    }
  }
}

if (hasError) {
  process.exit(1);
}

console.log('Semua file lolos pemeriksaan sintaks!');
