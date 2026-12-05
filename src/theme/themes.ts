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
  /** Primary body and display ink on canvas surfaces (>= 4.5:1). */
  textPrimary: string;
  /** Supporting hierarchy ink on canvas surfaces (>= 4.5:1). */
  textSecondary: string;
  /** Restrained metadata / caption ink on canvas surfaces (>= 4.5:1). */
  textMuted: string;
  /** Subtle elevated card/panel background derived from canvas. */
  surfaceElevated: string;
  /** Subtle alternating band background derived from canvas. */
  surfaceTint: string;
  /** Hairline non-interactive structural divider. */
  borderSubtle: string;
  /** Interactive control border / focus / indicator color (>= 3:1 vs canvas). */
  borderStrong: string;
  /** High-contrast accent ink for small badges/labels/icons on canvas (>= 4.5:1). */
  accentInk: string;
  /** Display-size (>= 24px / 18.67px bold) accent color (>= 3:1 vs canvas). */
  accentDisplay: string;
  /** Ink rendered directly on raw accent background fills (>= 4.5:1). */
  textOnAccent: string;
  /** Ink rendered directly on anchor (inverse) background fills (>= 4.5:1). */
  textOnAnchor: string;
  /** Accent highlight usable on dark anchor surfaces (>= 3:1 / >= 4.5:1). */
  accentOnAnchor: string;
  /** Translucent backdrop for sticky header. */
  headerBackdrop: string;
}

export interface ThemeDefinition {
  id: ThemeName;
  name: string;
  description: string;
  core: ThemeCoreTokens;
  semantic: ThemeSemanticTokens;
}

/**
 * Single key controlling the portfolio's active visual palette.
 * Changing this value switches the entire site without editing components.
 */
export const activeTheme: ThemeName = 'sovereign-trust';

