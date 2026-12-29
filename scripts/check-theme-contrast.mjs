import path from 'node:path';
import { buildSync } from 'esbuild';

const { outputFiles } = buildSync({ entryPoints: [path.join(process.cwd(), 'src/theme/themes.ts')], bundle: true, write: false, format: 'cjs', platform: 'node' });
const mod = { exports: {} };
new Function('exports', 'require', 'module', outputFiles[0].text)(mod.exports, () => ({}), mod);
const { themes, contrastRatio } = mod.exports;

const pairs = (t) => [
  ['textPrimary on canvas', t.semantic.textPrimary, t.core.canvas, 4.5, 'body'],
  ['textPrimary on surfaceElevated', t.semantic.textPrimary, t.semantic.surfaceElevated, 4.5, 'body'],
  ['textPrimary on surfaceTint', t.semantic.textPrimary, t.semantic.surfaceTint, 4.5, 'body'],
  ['textSecondary on canvas', t.semantic.textSecondary, t.core.canvas, 4.5, 'body'],
  ['textSecondary on surfaceElevated', t.semantic.textSecondary, t.semantic.surfaceElevated, 4.5, 'body'],
  ['textSecondary on surfaceTint', t.semantic.textSecondary, t.semantic.surfaceTint, 4.5, 'body'],
  ['textMuted on canvas', t.semantic.textMuted, t.core.canvas, 4.5, 'body'],
  ['textMuted on surfaceTint', t.semantic.textMuted, t.semantic.surfaceTint, 4.5, 'body'],
  ['accentInk on canvas', t.semantic.accentInk, t.core.canvas, 4.5, 'body/badge'],
  ['accentInk on surfaceElevated', t.semantic.accentInk, t.semantic.surfaceElevated, 4.5, 'body/badge'],
  ['accentDisplay on canvas (large >=24px)', t.semantic.accentDisplay, t.core.canvas, 3.0, 'large/ui'],
  ['borderStrong on canvas (UI controls)', t.semantic.borderStrong, t.core.canvas, 3.0, 'ui-control'],
  ['borderStrong on surfaceElevated', t.semantic.borderStrong, t.semantic.surfaceElevated, 3.0, 'ui-control'],
  ['textOnAccent on raw accent fill', t.semantic.textOnAccent, t.core.accent, 4.5, 'body'],
  ['textOnAnchor on raw anchor fill', t.semantic.textOnAnchor, t.core.anchor, 4.5, 'body'],
  ['accentOnAnchor on raw anchor fill', t.semantic.accentOnAnchor, t.core.anchor, 4.5, 'body'],
];

let failures = 0;
console.log('=== Theme WCAG 2.2 AA Contrast Audit ===\n');
for (const t of Object.values(themes)) {
  console.log(`Theme: ${t.name} (${t.id}) | raw secondary/canvas=${contrastRatio(t.core.secondary, t.core.canvas).toFixed(2)}:1 | raw accent/canvas=${contrastRatio(t.core.accent, t.core.canvas).toFixed(2)}:1`);
  for (const [name, fg, bg, min, type] of pairs(t)) {
    const ratio = contrastRatio(fg, bg);
    if (ratio < min) {
      failures++;
      console.error(`  [FAIL] ${name}: ${fg} on ${bg} => ${ratio.toFixed(2)}:1 (requires >= ${min}:1 for ${type})`);
    } else {
      console.log(`  [PASS] ${name}: ${fg} on ${bg} => ${ratio.toFixed(2)}:1 (min ${min}:1)`);
    }
  }
  console.log('');
}
if (failures) {
  console.error(`Contrast audit failed with ${failures} violation(s).`);
  process.exit(1);
}
console.log(`All ${Object.keys(themes).length} themes passed semantic WCAG 2.2 AA contrast checks.`);
