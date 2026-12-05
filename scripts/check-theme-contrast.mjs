import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { buildSync } from 'esbuild';

const rootDir = process.cwd();
const themesPath = path.join(rootDir, 'src/theme/themes.ts');

const bundled = buildSync({
  entryPoints: [themesPath],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'node',
});

const mod = { exports: {} };
const fn = new Function('exports', 'require', 'module', bundled.outputFiles[0].text);
fn(mod.exports, () => ({}), mod);

const { themes, contrastRatio } = mod.exports;

const pairs = (t) => [
  { name: 'textPrimary on canvas', fg: t.semantic.textPrimary, bg: t.core.canvas, min: 4.5, type: 'body' },
  { name: 'textPrimary on surfaceElevated', fg: t.semantic.textPrimary, bg: t.semantic.surfaceElevated, min: 4.5, type: 'body' },
  { name: 'textPrimary on surfaceTint', fg: t.semantic.textPrimary, bg: t.semantic.surfaceTint, min: 4.5, type: 'body' },
  { name: 'textSecondary on canvas', fg: t.semantic.textSecondary, bg: t.core.canvas, min: 4.5, type: 'body' },
  { name: 'textSecondary on surfaceElevated', fg: t.semantic.textSecondary, bg: t.semantic.surfaceElevated, min: 4.5, type: 'body' },
  { name: 'textSecondary on surfaceTint', fg: t.semantic.textSecondary, bg: t.semantic.surfaceTint, min: 4.5, type: 'body' },
  { name: 'textMuted on canvas', fg: t.semantic.textMuted, bg: t.core.canvas, min: 4.5, type: 'body' },
  { name: 'textMuted on surfaceTint', fg: t.semantic.textMuted, bg: t.semantic.surfaceTint, min: 4.5, type: 'body' },
  { name: 'accentInk on canvas', fg: t.semantic.accentInk, bg: t.core.canvas, min: 4.5, type: 'body/badge' },
  { name: 'accentInk on surfaceElevated', fg: t.semantic.accentInk, bg: t.semantic.surfaceElevated, min: 4.5, type: 'body/badge' },
  { name: 'accentDisplay on canvas (large >=24px)', fg: t.semantic.accentDisplay, bg: t.core.canvas, min: 3.0, type: 'large/ui' },
  { name: 'borderStrong on canvas (UI controls)', fg: t.semantic.borderStrong, bg: t.core.canvas, min: 3.0, type: 'ui-control' },
  { name: 'borderStrong on surfaceElevated', fg: t.semantic.borderStrong, bg: t.semantic.surfaceElevated, min: 3.0, type: 'ui-control' },
  { name: 'textOnAccent on raw accent fill', fg: t.semantic.textOnAccent, bg: t.core.accent, min: 4.5, type: 'body' },
  { name: 'textOnAnchor on raw anchor fill', fg: t.semantic.textOnAnchor, bg: t.core.anchor, min: 4.5, type: 'body' },
  { name: 'accentOnAnchor on raw anchor fill', fg: t.semantic.accentOnAnchor, bg: t.core.anchor, min: 4.5, type: 'body' },
];

let failures = 0;

console.log('=== Theme WCAG 2.2 AA Contrast Audit ===\n');

for (const theme of Object.values(themes)) {
  const rawSecRatio = contrastRatio(theme.core.secondary, theme.core.canvas);
  const rawAccRatio = contrastRatio(theme.core.accent, theme.core.canvas);
  console.log(
    `Theme: ${theme.name} (${theme.id}) | raw secondary/canvas=${rawSecRatio.toFixed(2)}:1 | raw accent/canvas=${rawAccRatio.toFixed(2)}:1`,
  );

  for (const check of pairs(theme)) {
    const ratio = contrastRatio(check.fg, check.bg);
    const ok = ratio >= check.min;
    if (!ok) {
      failures += 1;
      console.error(
        `  [FAIL] ${check.name}: ${check.fg} on ${check.bg} => ${ratio.toFixed(2)}:1 (requires >= ${check.min}:1 for ${check.type})`,
      );
    } else {
      console.log(
        `  [PASS] ${check.name}: ${check.fg} on ${check.bg} => ${ratio.toFixed(2)}:1 (min ${check.min}:1)`,
      );
    }
  }
  console.log('');
}

if (failures > 0) {
  console.error(`Contrast audit failed with ${failures} violation(s).`);
  process.exit(1);
}

console.log(`All ${Object.keys(themes).length} themes passed semantic WCAG 2.2 AA contrast checks.`);
void fs;
void vm;
