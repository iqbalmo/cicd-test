const fs = require('node:fs');
const path = require('node:path');

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const SRC_DIR = path.join(ROOT, 'src');
const pkg = require(path.join(ROOT, 'package.json'));

fs.rmSync(DIST_DIR, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST_DIR, 'src'), { recursive: true });

for (const file of fs.readdirSync(SRC_DIR)) {
  if (file.endsWith('.js')) {
    fs.copyFileSync(path.join(SRC_DIR, file), path.join(DIST_DIR, 'src', file));
  }
}

fs.copyFileSync(path.join(ROOT, 'package.json'), path.join(DIST_DIR, 'package.json'));

const buildInfo = {
  name: pkg.name,
  version: pkg.version,
  builtAt: new Date().toISOString(),
  nodeVersion: process.version,
  commitSha: process.env.GITHUB_SHA || 'local',
};

fs.writeFileSync(path.join(DIST_DIR, 'build-info.json'), JSON.stringify(buildInfo, null, 2));
console.log('Build selesai! Artifact tersimpan di folder dist/');