function parseHex(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function toHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

function mixHex(hexA: string, hexB: string, weightB: number): string {
  const [r1, g1, b1] = parseHex(hexA);
  const [r2, g2, b2] = parseHex(hexB);
  const w = Math.max(0, Math.min(1, weightB));
  return toHex(r1 + (r2 - r1) * w, g1 + (g2 - g1) * w, b1 + (b2 - b1) * w);
}

function linearChannel(c: number): number {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = parseHex(hex);
  return 0.2126 * linearChannel(r) + 0.7152 * linearChannel(g) + 0.0722 * linearChannel(b);
}

export function contrastRatio(fgHex: string, bgHex: string): number {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Ensures foreground meets a minimum WCAG contrast ratio against all listed
 * background surfaces by mixing toward `targetHex` (typically `anchor`).
 */
function ensureContrast(
  fgHex: string,
  backgrounds: string[],
  targetHex: string,
  minRatio: number,
): string {
  const passesAll = (candidate: string) =>
    backgrounds.every((bg) => contrastRatio(candidate, bg) >= minRatio);

  if (passesAll(fgHex)) return fgHex.toUpperCase();

  for (let step = 1; step <= 100; step++) {
    const candidate = mixHex(fgHex, targetHex, step / 100);
    if (passesAll(candidate)) return candidate;
  }
  return targetHex.toUpperCase();
}

function buildTheme(
  id: ThemeName,
  name: string,
  description: string,
  core: ThemeCoreTokens,
): ThemeDefinition {
  const surfaceElevated = mixHex(core.canvas, '#FFFFFF', 0.55);
  const surfaceTint = mixHex(core.canvas, core.anchor, 0.04);
  const lightSurfaces = [core.canvas, surfaceElevated, surfaceTint];

  const textPrimary = ensureContrast(core.anchor, lightSurfaces, '#000000', 7.0);
  const textSecondary = ensureContrast(core.secondary, lightSurfaces, core.anchor, 4.7);
  const textMuted = ensureContrast(
    mixHex(core.secondary, core.canvas, 0.22),
    lightSurfaces,
    core.anchor,
    4.6,
  );

  // Subtle decorative divider vs accessible 3:1 interactive control boundary
  const borderSubtle = mixHex(core.canvas, core.anchor, 0.14);
  const borderStrong = ensureContrast(
    mixHex(core.secondary, core.canvas, 0.25),
    lightSurfaces,
    core.anchor,
    3.2,
  );

  // Accent derived safely for small ink (>= 4.5:1) and large display/graphics (>= 3:1)
  const accentInk = ensureContrast(core.accent, lightSurfaces, core.anchor, 4.6);
  const accentDisplay = ensureContrast(core.accent, lightSurfaces, core.anchor, 3.1);

  const textOnAccent = ensureContrast(core.anchor, [core.accent], '#000000', 4.6);
  const textOnAnchor = ensureContrast(core.canvas, [core.anchor], '#FFFFFF', 7.0);
  const accentOnAnchor = ensureContrast(core.accent, [core.anchor], core.canvas, 4.6);

  const [cr, cg, cb] = parseHex(core.canvas);
  const headerBackdrop = `rgba(${cr}, ${cg}, ${cb}, 0.92)`;

  return {
    id,
    name,
    description,
    core,
    semantic: {
      textPrimary,
      textSecondary,
      textMuted,
      surfaceElevated,
      surfaceTint,
      borderSubtle,
      borderStrong,
      accentInk,
      accentDisplay,
      textOnAccent,
      textOnAnchor,
      accentOnAnchor,
      headerBackdrop,
    },
  };
}

export const themes: Record<ThemeName, ThemeDefinition> = {
  'sovereign-trust': buildTheme(
    'sovereign-trust',
    'Sovereign Trust',
    'Deep slate ink, warm archival paper, and antique gold structural accents.',
    {
      anchor: '#0F172A',
      secondary: '#334155',
      accent: '#C5A059',
      canvas: '#F8F6F0',
    },
  ),
  'heritage-estate': buildTheme(
    'heritage-estate',
    'Heritage Estate',
    'Forest emerald anchor, espresso charcoal, burnished brass, and warm vellum.',
    {
      anchor: '#0D3B2E',
      secondary: '#1C1917',
      accent: '#C69B3C',
      canvas: '#F4EADE',
    },
  ),
  'pure-quiet-luxury': buildTheme(
    'pure-quiet-luxury',
    'Pure Quiet Luxury',
    'Espresso umber, muted taupe hierarchy, warm stone, and parchment canvas.',
    {
      anchor: '#2C2A29',
      secondary: '#8B7D6B',
      accent: '#B5AC9E',
      canvas: '#E8DFD2',
    },
  ),
  'imperial-reserve': buildTheme(
    'imperial-reserve',
    'Imperial Reserve',
    'Burgundy reserve ink, obsidian slate, sovereign gold, and soft alabaster.',
    {
      anchor: '#4A0E17',
      secondary: '#222222',
      accent: '#D4AF37',
      canvas: '#FAF7F2',
    },
  ),
  'monolith-executive': buildTheme(
    'monolith-executive',
    'Monolith Executive',
    'Pure carbon black, slate charcoal, brushed silver, and cool architectural paper.',
    {
      anchor: '#0A0A0A',
      secondary: '#36454F',
      accent: '#BFC1C2',
      canvas: '#F4F4F6',
    },
  ),
  'royal-sapphire': buildTheme(
    'royal-sapphire',
    'Royal Sapphire',
    'Midnight sapphire ink, steel slate, champagne linen, and crisp frost canvas.',
    {
      anchor: '#0B2545',
      secondary: '#4A5768',
      accent: '#E6D2B5',
      canvas: '#F7F9FB',
    },
  ),
};

export function resolveTheme(themeName?: ThemeName): ThemeDefinition {
  if (themeName && themeName in themes) {
    return themes[themeName];
  }
  return themes[activeTheme];
}

export function applyThemeToDocument(themeName: ThemeName, root: HTMLElement = document.documentElement): void {
  const theme = resolveTheme(themeName);
  const { core, semantic } = theme;

  root.dataset.theme = theme.id;
  root.style.setProperty('--color-anchor', core.anchor);
  root.style.setProperty('--color-secondary', core.secondary);
  root.style.setProperty('--color-accent', core.accent);
  root.style.setProperty('--color-canvas', core.canvas);

  root.style.setProperty('--text-primary', semantic.textPrimary);
  root.style.setProperty('--text-secondary', semantic.textSecondary);
  root.style.setProperty('--text-muted', semantic.textMuted);
  root.style.setProperty('--surface-elevated', semantic.surfaceElevated);
  root.style.setProperty('--surface-tint', semantic.surfaceTint);
  root.style.setProperty('--border-subtle', semantic.borderSubtle);
  root.style.setProperty('--border-strong', semantic.borderStrong);
  root.style.setProperty('--accent-ink', semantic.accentInk);
  root.style.setProperty('--accent-display', semantic.accentDisplay);
  root.style.setProperty('--text-on-accent', semantic.textOnAccent);
  root.style.setProperty('--text-on-anchor', semantic.textOnAnchor);
  root.style.setProperty('--accent-on-anchor', semantic.accentOnAnchor);
  root.style.setProperty('--header-backdrop', semantic.headerBackdrop);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', core.canvas);
  }
}
