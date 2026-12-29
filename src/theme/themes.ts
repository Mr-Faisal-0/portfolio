export type ThemeName =
  | 'sovereign-trust'
  | 'heritage-estate'
  | 'pure-quiet-luxury'
  | 'imperial-reserve'
  | 'monolith-executive'
  | 'royal-sapphire';

export interface ThemeCoreTokens {
  anchor: string;
  secondary: string;
  accent: string;
  canvas: string;
}

export interface ThemeSemanticTokens {
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  surfaceElevated: string;
  surfaceTint: string;
  borderSubtle: string;
  borderStrong: string;
  accentInk: string;
  accentDisplay: string;
  textOnAccent: string;
  textOnAnchor: string;
  accentOnAnchor: string;
  headerBackdrop: string;
}

export interface ThemeDefinition {
  id: ThemeName;
  name: string;
  description: string;
  core: ThemeCoreTokens;
  semantic: ThemeSemanticTokens;
}

export const activeTheme: ThemeName = 'sovereign-trust';

function parseHex(hex: string): [number, number, number] {
  const num = parseInt(hex.replace('#', ''), 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function toHex(r: number, g: number, b: number): string {
  const c = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return '#' + [c(r), c(g), c(b)].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}

function mixHex(hexA: string, hexB: string, weightB: number): string {
  const [r1, g1, b1] = parseHex(hexA);
  const [r2, g2, b2] = parseHex(hexB);
  const w = Math.max(0, Math.min(1, weightB));
  return toHex(r1 + (r2 - r1) * w, g1 + (g2 - g1) * w, b1 + (b2 - b1) * w);
}

const lin = (c: number) => {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

export function relativeLuminance(hex: string): number {
  const [r, g, b] = parseHex(hex);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function contrastRatio(fgHex: string, bgHex: string): number {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function ensureContrast(fg: string, bgs: string[], target: string, minRatio: number): string {
  const passes = (cand: string) => bgs.every((bg) => contrastRatio(cand, bg) >= minRatio);
  if (passes(fg)) return fg.toUpperCase();
  for (let step = 1; step <= 100; step++) {
    const cand = mixHex(fg, target, step / 100);
    if (passes(cand)) return cand;
  }
  return target.toUpperCase();
}

function computeSemantic(core: ThemeCoreTokens): ThemeSemanticTokens {
  const surfaceElevated = mixHex(core.canvas, '#FFFFFF', 0.55);
  const surfaceTint = mixHex(core.canvas, core.anchor, 0.04);
  const light = [core.canvas, surfaceElevated, surfaceTint];
  const [cr, cg, cb] = parseHex(core.canvas);

  return {
    textPrimary: ensureContrast(core.anchor, light, '#000000', 7.0),
    textSecondary: ensureContrast(core.secondary, light, core.anchor, 4.7),
    textMuted: ensureContrast(mixHex(core.secondary, core.canvas, 0.22), light, core.anchor, 4.6),
    surfaceElevated,
    surfaceTint,
    borderSubtle: mixHex(core.canvas, core.anchor, 0.14),
    borderStrong: ensureContrast(mixHex(core.secondary, core.canvas, 0.25), light, core.anchor, 3.2),
    accentInk: ensureContrast(core.accent, light, core.anchor, 4.6),
    accentDisplay: ensureContrast(core.accent, light, core.anchor, 3.1),
    textOnAccent: ensureContrast(core.anchor, [core.accent], '#000000', 4.6),
    textOnAnchor: ensureContrast(core.canvas, [core.anchor], '#FFFFFF', 7.0),
    accentOnAnchor: ensureContrast(core.accent, [core.anchor], core.canvas, 4.6),
    headerBackdrop: `rgba(${cr}, ${cg}, ${cb}, 0.92)`,
  };
}

/** Defines a theme whose semantic WCAG tokens compute lazily once on first access. */
function defineTheme(id: ThemeName, name: string, description: string, core: ThemeCoreTokens): ThemeDefinition {
  let cached: ThemeSemanticTokens | undefined;
  return {
    id,
    name,
    description,
    core,
    get semantic() {
      return (cached ??= computeSemantic(core));
    },
  };
}

export const themes: Record<ThemeName, ThemeDefinition> = {
  'sovereign-trust': defineTheme('sovereign-trust', 'Sovereign Trust', 'Deep slate ink, warm archival paper, and antique gold structural accents.', {
    anchor: '#0F172A', secondary: '#334155', accent: '#C5A059', canvas: '#F8F6F0',
  }),
  'heritage-estate': defineTheme('heritage-estate', 'Heritage Estate', 'Forest emerald anchor, espresso charcoal, burnished brass, and warm vellum.', {
    anchor: '#0D3B2E', secondary: '#1C1917', accent: '#C69B3C', canvas: '#F4EADE',
  }),
  'pure-quiet-luxury': defineTheme('pure-quiet-luxury', 'Pure Quiet Luxury', 'Espresso umber, muted taupe hierarchy, warm stone, and parchment canvas.', {
    anchor: '#2C2A29', secondary: '#8B7D6B', accent: '#B5AC9E', canvas: '#E8DFD2',
  }),
  'imperial-reserve': defineTheme('imperial-reserve', 'Imperial Reserve', 'Burgundy reserve ink, obsidian slate, sovereign gold, and soft alabaster.', {
    anchor: '#4A0E17', secondary: '#222222', accent: '#D4AF37', canvas: '#FAF7F2',
  }),
  'monolith-executive': defineTheme('monolith-executive', 'Monolith Executive', 'Pure carbon black, slate charcoal, brushed silver, and cool architectural paper.', {
    anchor: '#0A0A0A', secondary: '#36454F', accent: '#BFC1C2', canvas: '#F4F4F6',
  }),
  'royal-sapphire': defineTheme('royal-sapphire', 'Royal Sapphire', 'Midnight sapphire ink, steel slate, champagne linen, and crisp frost canvas.', {
    anchor: '#0B2545', secondary: '#4A5768', accent: '#E6D2B5', canvas: '#F7F9FB',
  }),
};

export function resolveTheme(themeName?: ThemeName): ThemeDefinition {
  return themeName && themeName in themes ? themes[themeName] : themes[activeTheme];
}

const CSS_VAR_MAP: Array<[string, (t: ThemeDefinition) => string]> = [
  ['--color-anchor', (t) => t.core.anchor],
  ['--color-secondary', (t) => t.core.secondary],
  ['--color-accent', (t) => t.core.accent],
  ['--color-canvas', (t) => t.core.canvas],
  ['--text-primary', (t) => t.semantic.textPrimary],
  ['--text-secondary', (t) => t.semantic.textSecondary],
  ['--text-muted', (t) => t.semantic.textMuted],
  ['--surface-elevated', (t) => t.semantic.surfaceElevated],
  ['--surface-tint', (t) => t.semantic.surfaceTint],
  ['--border-subtle', (t) => t.semantic.borderSubtle],
  ['--border-strong', (t) => t.semantic.borderStrong],
  ['--accent-ink', (t) => t.semantic.accentInk],
  ['--accent-display', (t) => t.semantic.accentDisplay],
  ['--text-on-accent', (t) => t.semantic.textOnAccent],
  ['--text-on-anchor', (t) => t.semantic.textOnAnchor],
  ['--accent-on-anchor', (t) => t.semantic.accentOnAnchor],
  ['--header-backdrop', (t) => t.semantic.headerBackdrop],
];

export function applyThemeToDocument(themeName: ThemeName, root: HTMLElement = document.documentElement): void {
  const theme = resolveTheme(themeName);
  root.dataset.theme = theme.id;
  for (const [varName, getter] of CSS_VAR_MAP) {
    root.style.setProperty(varName, getter(theme));
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.core.canvas);
}
