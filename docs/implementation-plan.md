# Implementation Plan — Mohammed Faisal Pasha AI/ML Portfolio

> **Stage A Deliverable** — Created after complete workspace inspection and repository verification across all four target GitHub repositories. No application code, dependencies, or existing files outside `docs/` have been altered.

---

## 1. Current Workspace Findings

- **Workspace path:** `/Users/mohammedfaisalpasha/MY PROJECTS/portfolio`
- **Files currently present on disk:**
  - `.github/workflows/deploy.yml` (59 lines — GitHub Pages Actions workflow)
  - `.gitignore` (4 lines — `node_modules`, `dist`, `.DS_Store`, `*.local`)
  - `.DS_Store` and `.git/`
- **Git status & history:**
  - Branch `main`, tracking `origin/main` at commit `4041cf2fdbd73773e339ba1a923d7111a7b808a4` (`"Add portfolio site"`, dated `2026-11-07`).
  - 26 files tracked in `HEAD` (`package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `public/favicon.svg`, `README.md`, `src/**`) are currently **deleted (unstaged)** in the working tree.
  - **Git remote discrepancy:** `origin` currently points to `https://github.com/Mr-Faisal-0/M-Faisal-Portfolio.git`, which returns **HTTP 404 Not Found** via GitHub API. Meanwhile, the intended target repository `https://github.com/Mr-Faisal-0/portfolio` exists on GitHub as a public repository containing 1 initial commit (`88c81c1`, `2026-12-05T22:05:03Z`, empty tree except initial commit, GitHub Pages not yet enabled).
- **Local runtime environment:** Node `v26.10.0`, npm `11.19.1`, `gh` CLI `2.106.1` (authenticated as `Mr-Faisal-0` with `repo` and `workflow` scopes in macOS keyring). Note: binaries live in `/opt/homebrew/bin`.
- **Resume availability:** Searched workspace and full git object history (`git rev-list --objects --all`). **No resume PDF exists.**

---

## 2. Existing Architecture & Preservation Decisions

1. **Preserve & refine existing infrastructure:**
   - **Retain `.gitignore`** (adding any test/coverage or scratch ignores only if necessary).
   - **Retain and upgrade `.github/workflows/deploy.yml`:** Keep the existing official Actions permissions (`contents: read`, `pages: write`, `id-token: write`), `pages` concurrency group, Node 22 setup, and `configure-pages@v5` / `upload-pages-artifact@v3` / `deploy-pages@v4` flow; enhance with `cache: 'npm'`, explicit `VITE_BASE_PATH` injection derived from repository name (supporting `/portfolio/` subpath and root override), pre-build checks (`npm run typecheck`, `npm run lint`, `npm run check:contrast`, `npm run validate:content`), and clean `npm ci`.
2. **Adopt and substantially evolve the `HEAD` architectural foundation:**
   - Commit `4041cf2` used **React 19 + TypeScript + Vite 7** with a clean single-source data module (`src/data/portfolio.ts` + `src/data/types.ts`), HTML metadata injection in `vite.config.ts`, and `base` handling.
   - Because the working tree was cleared and the `HEAD` codebase lacked the Welcome layer, Editorial Studio Journal typography (`@fontsource`), 6-theme contrast-validated CSS token architecture (`src/theme/themes.ts`), hide/reveal scroll Header, Featured SkillZen AI engineering case study + SVG architecture diagram, Scroll-snap 3-project Carousel with 5-part expandable case studies, Credentials gallery + filter chips + lightbox, Education & Milestones timeline, Copy-email live feedback, and validation/contrast scripts, we will rebuild cleanly on **Vite + React 19 + TypeScript** using the clean `src/` architecture defined below while preserving useful conventions (`favicon.svg` monogram motif, `vite.config.ts` metadata transform pattern).

---

## 3. Verified Personal & Academic Content

All personal, academic, and contact data has been audited in `docs/content-ledger.md`:

- **Name:** Mohammed Faisal Pasha
- **Role:** Artificial Intelligence & Machine Learning Engineer (entry-level candidate; never framed as senior or employed)
- **Portfolio Title:** `APPLIED INTELLIGENCE, MADE USEFUL.`
- **Location & Timezone:** `Bangalore, India` · `UTC+05:30` (brief `§5` & `§12`; note prior `HEAD` mentioned `Hassan & Bangalore`)
- **Availability:** `Available for immediate hire`
- **Contact:** `mohammedfaisalpasha0@gmail.com` (primary), `official.muhammedfaisal@gmail.com` (secondary), `https://github.com/Mr-Faisal-0`, `https://www.linkedin.com/in/mohammed-faisal-pasha/`
- **Phone Number:** Strictly omitted everywhere.
- **Resume:** Set to `null` (`''`) until original PDF is provided; all Resume CTAs hidden.
- **Education (in progress):** `B.E. — Artificial Intelligence & Machine Learning`, `Navkis College of Engineering` ("An initiative of Sri M. S. Ramaiah"), `Visvesvaraya Technological University`, `2023–2027` (currently pursuing), CGPA `7.8 / 10`.
- **Experience:** Empty array (`[]`); Experience navigation link and section automatically hidden.
- **Credentials & Achievements (strictly categorized):**
  - Course completion: `IBM SkillsBuild — Getting Started with Artificial Intelligence (2025)`
  - Competition: `2nd Place — Django Hackathon, Navkis College of Engineering (2025)`
  - Other recognition / participation: `3rd Round Participant — Ideation Program, Team Vortex (2026)`
- **Skills & Spoken Languages:** All 7 groups from `§17` (`Programming`, `AI and Machine Learning`, `Web and Backend`, `Databases`, `Computer Science Fundamentals`, `Professional Skills`, `Spoken Languages`: English, Spanish, Kannada, Urdu, Hindi) rendered typographically without percentages or ratings.

---

## 4. Repository Research Findings

All four target repositories under `Mr-Faisal-0` were inspected directly via the GitHub REST API (trees, READMEs, dependencies, entry points, ML/detection/backend engines, schemas, frontend pages, tests, and GitHub Actions/Pages status):

1. **`skillzen-ai`** (`private: true`, Python/Flask/SQLAlchemy/scikit-learn/Vanilla JS/HTML/CSS): Complete multi-page Flask application with student recommendation wizard, admin company management (`Flask-Login`), extended student profiles, application tracking, analytics dashboard, skill trends, and learning paths views. Contains two recommendation engines (`SkillZenAI` in `app/ai_engine.py` and `AdvancedAI` in `app/ai_engine_advanced.py`).
2. **`ObsidianSentinel-`** (`private: false`, TypeScript/React/Vite/Tailwind/Recharts + Python/FastAPI/SQLite WAL/PyYAML/Pytest/Vitest): Phases 1–2 implemented and tested (5 seeded virtual lab assets, 4 Sigma-inspired YAML detection rules `OS-DET-001`..`004` mapped to MITRE ATT&CK, sliding-window brute-force detection, deduplication, incident correlation, API hardening, live UI views). Phases 3–4 (AI Security Gateway, SOAR Playbooks) are client-side simulated previews with docstring-stub backend files.
3. **`SovereignMesh`** (`private: false`, JavaScript/React/Vite/Tailwind + Python/FastAPI/SQLite WAL/Pytest): Phase 1 Core + React Command Center UI shell implemented (`us-east` / `eu-west` standby seeding, 5-table SQLite schema, `/api/v1/health` & `/api/v1/regions`, 8 Pytest tests, SVG topology map & client-side outage simulation UI). Phase 2–7 modules (`failover`, `chaos`, `finops`, `region_node`, Kubernetes, Terraform, Argo CD, monitoring) are 0-byte scaffold files.
4. **`Aegisquant`** (`private: false`, JavaScript/React/Vite/Tailwind/Recharts + Python/FastAPI/SQLite/scikit-learn/joblib/Pytest/Ruff): Full-stack Sovereign Wealth Risk & Fraud Intelligence Terminal with 3 trained scikit-learn models (`LogisticRegression`, `GradientBoostingClassifier`, `RandomForestClassifier`) trained on 1,400 synthetic samples, exact additive linear logit attribution (`compute_shap`), feature drift monitoring (PSI/KS proxy), grounded keyword-retrieval AI Research Analyst (with optional Anthropic synthesis), 7 React pages, backend CI passing (`pytest` + `ruff`), and GitHub Pages frontend build deployed at `https://mr-faisal-0.github.io/Aegisquant/` (though `VITE_API_BASE_URL` is unset, so the Pages UI shows `Backend Telemetry Unavailable`).

---

## 5. Project-Specific Evidence & Limitations

- **SkillZen AI (Featured — 01):**
  - *Blocker:* Repo is **private** (`404` to public visitors). Requires owner action to make public or confirm link policy.
  - *Code vs. Brief conflicts:* Code uses **40% Technical Skills, 30% CGPA, 20% Programming Languages, 10% Non-Technical Skills** in its base weighted scorer (and `AdvancedAI` blends **50% TF-IDF cosine similarity + 50% traditional score**). Seed scripts include **5 companies** (`seed_data.py`), not 15, and **3 static learning paths** (`seed_advanced.py`: Python, ML, React), not personalized 6-month roadmaps across 5 domains.
  - *Portfolio treatment:* Highlight the verified Flask + SQLite + scikit-learn architecture, hybrid TF-IDF cosine + weighted eligibility/scoring pipeline, skill-gap priority actions, and full-stack auth/admin/analytics implementation. Report exact code-verified weights and omit unverified `15 companies` / `6-month 5-domain` claims unless updated evidence is supplied.
- **Obsidian Sentinel (02):** Present honestly as a local-first cybersecurity detection & telemetry platform (Phases 1–2 implemented: YAML rule engine, MITRE ATT&CK mapping, deduplication, incident correlation, API security hardening, live dashboard), explicitly noting SOAR playbooks and AI Gateway modules are simulated UI previews / planned backend phases.
- **Sovereign Mesh (03):** Present honestly as a Phase 1 multi-region resilience & FinOps control-plane prototype (FastAPI + 5-table SQLite WAL schema + React/SVG topology & outage-simulation shell), explicitly disclosing that active probing, automated failover, Chaos Mesh, K8s/Kind, and Terraform modules are scaffolded roadmap phases.
- **Aegisquant (04):** Confirm all 5 contextual-hint areas (ML fraud/risk models, additive Shapley-style logit attribution, 7-view risk dashboard, grounded AI research analyst, PSI/KS drift monitoring) as genuinely implemented in code and tested in `backend/tests/test_api.py`. Disclose clearly that models train on **1,400 synthetic generated samples**, omit any trading/profitability/production/accuracy-superiority claims, and omit the broken static `demoUrl` unless a live backend is hosted.
- **Missing Project Check (`Population Prediction`):** Not present in the four repositories and no resume PDF was provided; excluded pending owner confirmation.

---

## 6. Proposed Information Architecture

Single-page editorial portfolio (`#top` through `#contact`) with semantic landmarks and clear section numbering:

0. **Welcome Layer** (`#welcome`) — Full-viewport calm editorial opening (`Welcome.`, `MOHAMMED FAISAL PASHA`, `ARTIFICIAL INTELLIGENCE & MACHINE LEARNING`, introductory line, scroll cue) with reversible scroll transformation.
1. **Header Navigation** (`<header>`) — Wordmark (`M. Faisal Pasha` / `Mohammed Faisal Pasha`) + `Work`, `Credentials`, `Approach`, (`Experience` hidden when empty), `About`, `Contact`, (`Resume` hidden when null). Intelligent hide-on-scroll-down / reveal-on-scroll-up with focus safety.
2. **Hero** (`#hero`) — Eyebrow (`MOHAMMED FAISAL PASHA / AI & MACHINE LEARNING`), H1 (`I turn complex data into intelligent systems people can rely on.`), supporting positioning copy, status line (`BANGALORE, INDIA · AVAILABLE FOR IMMEDIATE HIRE`), primary CTA (`See selected work`), secondary CTA (`Get in touch` or `Resume` when configured), and original responsive SVG illustration (`RAW DATA → INTELLIGENCE → USEFUL OUTCOME`).
3. **Selected Work** (`#work`) —
   - **Lead Featured Case Study (`01 / SkillZen AI`):** Asymmetric editorial spread with summary, Context/Problem, Approach, Engineering & Architecture (including verified scoring breakdown & explanatory `SkillZenArchitecture` SVG flow diagram), Implementation, Verified Outcome, Stack chips, and `View repository` link (plus conditional `Live demo`). Expandable 5-part structured breakdown (`01 Context` → `05 Outcome`).
   - **Other Projects Showcase (`02 Obsidian Sentinel`, `03 Sovereign Mesh`, `04 Aegisquant`):** Native CSS scroll-snap horizontal carousel (`role="region"`, `aria-roledescription="carousel"`) with each project featuring a distinct visual architecture glyph/diagram, implementation status badge, verified tech stack, non-nested clickable card to repo + external controls (`Previous`, `Next`, dots, `"X of 3"` live counter), and an accessible expandable 5-stage case-study drawer/panel outside the card anchor.
4. **Credentials** (`#credentials`) — `Certifications & Achievements` with keyboard-accessible filter chips (`All`, `Course completions`, `Competitions & hackathons`, `Other recognitions`), staggered typographic cards with accurate category badges, optional certificate preview trigger + accessible lightbox modal (only rendered when `certificateImage` exists).
5. **Approach** (`#approach`) — 4-stage horizontal grid on desktop / vertical timeline on mobile (`01 FRAME`, `02 BUILD`, `03 EVALUATE`, `04 SHIP`), with concrete cross-links to how the four repositories were engineered.
6. **Experience & Education** (`#education` / conditional `#experience`) — Empty `Experience` section and nav item completely hidden. `Education & Milestones` displays the in-progress VTU B.E. AI/ML degree (`2023–2027`, `Navkis College of Engineering`, `7.8 / 10` CGPA) paired with a unified chronological milestones list **derived directly from `education` + `credentials` data** (single source of truth).
7. **Skills** (`#skills`) — Editorial typographic index across all 7 categories (6 technical/professional + Spoken Languages) with clean grid columns and fine hairline rules; zero bars, percentages, or star ratings.
8. **About** (`#about`) — Concise editorial biography in a 60–70ch reading column paired with a compact key-facts metadata rail (Degree status, Location, Timezone, Focus areas).
9. **Contact** (`#contact`) — Headline (`Have a meaningful problem to solve? Let’s talk.`), prominent primary `mailto:` + one-click Copy Email button with `aria-live="polite"` status announcement, secondary `mailto:`, GitHub & LinkedIn links, conditional Resume button.
10. **Footer** (`<footer>`) — Copyright, theme identifier caption, and back-to-top / quick links.

---

## 7. Design Direction — Editorial Studio Journal

- **Aesthetic:** Contemporary engineering research journal meets architectural monograph — warm paper canvas (`#F8F6F0`), deep ink (`#0F172A`), slate hierarchy (`#334155`), selective antique gold rules and accents (`#C5A059`), sharp hairline borders (`1px`), generous vertical rhythm, asymmetric two-column grids, and bespoke technical line-art SVG diagrams.
- **Strictly avoided:** Purple/neon AI gradients, floating blobs/particles, brain/robot clichés, stock imagery, heavy drop shadows, pill-card repetition, fake stat counters.
- **Typography (Self-hosted via `@fontsource`, WOFF2, Latin subset, `font-display: swap`):**
  - **Display:** `Fraunces` (variable) or `Instrument Serif` for editorial `clamp()` headings (`H1`, section display headers, `Welcome.`).
  - **Body & UI:** `Instrument Sans` (or `Hanken Grotesk` variable) for crisp 16–18px body prose (`60–70ch` max measure) and interface controls.
  - **Technical Metadata:** `IBM Plex Mono` for section indexes (`01 /`), dates, weight formulas, status indicators, and labels.
- **Spatial System:** 8px spacing scale (`--space-1: 0.5rem` through `--space-16`), `max-width: 1200px` layout container, `clamp()` fluid type scale.

---

## 8. Theme Implementation & Contrast Verification

- **Module:** `src/theme/themes.ts` exporting all 6 themes (`sovereign-trust` default, `heritage-estate`, `pure-quiet-luxury`, `imperial-reserve`, `monolith-executive`, `royal-sapphire`) and single active-theme key (`activeTheme: 'sovereign-trust'`) wired into `src/data/portfolio.ts` and applied via CSS custom properties on `:root` (`--color-anchor`, `--color-secondary`, `--color-accent`, `--color-canvas`, plus derived contrast-safe surface, border, muted-text, and accent-ink tokens).
- **Accent contrast discipline:** Accent gold/sand (`#C5A059`, `#C69B3C`, `#B5AC9E`, `#D4AF37`, `#BFC1C2`, `#E6D2B5`) is **never** used for small body copy on light canvas. It is restricted to rules, borders, indicators, display text `>= 24px` (where contrast allows, or darkened/ink-paired where needed), and badge/button fills paired with high-contrast anchor text.
- **Automated validation (`npm run check:contrast`):** Script in `scripts/check-theme-contrast.mjs` calculates WCAG 2.2 relative luminance and contrast ratio for **every** semantic foreground/background pair across all 6 themes (body text `>= 4.5:1`, large text `>= 3.0:1`, UI controls/borders/icons `>= 3.0:1`) and exits non-zero on any failure. Adjusted semantic surface/ink tokens will be documented in `README.md`.

---

## 9. Component Architecture

```text
src/
  components/
    Welcome.tsx              # Full-viewport reversible scroll intro
    Header.tsx               # Hide/reveal sticky header + accessible mobile drawer
    Hero.tsx                 # Editorial hero + PipelineIllustration
    PipelineIllustration.tsx # Original SVG: Raw Data -> Intelligence -> Useful Outcome
    Work.tsx                 # Selected work section orchestrator
    FeaturedCaseStudy.tsx    # SkillZen AI editorial spread + expandable 5-step breakdown
    SkillZenArchitecture.tsx # Original explanatory SVG diagram (with weights & caveats)
    ProjectCarousel.tsx      # Native CSS scroll-snap carousel for Projects 02–04
    ProjectCard.tsx          # Non-nested clickable project card + external status/diagram
    ProjectDiagram.tsx       # Distinct minimal SVG motifs per architecture type
    CaseStudyDrawer.tsx      # Accessible inline expandable 5-section case study panel
    Credentials.tsx          # Filterable Certifications & Achievements + conditional Lightbox
    Approach.tsx             # 4-stage horizontal/timeline workflow
    Experience.tsx           # Conditional experience timeline (hidden when empty)
    Education.tsx            # VTU B.E. card + unified Education/Credentials milestones
    Skills.tsx               # Typographic multi-column skills & spoken languages index
    About.tsx                # Personal introduction & quick factual index
    Contact.tsx              # Email links, Copy Email with aria-live, social links
    Footer.tsx               # Editorial colophon & quick links
    Icons.tsx                # Minimal custom/stroke SVG UI icons
  data/
    types.ts                 # Strict TypeScript interfaces (including Metric evidence)
    portfolio.ts             # Single editable source of truth
  hooks/
    useScrollDirection.ts    # Hysteresis + focus-safe hide/reveal navigation hook
    useReducedMotion.ts      # prefers-reduced-motion media listener
    useIntersectionReveal.ts # Staggered IntersectionObserver reveal (<=6 items)
  lib/
    content.ts               # Visibility rules, URL validation, milestone unification
  theme/
    themes.ts                # 6 themes + activeTheme configuration + token helper
  styles/
    tokens.css               # Fluid type, 8px spacing grid, motion tokens, theme vars
    global.css               # Reset, skip link, landmarks, typography, print/reduced-motion
    components.css           # Section & component styles
public/
  favicon.svg                # Original monogram SVG
  og-image.png               # Generated 1200x630 editorial social card
scripts/
  check-theme-contrast.mjs   # WCAG 2.2 contrast audit across all 6 themes
  validate-portfolio.mjs     # Data integrity check (REPLACE_ME, dup IDs, URLs, evidence)
```

---

## 10. Data Model (`src/data/types.ts` & `src/data/portfolio.ts`)

- Single centralized `portfolio` object controlling: `site` (title, description, `activeTheme`, `canonicalUrl` unset until deployed, `socialImage`), `person` (name, role, location, timezone, availability, emails, GitHub, LinkedIn, `resume: null`), `hero`, `sections` toggles, `projects` (typed `Project[]` with `id`, `order`, `featured`, `status`, `problem`, `approach`, `engineering`, `implementation`, `outcome[]`, `decisions[]`, `metrics: ProjectMetric[]` requiring `evidence`, `stack[]`, `repoUrl`, optional `demoUrl`, optional `screenshot`, `architectureType`), `credentials: Credential[]` (strict categories, optional `certificateImage` & `verificationUrl`), `education`, `experience: ExperienceEntry[]` (empty `[]`), `approach`, `skills`, `about`, `contact`.
- Timeline milestones in Education read directly from `education` and `credentials` rather than duplicating dates/titles.
- Validation script (`npm run validate:content`) enforces no `REPLACE_ME` / `ADD_` markers, unique IDs, valid HTTPS/mailto URLs, mandatory `evidence` on every `ProjectMetric`, and reports missing optional assets.

---

## 11. Animation Strategy

- **Welcome layer:** CSS Scroll-Driven Animation (`animation-timeline: scroll()`) where supported (`@supports (animation-timeline: scroll())`) animating only `transform` and `opacity` cleanly back and forth as the user scrolls past the first viewport; lightweight passive `requestAnimationFrame` scroll fallback where unsupported. Once reliably off-screen (`scrollY >= threshold`), set `inert` and `aria-hidden="true"` so invisible focusables cannot trap Tab; restore immediately on scroll back up. Disabled cleanly to a static opening block under `prefers-reduced-motion: reduce` and without JS.
- **Section reveals:** `IntersectionObserver` triggers CSS class transition (`opacity: 0 -> 1`, `translateY(16px -> 0)`, `560ms`, single cubic-bezier token, `70ms` stagger capped at 6 siblings). Elements default visible if JS fails or `prefers-reduced-motion: reduce` matches.
- **Hero SVG:** Single `stroke-dashoffset` line draw on initial view; static complete diagram when reduced motion is active.
- **Zero scroll-jacking, zero autoplaying carousels, zero continuous floating animations.**

---

## 12. Accessibility Strategy (WCAG 2.2 AA)

- Skip-to-content link targeting `<main id="main">`, semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), exactly one `<h1>` (Hero headline), logical `h2`/`h3`/`h4` hierarchy.
- Keyboard-first Header: focus-within keeps header revealed; mobile drawer manages `aria-expanded`, closes on `Escape`, and returns focus to trigger button.
- Carousel: `role="region"`, `aria-roledescription="carousel"`, `aria-label="Additional engineering projects"`, Prev/Next buttons + dot indicators + arrow-key navigation + `"1 of 3"` `aria-live="polite"` region outside clickable cards; no nested `<a>` tags.
- Expandable 5-part case studies (`aria-expanded`, `aria-controls`), filter chips (`aria-pressed`), conditional certificate Lightbox (`role="dialog"`, `aria-modal="true"`, Escape to close, focus restoration).
- Contact Copy Email button with `navigator.clipboard.writeText` + meaningful error fallback + `aria-live="polite"` status message.

---

## 13. SEO Strategy

- Custom Vite plugin injecting `<title>`, `<meta name="description">`, `lang="en"`, Open Graph (`og:type`, `og:title`, `og:description`, conditional `og:url` & `og:image`), Twitter Card tags, `favicon.svg`, and clean `Person` JSON-LD (no phone number, no invented employer, in-progress degree accurately modeled via `alumniOf` / `knowsAbout` or educational affiliation without claiming completion).
- Generate original `1200×630` `public/og-image.png` using Node/Canvas or SVG-to-PNG build step matching Sovereign Trust palette.
- `canonicalUrl` remains `null` / omitted until live GitHub Pages URL returns HTTP 200.

---

## 14. Performance Strategy

- Minimal runtime dependencies (`react`, `react-dom`, `@fontsource/*` self-hosted latin WOFF2 fonts — zero external font CDNs, zero Tailwind/MUI/GSAP/Framer bloat).
- Lightweight inline SVGs instead of raster heroes; lazy-load any optional raster assets with explicit `width`/`height`.
- Target thresholds (to be actually measured after build, never fabricated): Mobile Lighthouse Performance >= 95, Accessibility = 100, Best Practices >= 95, SEO = 100, CLS = 0, JS gzip < 120 KB.

---

## 15. Testing & QA Plan

- **Static & automated checks:** `tsc --noEmit`, ESLint (`eslint` + `@typescript-eslint` + `eslint-plugin-jsx-a11y`), `npm run check:contrast`, `npm run validate:content`, `npm run build`.
- **Six structured QA reviews (`§28`):** Visual art direction, Functional UX, WCAG 2.2 AA accessibility (keyboard-only & reduced motion), Technical quality, Responsive inspection across `320px`, `360px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1600px+`, and Final art direction review.
- **Browser walkthrough (`§29`):** Serve production `dist/` locally via `vite preview`, verify using the browser subagent at `375px`, `768px`, and `1440px` (testing welcome scroll reversibility, carousel swipe/arrows/buttons, credential filters, copy email, mobile menu, reduced-motion, zero console errors, and external repo links), and document actual screenshots in `docs/walkthrough.md`.

---

## 16. GitHub Pages Deployment Plan

- **Base path support:** Configure `vite.config.ts` with `base: process.env.VITE_BASE_PATH ?? './'` so both root (`username.github.io/`) and subpath (`username.github.io/portfolio/`) builds work seamlessly; reference all `public/` assets via `import.meta.env.BASE_URL`.
- **GitHub Actions (`.github/workflows/deploy.yml`):** Push to `main` + `workflow_dispatch`; Node 22 + npm cache; `npm ci`; run validation, typecheck, lint, contrast check, and `VITE_BASE_PATH=/portfolio/ npm run build`; `actions/configure-pages@v5`, `upload-pages-artifact@v3`, `deploy-pages@v4` with least-privilege permissions.
- **Repository & Remote Reconciliation (Requires Explicit Approval Before Execution):**
  - Current `origin` (`M-Faisal-Portfolio.git`) returns 404; intended remote is `https://github.com/Mr-Faisal-0/portfolio.git` (which has initial commit `88c81c1`).
  - Before any `git remote` update or `git push`, present exact `git status`, modified files, secret scan, and target branch/remote plan and obtain explicit user approval.
  - After push, guide/verify `Settings → Pages → Source → GitHub Actions` (via `gh api` / UI), inspect workflow run completion, verify HTTP 200 on the published `github.io` URL, and test live loaded assets.

---

## 17. Outstanding Questions for Owner

1. **SkillZen AI repository privacy:** `https://github.com/Mr-Faisal-0/skillzen-ai` is currently **private**. Will you make it public before deployment, or should the portfolio handle that link differently?
2. **SkillZen AI weights & scope discrepancy:** Code uses `40% Technical Skills, 30% CGPA, 20% Programming Languages, 10% Non-Technical Skills` (with `50/50` TF-IDF cosine hybrid in `AdvancedAI`), **5 seeded companies**, and **3 static learning paths** (`Python`, `ML`, `React`) rather than `50/30/20`, `15 companies`, and `6-month / 5-domain` roadmaps. Should we publish strictly what the current repository implements, or do you have another local branch/version to push first?
3. **Resume PDF:** Do you want to supply `public/resume.pdf` now, or keep all Resume buttons hidden for now?
4. **Population Prediction project:** Should this be omitted entirely (since no repo or resume was supplied), or do you have a repository/evidence for it?
5. **Aegisquant GitHub Pages URL:** Since `https://mr-faisal-0.github.io/Aegisquant/` currently shows `"Backend Telemetry Unavailable"` without a live FastAPI URL, do you agree to omit `demoUrl` on Aegisquant unless a backend is hosted?
6. **Location label:** Should the location display `Bangalore, India` (per prompt) or `Hassan & Bangalore` (from previous commit)?
7. **Git remote switch:** Confirm that in Stage B (when ready to push) we may update local `origin` from the non-existent `M-Faisal-Portfolio.git` to `https://github.com/Mr-Faisal-0/portfolio.git`.

---

## 18. Risks & Blockers

- **External dead link risk (High):** If `skillzen-ai` stays private, the featured project's primary CTA leads external visitors to a 404 page.
- **History merge divergence (Medium):** Local `main` (`4041cf2`) and remote `portfolio/main` (`88c81c1`) have unrelated commit roots and will need a clean merge/reconcile strategy when pushing (never force-pushing without approval).
- **Empty optional media (Low — Mitigated):** Missing resume PDF, certificate images, and app screenshots are mitigated gracefully by hiding resume links, omitting broken lightboxes, and rendering original conceptual SVG architecture diagrams labeled accurately.

---

## 19. Grouped Task Checklist (Stage A -> Stage B)

### Research
- [x] Inspect current workspace, git status, remotes, and workflow config.
- [x] Search workspace and git history for resume PDF.
- [x] Inspect all four target GitHub repositories (`skillzen-ai`, `ObsidianSentinel-`, `SovereignMesh`, `Aegisquant`).
- [x] Create factual Content Ledger (`docs/content-ledger.md`).
- [x] Create Implementation Plan (`docs/implementation-plan.md`).
- [ ] Receive explicit owner approval before beginning Stage B.

### Design
- [ ] Establish Editorial Studio Journal visual system (`tokens.css`, 8px grid, `clamp()` scale).
- [ ] Self-host `@fontsource` display, body, and mono WOFF2 fonts.
- [ ] Design original SVG illustrations (`PipelineIllustration`, `SkillZenArchitecture`, project architectural diagrams).
- [ ] Generate original 1200×630 `public/og-image.png` and verify `public/favicon.svg`.

### Architecture
- [ ] Scaffold Vite + React 19 + TypeScript + ESLint (`jsx-a11y`) + validation tooling.
- [ ] Implement `src/theme/themes.ts` with all 6 themes and single `activeTheme` switch.
- [ ] Implement `src/data/types.ts`, `src/data/portfolio.ts`, and `src/lib/content.ts`.
- [ ] Implement `useScrollDirection`, `useReducedMotion`, and `useIntersectionReveal` hooks.

### Implementation
- [ ] Build `Welcome`, `Header` (desktop + accessible mobile drawer + hide/reveal), and `Hero`.
- [ ] Build `Work`, `FeaturedCaseStudy`, `ProjectCarousel`, `ProjectCard`, and `CaseStudyDrawer`.
- [ ] Build `Credentials` (with category filter chips and conditional lightbox), `Approach`, `Education`, conditional `Experience`, `Skills`, `About`, `Contact` (with copy-email live status), and `Footer`.

### Content
- [ ] Populate `src/data/portfolio.ts` exclusively with verified, ledger-approved content.
- [ ] Verify phone number absence, in-progress degree phrasing, and accurate repo limitations.

### Accessibility
- [ ] Implement WCAG 2.2 AA landmarks, skip link, focus rings, Escape handlers, and `inert`/`aria-hidden` welcome bounds.
- [ ] Build `scripts/check-theme-contrast.mjs` (`npm run check:contrast`) and resolve any failing pairs across all 6 themes.

### QA
- [ ] Build and run `scripts/validate-portfolio.mjs` (`npm run validate:content`).
- [ ] Run `tsc --noEmit`, ESLint, contrast check, and production `npm run build`.
- [ ] Execute Reviews 1–6 and browser walkthrough across viewports (`320px`–`1600px+`), reduced motion, and keyboard navigation; record `docs/walkthrough.md`.

### Documentation
- [ ] Write comprehensive `README.md` (setup, editing `portfolio.ts`, themes, contrast results, resume, GitHub Pages subpath vs root, deployment verification).

### Deployment
- [ ] Update `.github/workflows/deploy.yml` with npm caching, `VITE_BASE_PATH`, and pre-build checks.
- [ ] Audit `git status`, diffs, secrets, and remote/branch plan; request explicit approval before `git push`.
- [ ] Enable GitHub Pages via GitHub Actions and verify live HTTP 200 and asset loading.
