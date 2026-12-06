import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { buildSync } from 'esbuild';

const require = createRequire(import.meta.url);
const rootDir = process.cwd();

function loadTsModule(relPath) {
  const fullPath = path.join(rootDir, relPath);
  const bundled = buildSync({
    entryPoints: [fullPath],
    bundle: true,
    write: false,
    format: 'cjs',
    platform: 'node',
  });
  const mod = { exports: {} };
  const fn = new Function('exports', 'require', 'module', bundled.outputFiles[0].text);
  fn(mod.exports, require, mod);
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

function scanStrings(obj, trail = 'portfolio') {
  if (typeof obj === 'string') {
    if (PLACEHOLDER_RE.test(obj)) {
      errors.push(`Placeholder token found at ${trail}: "${obj}"`);
    }
    if (PHONE_RE.test(obj)) {
      errors.push(`Potential phone number detected at ${trail}: "${obj}"`);
    }
    return;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => scanStrings(item, `${trail}[${idx}]`));
    return;
  }
  if (obj && typeof obj === 'object') {
    for (const [key, value] of Object.entries(obj)) {
      scanStrings(value, `${trail}.${key}`);
    }
  }
}

scanStrings(portfolio);

if (!(portfolio.site.activeTheme in themes)) {
  errors.push(`Invalid site.activeTheme "${portfolio.site.activeTheme}".`);
}

if (portfolio.site.canonicalUrl !== null && !HTTP_URL_RE.test(portfolio.site.canonicalUrl)) {
  errors.push(`Malformed site.canonicalUrl: "${portfolio.site.canonicalUrl}"`);
}

for (const [label, url] of [
  ['person.github', portfolio.person.github],
  ['person.linkedin', portfolio.person.linkedin],
]) {
  if (!HTTP_URL_RE.test(url)) {
    errors.push(`Malformed URL at ${label}: "${url}"`);
  }
}

function checkOptionalAsset(assetPath, label) {
  if (!assetPath) return;
  if (HTTP_URL_RE.test(assetPath)) return;
  const clean = assetPath.replace(/^\.?\/+/, '');
  const full = path.join(rootDir, 'public', clean);
  if (!fs.existsSync(full)) {
    warnings.push(`Missing optional public asset for ${label}: public/${clean}`);
  }
}

checkOptionalAsset(portfolio.site.socialImage, 'site.socialImage');
checkOptionalAsset(portfolio.person.resume, 'person.resume');
checkOptionalAsset('media/hero-pipeline.mp4', 'hero.video');
checkOptionalAsset('media/hero-pipeline.vtt', 'hero.captions');

function checkUniqueIds(items, label) {
  const seen = new Set();
  for (const item of items) {
    if (!item.id || typeof item.id !== 'string') {
      errors.push(`Missing id in ${label}`);
      continue;
    }
    if (seen.has(item.id)) {
      errors.push(`Duplicate id "${item.id}" in ${label}`);
    }
    seen.add(item.id);
  }
}

checkUniqueIds(portfolio.projects, 'projects');
checkUniqueIds(portfolio.credentials, 'credentials');
checkUniqueIds(portfolio.experience, 'experience');
checkUniqueIds(portfolio.skills, 'skills');

for (const project of portfolio.projects) {
  const prefix = `projects[${project.id}]`;
  for (const reqField of ['title', 'tagline', 'summary', 'problem', 'approach']) {
    if (!project[reqField] || String(project[reqField]).trim() === '') {
      errors.push(`Missing required field "${reqField}" in ${prefix}`);
    }
  }
  if (!GITHUB_REPO_RE.test(project.repoUrl)) {
    errors.push(`Invalid GitHub repoUrl in ${prefix}: "${project.repoUrl}"`);
  }
  if (project.demoUrl && !HTTP_URL_RE.test(project.demoUrl)) {
    errors.push(`Malformed demoUrl in ${prefix}: "${project.demoUrl}"`);
  }
  if (!Array.isArray(project.stack) || project.stack.length === 0) {
    errors.push(`Empty technology stack in ${prefix}`);
  }
  for (const [mIdx, metric] of (project.metrics || []).entries()) {
    if (!metric.label || !metric.value || !metric.evidence) {
      errors.push(`Metric missing label/value/evidence at ${prefix}.metrics[${mIdx}]`);
    }
  }
  checkOptionalAsset(project.downloadUrl, `${prefix}.downloadUrl`);
  checkOptionalAsset(project.screenshot, `${prefix}.screenshot`);
}

for (const cred of portfolio.credentials) {
  const prefix = `credentials[${cred.id}]`;
  if (!cred.name || !cred.issuer || !cred.completionDate) {
    warnings.push(`Incomplete credential (will be hidden) at ${prefix}`);
  }
  if (cred.verificationUrl && !HTTP_URL_RE.test(cred.verificationUrl)) {
    errors.push(`Malformed verificationUrl at ${prefix}: "${cred.verificationUrl}"`);
  }
  checkOptionalAsset(cred.certificateImage, `${prefix}.certificateImage`);
}

console.log('=== Portfolio Content Validation ===\n');
console.log(`Projects: ${portfolio.projects.length} | Credentials: ${portfolio.credentials.length} | Experience: ${portfolio.experience.length} | Active theme: ${portfolio.site.activeTheme}`);

if (warnings.length > 0) {
  console.log('\nWarnings:');
  warnings.forEach((w) => console.warn(`  [WARN] ${w}`));
}

if (errors.length > 0) {
  console.error('\nErrors:');
  errors.forEach((e) => console.error(`  [ERROR] ${e}`));
  process.exit(1);
}

console.log('\nContent validation passed with 0 errors.');
