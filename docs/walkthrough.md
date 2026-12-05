# Portfolio Walkthrough & Verification Log

> **Truth-First Reporting:** This walkthrough records strictly what was verified through actual execution in this workspace and clearly documents the browser screenshot limitation encountered in this environment.

---

## 1. Automated Verification Summary (Observed Passing)

All commands ran cleanly after the final code edit (`2026-12-06`):

| Check | Command | Observed Result |
| --- | --- | --- |
| TypeScript | `npm run typecheck` (`tsc --noEmit`) | **PASS** — 0 errors |
| Linting & JSX Accessibility | `npm run lint` (`eslint .`) | **PASS** — 0 errors, 0 warnings (`eslint-plugin-jsx-a11y`, `eslint-plugin-react-hooks`, `typescript-eslint`) |
| Theme WCAG 2.2 AA Contrast | `npm run check:contrast` | **PASS** — All 6 themes × 16 semantic foreground/background pairs passed (`>= 4.5:1` body, `>= 3.0:1` large display/UI controls) |
| Content & Evidence Integrity | `npm run validate:content` | **PASS** — 4 projects, 10 credentials (10/10 verified certificate images, 2 verification links), active `resume.pdf` link, 0 experience, 0 placeholders, 0 missing public assets, 0 phone numbers in site content |
| Interactive & Accessibility Tests | `npm test` (`vitest run`) | **PASS** — 8 / 8 specs passed (`src/test/portfolio.test.tsx`) |
| Production Subpath Build | `VITE_BASE_PATH=/portfolio/ npm run build` | **PASS** — Built `dist/` in 360 ms (`index-*.js`: `94.27 kB` gzip; `index-*.css`: `7.15 kB` gzip; masked `dist/resume.pdf` (`60,714` B) + 10 `dist/certificates/*.jpg` present) |
| Preview HTTP Asset Check | `npx vite preview --base /portfolio/ --host 127.0.0.1 --port 4173` | **PASS** — HTTP `200` on `/portfolio/`, `/portfolio/resume.pdf`, `/portfolio/og-image.png`, and all 10 `/portfolio/certificates/*.jpg` |

---

## 2. Verified Interactive & Accessibility Behaviors (`src/test/portfolio.test.tsx`)

1. **Identity & Single-Source Invariants:** Verified exactly one `<h1>`, absence of phone numbers in rendered text, hidden empty `#experience` section and nav link, active external Resume links (`href` containing `resume.pdf`, `target="_blank" rel="noopener noreferrer"`), `Currently Pursuing (2023–2027)` degree phrasing with `7.8 / 10` CGPA, all 5 spoken languages without fake percentage bars, and all 4 verified `https://github.com/Mr-Faisal-0/...` repository URLs (`target="_blank" rel="noopener noreferrer"`).
2. **Welcome Layer Reversibility & Safety:** Verified `#top` remains accessible (`no aria-hidden`, `no inert`) at `scrollY = 0` (including guard `rect.height > 0` so unmeasured layout frames never lock `#top`), applies `aria-hidden="true"` and `inert` when scrolled completely off-screen (`rect.bottom <= 4`), and immediately restores normal accessibility when scrolled back to the top.
3. **Reduced Motion:** Verified `.welcome--static` activates under `prefers-reduced-motion: reduce`.
4. **Mobile Navigation & Keyboard Escape:** Verified `.nav-toggle` updates `aria-expanded` (`false` → `true`), opens `#primary-nav`, and pressing `Escape` closes the menu and restores focus to `.nav-toggle`.
5. **SkillZen AI Case Study & Carousel:** Verified SkillZen AI 5-stage breakdown expands/collapses via `aria-expanded`, displays verified `40 / 30 / 20 / 10%` weights and explanatory diagram caption, and verified the Additional Systems carousel (`role="region"`, `aria-roledescription="carousel"`) transitions `"1 of 3"` → `"2 of 3"` → `"3 of 3"` → `"2 of 3"` via Next button, dot selector, and `ArrowLeft` key with zero nested anchors.
6. **Credentials Filter & Certificate Lightbox:** Verified filtering across `All` (10), `Course completions` (8), `Competitions & hackathons` (1), and `Other recognitions` (1), 10/10 genuine uploaded certificate thumbnail renders (`ibm-skillsbuild-ai.jpg`, `team-vortex-ideation.jpg`, `django-hackathon.jpg`, and the 7 earlier certificates), 2 verified external badge links (`academy.claude.com` and `credly.com`), active `resume.pdf` download links across navigation, and interactive Lightbox Next/Previous navigation and `Escape` focus restoration.
7. **Contact Copy Email:** Verified clicking `Copy email` invokes `navigator.clipboard.writeText('mohammedfaisalpasha0@gmail.com')` and updates the `role="status"` live region on both success and failure.
8. **Six-Theme Switching:** Verified `applyThemeToDocument()` switches `data-theme` and CSS custom properties across all 6 configured themes (`sovereign-trust`, `heritage-estate`, `pure-quiet-luxury`, `imperial-reserve`, `monolith-executive`, `royal-sapphire`).

