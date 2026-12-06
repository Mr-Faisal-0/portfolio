# Mohammed Faisal Pasha — AI & Machine Learning Portfolio

A static, single-page personal engineering portfolio built with **Vite**, **React**, **TypeScript**, semantic HTML, modern CSS custom properties, and original inline SVG architecture diagrams. No backend, CMS, database, or runtime tracking is required.

---

## 1. Portfolio Overview & Design Direction

- **Title:** `APPLIED INTELLIGENCE, MADE USEFUL.`
- **Owner:** Mohammed Faisal Pasha — Artificial Intelligence & Machine Learning Engineer (entry-level candidate pursuing B.E. AI & ML, 2023–2027).
- **Design Direction (*Editorial Studio Journal*):** Archival paper warmth (`#F8F6F0`), deep slate ink (`#0F172A`), disciplined hierarchy (`#334155`), and selective antique gold structural accents (`#C5A059`). Typography pairs self-hosted Latin WOFF2 variable fonts (`Fraunces` for editorial serif headings, `Instrument Sans` for body/UI, `IBM Plex Mono` for technical metadata) on an 8px spacing grid (`60–70ch` prose measure).
- **Truth-First Architecture:** Every project description, weight, metric, and implementation boundary is backed by verified repository evidence (`docs/content-ledger.md`). Empty professional experience, missing resume PDFs, unverified demos, and missing certificate images remain hidden automatically until genuine assets exist.

---

## 2. Technology Stack & Required Software

