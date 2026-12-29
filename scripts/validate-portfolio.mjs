import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { buildSync } from 'esbuild';

const require = createRequire(import.meta.url);
const rootDir = process.cwd();

function loadTsModule(relPath) {
  const { outputFiles } = buildSync({ entryPoints: [path.join(rootDir, relPath)], bundle: true, write: false, format: 'cjs', platform: 'node' });
  const mod = { exports: {} };
  new Function('exports', 'require', 'module', outputFiles[0].text)(mod.exports, require, mod);
  return mod.exports;
}

const { portfolio } = loadTsModule('src/data/portfolio.ts');
const { themes } = loadTsModule('src/theme/themes.ts');

const errors = [];
const warnings = [];
const PLACEHOLDER_RE = /(ADD_[A-Z_]+|REPLACE_ME)/;
const HTTP_URL_RE = /^https?:\/\/[^\s/$.?#].\S*$/i;
const GITHUB_REPO_RE = /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+(\/\S*)?$/i;
const PHONE_RE = /(?:\+91[\s-]?)?[6-9]\d{9}\b|\+\d{1,3}[\s-]\d{4,}/;

function scanStrings(val, trail = 'portfolio') {
  if (typeof val === 'string') {
    if (PLACEHOLDER_RE.test(val)) errors.push(`Placeholder token found at ${trail}: "${val}"`);
    if (PHONE_RE.test(val)) errors.push(`Potential phone number detected at ${trail}: "${val}"`);
  } else if (Array.isArray(val)) {
    val.forEach((v, i) => scanStrings(v, `${trail}[${i}]`));
  } else if (val && typeof val === 'object') {
    for (const [k, v] of Object.entries(val)) scanStrings(v, `${trail}.${k}`);
  }
}

const checkAsset = (assetPath, label) => {
  if (!assetPath || HTTP_URL_RE.test(assetPath)) return;
  const clean = assetPath.replace(/^\.?\/+/, '');
  if (!fs.existsSync(path.join(rootDir, 'public', clean))) warnings.push(`Missing optional public asset for ${label}: public/${clean}`);
};

const checkIds = (items, label) => {
  const seen = new Set();
  for (const item of items) {
    if (!item.id || typeof item.id !== 'string') errors.push(`Missing id in ${label}`);
    else if (seen.has(item.id)) errors.push(`Duplicate id "${item.id}" in ${label}`);
    else seen.add(item.id);
  }
};

scanStrings(portfolio);
if (!(portfolio.site.activeTheme in themes)) errors.push(`Invalid site.activeTheme "${portfolio.site.activeTheme}".`);
if (portfolio.site.canonicalUrl !== null && !HTTP_URL_RE.test(portfolio.site.canonicalUrl)) errors.push(`Malformed site.canonicalUrl: "${portfolio.site.canonicalUrl}"`);
for (const [k, u] of [['person.github', portfolio.person.github], ['person.linkedin', portfolio.person.linkedin]]) {
  if (!HTTP_URL_RE.test(u)) errors.push(`Malformed URL at ${k}: "${u}"`);
}

checkAsset(portfolio.site.socialImage, 'site.socialImage');
checkAsset(portfolio.person.resume, 'person.resume');
checkAsset('media/hero-pipeline.mp4', 'hero.video');
checkAsset('media/hero-pipeline.vtt', 'hero.captions');

checkIds(portfolio.projects, 'projects');
checkIds(portfolio.credentials, 'credentials');
checkIds(portfolio.experience, 'experience');
checkIds(portfolio.skills, 'skills');

for (const p of portfolio.projects) {
  const pre = `projects[${p.id}]`;
  for (const f of ['title', 'tagline', 'summary', 'problem', 'approach']) {
    if (!p[f] || !String(p[f]).trim()) errors.push(`Missing required field "${f}" in ${pre}`);
  }
  if (!GITHUB_REPO_RE.test(p.repoUrl)) errors.push(`Invalid GitHub repoUrl in ${pre}: "${p.repoUrl}"`);
  if (p.demoUrl && !HTTP_URL_RE.test(p.demoUrl)) errors.push(`Malformed demoUrl in ${pre}: "${p.demoUrl}"`);
  if (!Array.isArray(p.stack) || !p.stack.length) errors.push(`Empty technology stack in ${pre}`);
  (p.metrics || []).forEach((m, i) => {
    if (!m.label || !m.value || !m.evidence) errors.push(`Metric missing label/value/evidence at ${pre}.metrics[${i}]`);
  });
  checkAsset(p.downloadUrl, `${pre}.downloadUrl`);
  checkAsset(p.screenshot, `${pre}.screenshot`);
}

for (const c of portfolio.credentials) {
  const pre = `credentials[${c.id}]`;
  if (!c.name || !c.issuer || !c.completionDate) warnings.push(`Incomplete credential (will be hidden) at ${pre}`);
  if (c.verificationUrl && !HTTP_URL_RE.test(c.verificationUrl)) errors.push(`Malformed verificationUrl at ${pre}: "${c.verificationUrl}"`);
  checkAsset(c.certificateImage, `${pre}.certificateImage`);
}

console.log('=== Portfolio Content Validation ===\n');
console.log(`Projects: ${portfolio.projects.length} | Credentials: ${portfolio.credentials.length} | Experience: ${portfolio.experience.length} | Active theme: ${portfolio.site.activeTheme}`);
if (warnings.length) {
  console.log('\nWarnings:');
  warnings.forEach((w) => console.warn(`  [WARN] ${w}`));
}
if (errors.length) {
  console.error('\nErrors:');
  errors.forEach((e) => console.error(`  [ERROR] ${e}`));
  process.exit(1);
}
console.log('\nContent validation passed with 0 errors.');