---

## 3. Social Card Asset Inspection

- Generated `public/og-image.png` (`1200×630` RGBA PNG, `70 KB`) and visually inspected it directly: verified Sovereign Trust `#F8F6F0` background, `#0F172A` editorial serif typography, `#C5A059` gold rules, `BANGALORE, INDIA · UTC+05:30` metadata, and the right-hand `DATA -> INTELLIGENCE -> OUTCOME` architectural panel.

---

## 4. Browser Runtime Limitation (Live Screenshots Not Captured)

- **Attempted live browser inspection:** Started `vite preview` at `http://127.0.0.1:4173/` and delegated visual + multi-viewport inspection (`375px`, `768px`, `1440px`, `320px–1600px+`) to the built-in `browser` subagent.
- **Observed block:** The `browser` subagent reported `BLOCKED / BROWSER_RUNTIME_UNAVAILABLE` (`ISOLATED_WORLD_UNAVAILABLE: Electron isolated world execution is required for agentBrowser`, `webview.sendInputEvent is not supported`, `has_screenshot: false`).
- **Additional runtime checks:** Local `playwright` / Chromium is not installed, and `/usr/bin/safaridriver` declined session creation because Safari's `"Allow remote automation"` Developer toggle is disabled.
- **Honest scope statement:** Real rendered browser screenshots at `375px`, `768px`, and `1440px`, computed runtime scroll-width checks, live scroll-driven CSS animation frame observation, and Lighthouse scores were **not captured** in this environment and are therefore not claimed.

---

## 5. Recommended Local Visual Walkthrough Checklist

Run `npm run build && npm run preview`, open `http://localhost:4173` in Safari/Chrome DevTools, and verify visually:

- [ ] **Welcome (`1440×900` & `375×812`):** `Welcome.` lifts/fades smoothly on scroll down, restores on scroll back to top, and stays static when reduced motion is enabled.
- [ ] **Header:** Sticky header remains visible at Hero top, hides on downward scroll past Hero, reappears on upward scroll, stays visible on keyboard focus, and mobile menu opens/closes cleanly at `375px`.
- [ ] **Responsive overflow (`320px`, `360px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1600px`):** Confirm zero horizontal scrollbar (`document.documentElement.scrollWidth <= window.innerWidth`).
- [ ] **Hero & Case Study SVGs:** Confirm `PipelineIllustration` (`RAW DATA → INTELLIGENCE → USEFUL OUTCOME`) and `SkillZenArchitecture` diagrams remain crisp and legible across widths.
- [ ] **Carousel & Contact:** Swipe/click through `Obsidian Sentinel`, `Sovereign Mesh`, and `Aegisquant`, inspect 5-stage drawers, test `Copy email`, and confirm zero console errors.