- **Framework & Build:** React 19, TypeScript 5.9, Vite 7
- **Fonts:** `@fontsource-variable/fraunces`, `@fontsource-variable/instrument-sans`, `@fontsource/ibm-plex-mono` (self-hosted Latin WOFF2, `font-display: swap`)
- **Quality & Validation:** ESLint 9 (`typescript-eslint`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react-hooks`), `esbuild`-backed Node validation scripts
- **Required Software:**
  - **Node.js `>= 20.19`** (Node 22 LTS recommended; `.github/workflows/deploy.yml` uses Node 22)
  - **npm `>= 10`**
  - **Git**

---

## 3. Installation, Local Development & Quality Commands

```bash
# 1. Install local project dependencies
npm install

# 2. Start local development server (http://localhost:5173)
npm run dev

# 3. TypeScript static checking
npm run typecheck

# 4. ESLint + JSX accessibility checks
npm run lint

# 5. WCAG 2.2 AA theme contrast audit across all 6 palettes
npm run check:contrast

# 6. Single-source content validation (IDs, URLs, placeholders, evidence, assets)
npm run validate:content

# 7. Run all static checks together
npm run check

# 8. Build production bundle into dist/
npm run build

# 9. Preview the production build locally
npm run preview
```

---

## 4. Theme Contrast Verification & Adjustments

Every theme defines four core tokens (`anchor`, `secondary`, `accent`, `canvas`) in `src/theme/themes.ts`. Running `npm run check:contrast` audits **16 semantic foreground/background pairs across all 6 themes** against WCAG 2.2 AA (`>= 4.5:1` for body copy/small badges, `>= 3.0:1` for large display `>= 24px` and interactive UI control boundaries).

### Audited Results & Accessibility Adjustments

Raw gold/sand accents (`#C5A059` `2.27:1`, `#C69B3C` `2.17:1`, `#B5AC9E` `1.70:1`, `#D4AF37` `1.97:1`, `#BFC1C2` `1.64:1`, `#E6D2B5` `1.40:1` on their respective light canvases) and `Pure Quiet Luxury` raw secondary (`#8B7D6B` on `#E8DFD2`, `3.04:1`) **fail WCAG AA body contrast when placed directly as small text on canvas**. To preserve each palette's visual character without shipping inaccessible text:

1. **Accent usage discipline:** Raw `--color-accent` is restricted strictly to decorative rules, subtle accents, and badge/button fills paired with `--text-on-accent` (the high-contrast dark anchor ink: `4.85:1` to `10.96:1` across all 6 themes).
2. **Semantic ink & control derivation (`ensureContrast` in `src/theme/themes.ts`):**
   - `--text-secondary` mixes toward `anchor` where raw secondary falls below `4.7:1` (`Pure Quiet Luxury` adjusts `#8B7D6B` → `#645B50`, `5.05:1` on canvas / `4.71:1` on tinted surface).
   - `--accent-ink` derives an accessible dark-shifted accent ink (`>= 4.95:1` on all light surfaces across all 6 themes) for small mono tags and links.
   - `--accent-display` (`>= 3.35:1`) and `--border-strong` (`>= 3.45:1`) guarantee WCAG AA compliance for large headings and interactive borders/controls.
   - Re-run `npm run check:contrast` after any palette edit to verify zero violations.

---

## 5. Project Directory Structure

```text
.
├── .github/workflows/deploy.yml   # Official GitHub Pages Actions workflow
├── docs/
│   ├── content-ledger.md          # Factual source-to-site audit
│   ├── implementation-plan.md     # Approved architecture & design plan
│   └── walkthrough.md             # Multi-viewport browser QA & screenshots
├── public/
│   ├── favicon.svg                # Monogram site icon
│   └── og-image.png               # 1200x630 social preview image
├── scripts/
│   ├── check-theme-contrast.mjs   # WCAG 2.2 AA checker for all 6 themes
│   └── validate-portfolio.mjs     # Content integrity & evidence validator
├── src/
│   ├── components/                # Section & UI components (Welcome -> Footer)
│   ├── data/
│   │   ├── portfolio.ts           # SINGLE SOURCE OF TRUTH for all content
│   │   └── types.ts               # TypeScript data contracts
│   ├── hooks/                     # Scroll direction, reduced motion, IO reveal
│   ├── lib/content.ts             # Visibility rules, URL helpers, milestones
│   ├── styles/                    # fonts.css, tokens.css, global.css, components.css
│   ├── theme/themes.ts            # 6 palettes + activeTheme configuration
│   ├── App.tsx                    # Single-page landmark composition
│   └── main.tsx                   # Font imports, theme hydration, React root
├── index.html
├── eslint.config.js
├── tsconfig.json
└── vite.config.ts                 # VITE_BASE_PATH + metadata/JSON-LD injection
```

---

## 6. Editing Portfolio Content (`src/data/portfolio.ts`)

All personal details, projects, credentials, education, skills, approach steps, and contact links live in **`src/data/portfolio.ts`**. After making changes, run `npm run check` to validate structure and contrast.

### Add a project
Add a new object inside `portfolio.projects`:
```ts
{
  id: 'my-ml-system',                // unique URL-safe ID
  title: 'Project Title',
  tagline: 'Concise subtitle',
  role: 'Sole Developer',
  status: 'Implemented',
  featured: false,
  order: 5,
  architectureType: 'risk-terminal', // 'recommendation' | 'translation-studio' | 'security-pipeline' | 'control-plane' | 'risk-terminal'
  summary: 'Two-sentence evidence-backed summary.',
  problem: 'Context and problem statement.',
  approach: 'How the problem was decomposed.',
  engineering: ['Key model/algorithm detail.'],
  implementation: ['What was built end to end.'],
  decisions: ['Architectural trade-off.'],
  outcome: ['Verified output or test coverage.'],
  metrics: [
    { label: 'Dataset', value: '1,400 Rows', evidence: 'ml_engine.py:463' },
  ],
  stack: ['Python', 'FastAPI'],
  repoUrl: 'https://github.com/Mr-Faisal-0/my-ml-system',
  demoUrl: null,                     // Set to verified https:// URL only when live
  downloadUrl: null,                 // Optional archive path inside public/ (e.g. 'downloads/archive.zip')
  screenshot: null,                  // Optional filename inside public/
}
```

### Remove or hide a project
- Delete its object from `portfolio.projects`, **or** add `hidden: true` to hide it without losing the entry.

### Reorder projects
- Change the numeric `order` property (`1`, `2`, `3`, …) on each project object.

### Select the featured project
- Set `portfolio.featuredProjectId` to the target project’s `id` (and optionally `featured: true` on that object). All other visible projects render in the horizontal carousel below it.

### Add a live demo
- Set `demoUrl: 'https://your-verified-demo.example.com'` on that project. Leave `null` if no independently working live demo exists.

### Add experience
Add entries to `portfolio.experience`. While `experience` is empty (`[]`), both the Experience section and its header link remain automatically hidden:
```ts
{
  id: 'company-role-2026',
  organization: 'Company Name',
  title: 'AI/ML Engineering Intern',
  start: 'Jun 2026',
  end: null,                         // null renders "Present"
  location: 'Bangalore, India',
  highlights: ['Factual, verifiable engineering contribution.'],
}
```

### Add education milestones
- Update `portfolio.education` for degree details (`degree`, `institution`, `university`, `dates`, `status`, `cgpa`).
- The **Education & Milestones Ledger** automatically merges `portfolio.education` and `portfolio.credentials` into chronological order—no duplicate milestone list is needed.

### Add a certification or achievement
Add an entry to `portfolio.credentials` using one of the three strict categories:
- `'Course completions'` (for verified courses/certifications)
- `'Competitions & hackathons'` (for hackathon placements)
- `'Other recognitions'` (for program participation/honors)

Leave `certificateImage: null` and `verificationUrl: null` unless you have genuine files/URLs.

### Add certificate images
1. Place the image file in `public/certificates/example.webp` (or `.png` / `.jpg`).
2. Set `certificateImage: 'certificates/example.webp'` on the corresponding credential in `src/data/portfolio.ts`.
3. The card thumbnail and accessible keyboard/Escape lightbox activate automatically.

### Configure the resume
- **Local PDF:** Place your verified PDF at `public/resume.pdf` and set `person.resume: 'resume.pdf'` in `src/data/portfolio.ts`.
- **External URL:** Set `person.resume: 'https://...'`.
- **Hide everywhere:** Keep `person.resume: null`.

### Configure email and social links
- Edit `person.email`, `person.altEmail`, `person.github`, and `person.linkedin` inside `src/data/portfolio.ts`. Never store phone numbers in `portfolio.ts` or metadata.

---

## 7. Themes

### Switch the active theme
Update `activeTheme` in `src/theme/themes.ts` (or `portfolio.site.activeTheme` in `src/data/portfolio.ts`) to any of the six keys:
- `'sovereign-trust'` *(default)*
- `'heritage-estate'`
- `'pure-quiet-luxury'`
- `'imperial-reserve'`
- `'monolith-executive'`
- `'royal-sapphire'`

### Add or edit a theme
Add a `buildTheme(id, name, description, { anchor, secondary, accent, canvas })` entry inside `themes` in `src/theme/themes.ts`, add its key to `ThemeName`, and run `npm run check:contrast` to verify all 16 semantic pairs pass WCAG 2.2 AA.

---

## 8. GitHub Pages Deployment

### Base path (`VITE_BASE_PATH`) — Root vs. Subpath
`vite.config.ts` reads `process.env.VITE_BASE_PATH || './'`, and all `public/` asset URLs resolve via `import.meta.env.BASE_URL`:
- **Repository subpath** (`https://mr-faisal-0.github.io/portfolio/`): build with `VITE_BASE_PATH=/portfolio/ npm run build` (automated in CI).
- **User-site root** (`https://mr-faisal-0.github.io/`): build with `VITE_BASE_PATH=/ npm run build`.
- **Portable relative build:** `npm run build` defaults to `./`, working across preview and static mounts.

### GitHub Repository Configuration
1. Open the GitHub repository (`https://github.com/Mr-Faisal-0/portfolio`).
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.

### Automated Workflow (`.github/workflows/deploy.yml`)
- Triggers on pushes to `main` and manual `workflow_dispatch`.
- Permissions: `contents: read`, `pages: write`, `id-token: write`.
- Uses Node 22 with npm caching (`npm ci`), runs `npm run check` (`typecheck`, `lint`, `check:contrast`, `validate:content`), builds with dynamic `VITE_BASE_PATH`, uploads `dist/`, and deploys via `actions/deploy-pages@v4`.

### Post-Deployment Verification
After GitHub Actions finishes:
1. Confirm the `deploy` job shows the live `https://mr-faisal-0.github.io/portfolio/` URL.
2. Verify HTTP `200`, inspect the rendered page and assets (`/portfolio/assets/*`, `/portfolio/favicon.svg`, `/portfolio/og-image.png`), and test navigation and console cleanliness.
3. Once live and verified, set `site.canonicalUrl: 'https://mr-faisal-0.github.io/portfolio/'` in `src/data/portfolio.ts` so `<link rel="canonical">` and Open Graph `og:url` / `og:image` point to the live domain.
