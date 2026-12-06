import { activeTheme } from '../theme/themes';
import type { PortfolioData } from './types';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH — EDIT YOUR PORTFOLIO CONTENT HERE
 *
 *  - Switch the active palette via `site.activeTheme` (or `activeTheme` in
 *    `src/theme/themes.ts`).
 *  - Leave optional fields (`resume`, `demoUrl`, `screenshot`,
 *    `certificateImage`, `verificationUrl`, `canonicalUrl`) as `null` when
 *    unavailable; incomplete optional elements and empty sections hide safely.
 *  - Never put phone numbers or unverified metrics/testimonials in this file.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const portfolio: PortfolioData = {
  site: {
    portfolioTitle: 'APPLIED INTELLIGENCE, MADE USEFUL.',
    title: 'Mohammed Faisal Pasha — AI & Machine Learning Engineer',
    description:
      'Entry-level AI & Machine Learning portfolio of Mohammed Faisal Pasha (Bangalore, India). Applied ML engineering, full-stack systems, and verified project case studies.',
    // Verified live GitHub Pages URL (HTTP 200).
    canonicalUrl: 'https://mr-faisal-0.github.io/portfolio/',
    // Relative path to 1200x630 social card inside public/.
    socialImage: 'og-image.png',
    // Options: 'sovereign-trust' | 'heritage-estate' | 'pure-quiet-luxury'
    //        | 'imperial-reserve' | 'monolith-executive' | 'royal-sapphire'
    activeTheme,
    language: 'en',
  },

  person: {
    name: 'Mohammed Faisal Pasha',
    wordmark: 'Mohammed Faisal Pasha',
    role: 'Artificial Intelligence & Machine Learning Engineer',
    positioning:
      'Entry-level AI/ML engineering candidate. B.E. Artificial Intelligence and Machine Learning (pursuing, 2023–2027).',
    location: 'Bangalore, India',
    timezone: 'UTC+05:30',
    availability: 'Available for immediate hire',
    showAvailability: true,
    email: 'mohammedfaisalpasha0@gmail.com',
    altEmail: 'official.muhammedfaisal@gmail.com',
    github: 'https://github.com/Mr-Faisal-0',
    linkedin: 'https://www.linkedin.com/in/mohammed-faisal-pasha/',
    // Verified local PDF at public/resume.pdf.
    resume: 'resume.pdf',
  },

  welcome: {
    displayWord: 'Welcome.',
    eyebrow: 'MOHAMMED FAISAL PASHA',
    subtitle: 'ARTIFICIAL INTELLIGENCE & MACHINE LEARNING',
    phrase: 'An engineering journal of applied machine learning, data pipelines, and dependable software.',
    scrollCue: 'Scroll to explore',
  },

  hero: {
    eyebrow: 'MOHAMMED FAISAL PASHA / AI & MACHINE LEARNING',
    headline: 'I turn complex data into intelligent systems people can rely on.',
    emphasis: 'people can rely on.',
    supportingCopy:
      'Exploring the intersection of machine learning, thoughtful engineering, and useful software. Building practical systems from ideas, data, and code.',
    figureCaption:
      'Fig. 01 — Conceptual flow: raw signals → feature extraction & structured logic → reliable software outcome.',
  },

  sections: {
    welcome: true,
    work: true,
    credentials: true,
    approach: true,
    experience: true, // Automatically stays hidden while `experience` is empty.
    education: true,
    skills: true,
    about: true,
    contact: true,
  },

  text: {
    work: {
      index: '01',
      label: 'Selected Work',
      heading: 'Five engineered systems, audited against source.',
      blurb:
        'Each case study distinguishes implemented functionality from scaffolded roadmaps and cites its exact GitHub repository.',
    },
    credentials: {
      index: '02',
      label: 'Credentials',
      heading: 'Certifications & Achievements',
      blurb:
        'Verified course completions, hackathon recognition, and competitive program milestones.',
    },
    approach: {
      index: '03',
      label: 'Approach',
      heading: 'How I work through a problem.',
      blurb:
        'Four deliberate stages reflected across the repositories above—from problem framing to reproducible shipping.',
    },
    experience: {
      index: '04',
      label: 'Experience',
      heading: 'Professional Experience',
      blurb: 'Verified industry and engineering roles.',
    },
    education: {
      index: '04',
      label: 'Education & Milestones',
      heading: 'Academic foundation and chronological ledger.',
      blurb:
        'Currently pursuing an undergraduate engineering degree in Artificial Intelligence & Machine Learning.',
    },
    skills: {
      index: '05',
      label: 'Capabilities',
      heading: 'Technical & Professional Index',
      blurb:
        'Organized by discipline without arbitrary proficiency percentages or inflated rankings.',
    },
    about: {
      index: '06',
      label: 'About',
      heading: 'Engineering curiosity, grounded in practice.',
    },
    contact: {
      index: '07',
      label: 'Contact',
      heading: 'Have a meaningful problem to solve? Let’s talk.',
    },
  },

  featuredProjectId: 'linguaflow',

  projects: [
    {
      id: 'linguaflow',
      title: 'LINGUAFLOW',
      tagline: 'Local-First AI Media Translation & Multilingual Subtitle Studio',
      role: 'Sole Developer — Monorepo Architecture, On-Device ML Pipelines, Web & Android',
      status: 'Web Studio Deployed · Android Source Built',
      featured: true,
      order: 1,
      architectureType: 'translation-studio',
      summary:
        'Open-source, local-first AI media translation and subtitle studio spanning Web (React 19, Vite, Web Workers, Transformers.js) and Android (Kotlin, Jetpack Compose, ONNX Runtime, JNI C++), supporting 47 languages, 21 cataloged models, and synchronized SRT/VTT/ASS editing without cloud uploads.',
      problem:
        'Translating video, lecture, and podcast audio into synchronized multilingual subtitles typically requires uploading private media to third-party cloud APIs, introducing recurring costs, network latency, and privacy exposure.',
      approach:
        'Architected a monorepo separating six shared TypeScript domain packages—contracts, language registry, subtitle codecs, glossary protection, translation routing, and SHA-256 model catalog—from browser Web Worker inference and native Android ONNX/JNI execution.',
      engineering: [
        'Extracts 16 kHz mono Float32 PCM via native Web Audio API with FFmpeg.wasm fallback on Web (apps/web/src/services/mediaProbe.ts) and MediaExtractor/MediaCodec + JNI C++ DC-offset normalization on Android (linguaflow_jni.cpp).',
        'Slices speech into bounded 20–30s overlapping chunks with Silero VAD v5 / frame-RMS gating before running multilingual Whisper ONNX ASR (WebGPU with automatic WASM fallback on Web; ONNX Runtime + NNAPI on Android).',
        'Routes translation pairs across OPUS-MT, M2M-100, and opt-in NLLB-200 (CC-BY-NC-4.0 blocked by default) alongside IndexedDB/Room Translation Memory caching and placeholder-masked glossary protection.',
        'Verifies Hugging Face model artifacts against cataloged SHA-256 digests and enforces Strict Offline Mode (allowRemoteModels = false / local_files_only = true) in Web Workers and native device storage.',
      ],
      implementation: [
        '12-route React 19 + Tailwind CSS + Zustand studio deployed to GitHub Pages covering Translation Studio, Live Translate, Subtitle Editor, Model Library, Language Explorer, Glossary & TM, Privacy Center, and Diagnostics.',
        'Shared pure packages covering 47 languages (including RTL Arabic, Urdu, Hebrew, and Persian), Unicode SRT/WebVTT/ASS round-trip parsers and serializers, CPS/line-length diagnostics, and 21 cataloged VAD/ASR/NMT models.',
        'Vitest suites across unit, synchronization, integration, and throughput specs verified in Web CI, paired with native Kotlin/Compose + Room + WorkManager + C++ JNI Android app source.',
      ],
      decisions: [
        'Disabled non-commercial NLLB-200 (CC-BY-NC-4.0) by default behind explicit settings opt-in and separated commercial-safe routing rules in both TypeScript and Kotlin.',
        'Isolated Transformers.js inference and HTTP Range Hugging Face downloads inside dedicated ES module Web Workers so playback and subtitle editing stay responsive.',
        'Externalized model binaries to verified on-demand Hugging Face downloads rather than bundling large weights in source control or static web bundles.',
      ],
      outcome: [
        'Deployed the live client-side Web Studio to GitHub Pages with passing Web CI (registry validation, license audit, ESLint, TypeScript, Vitest unit/sync/integration/throughput tests, and Vite build).',
        'Delivered full Android native source (Kotlin, Compose, Media3 ExoPlayer, ONNX Runtime, C++ JNI) synced to the shared JSON language and model catalogs, plus a downloadable source ZIP directly from this portfolio.',
      ],
      scopeNote:
        'Verification boundary: Web CI and the live GitHub Pages Web Studio pass automated checks and run locally in the browser (downloading open weights from Hugging Face on first use unless cached for Strict Offline Mode). Android CI currently fails at the GitHub Actions Setup Android SDK step prior to Gradle compilation, and no compiled APK release is published yet.',
      metrics: [
        {
          label: 'Language Coverage',
          value: '47 Languages',
          evidence: 'packages/language-registry/src/index.ts (47 entries)',
        },
        {
          label: 'Model Catalog',
          value: '21 Models (SHA-256)',
          evidence: 'packages/model-registry/catalog.json (21 entries)',
        },
        {
          label: 'Web CI & Tests',
          value: '5 Vitest Files Passing',
          evidence: '.github/workflows/web-ci.yml & tests/*/*.test.ts',
        },
      ],
      stack: [
        'TypeScript',
        'React',
        'Vite',
        'Tailwind CSS',
        'Zustand',
        'Web Workers',
        'Transformers.js',
        'ONNX Runtime',
        'FFmpeg.wasm',
        'Kotlin',
        'C++ JNI',
        'Vitest',
      ],
      repoUrl: 'https://github.com/Mr-Faisal-0/Linguaflow',
      demoUrl: 'https://mr-faisal-0.github.io/Linguaflow/',
      downloadUrl: 'downloads/Linguaflow-main.zip',
      downloadLabel: 'Download ZIP',
      screenshot: null,
    },
    {
      id: 'skillzen-ai',
      title: 'SkillZen AI',
      tagline: 'VTU Internship Recommendation & Skill-Gap Platform',
      role: 'Sole Developer — End-to-End Architecture, ML Scoring & Full-Stack',
      status: 'Implemented · Public Repository',
      featured: false,
      order: 2,
      architectureType: 'recommendation',
      summary:
        'Full-stack Flask and scikit-learn internship matching platform tailored for VTU students, combining CGPA/SGPA eligibility gates, weighted profile scoring, TF-IDF cosine similarity, and prioritized skill-gap feedback.',
      problem:
        'VTU engineering students frequently sift through internship postings manually without clear visibility into minimum CGPA/SGPA eligibility gates, weighted skill overlap, or concrete remediation steps for missing competencies.',
      approach:
        'Built an end-to-end Flask + SQLAlchemy application that separates hard academic eligibility checks from multi-factor match scoring, pairs exact/synonym-normalized skill overlap with TF-IDF cosine similarity, and translates missing skills into prioritized gap actions.',
      engineering: [
        'Base scorer (app/ai_engine.py) checks CGPA and SGPA thresholds, normalizes CGPA on a 10-point scale, and combines Technical Skills (40%), CGPA (30%), Programming Languages (20%), and Non-Technical Skills (10%).',
        'Advanced scorer (app/ai_engine_advanced.py, active by default in /student/recommend) applies skill-synonym canonicalization (e.g. reactjs → react, ml → ai) and blends 50% TF-IDF cosine similarity (scikit-learn) with 50% traditional weighted scoring.',
        'Optional SentenceTransformer (all-MiniLM-L6-v2) semantic branch exists behind an import guard (use_bert=False by default; sentence-transformers omitted from requirements.txt for lightweight deployment).',
      ],
      implementation: [
        '4-step interactive student portal (/student) with CGPA/SGPA sliders, language selection, and skill tags backed by REST endpoints.',
        'SQLAlchemy schema covering Admin, Company, StudentProfile, StudentProfileExtended, Application, SkillTrend, LearningPath, and PlatformAnalytics models.',
        'Flask-Login authenticated admin panel (/admin) supporting company CRUD, VTU approval flags, and dynamic skill-demand aggregation.',
        'Actionable gap-analysis engine ranking CRITICAL (CGPA deficit), HIGH (core technical gaps), MEDIUM (language/secondary skills), and LOW (soft skills) recommendations alongside seeded learning paths.',
      ],
      decisions: [
        'Decoupled eligibility checks from continuous ranking so ineligible students still receive actionable gap diagnostics instead of silent filtering.',
        'Defaulted to TF-IDF over BERT embeddings to avoid large transformer memory overhead on free-tier hosting (render.yaml).',
        'Supported SQLite locally with PostgreSQL URI normalization for deployment portability.',
      ],
      outcome: [
        'Delivered a complete Flask web application spanning 8 Jinja templates, modular blueprints, JSON APIs, and admin/student workflows.',
        'Repository seeds 5 VTU-approved company profiles (Infosys, TCS, Wipro, Accenture, Amazon) and 3 structured learning paths (Python, Machine Learning, React), extensible via the admin portal.',
      ],
      scopeNote:
        'Source inspection notes: the repository implements 40/30/20/10% traditional weighting blended 50/50 with TF-IDF cosine similarity in AdvancedAI, seeds 5 companies and 3 static learning paths, and does not include an automated test suite.',
      metrics: [
        {
          label: 'AdvancedAI Hybrid Blend',
          value: '50% TF-IDF + 50% Weighted',
          evidence: 'app/ai_engine_advanced.py (use_bert=False in app/routes.py)',
        },
        {
          label: 'Base Component Weights',
          value: '40 / 30 / 20 / 10%',
          evidence: 'app/ai_engine.py (Tech / CGPA / Languages / Soft Skills)',
        },
        {
          label: 'Seeded VTU Companies',
          value: '5 Companies',
          evidence: 'seed_data.py (Infosys, TCS, Wipro, Accenture, Amazon)',
        },
      ],
      stack: [
        'Python',
        'Flask',
        'Flask-SQLAlchemy',
        'Flask-Login',
        'Scikit-learn',
        'TF-IDF',
        'Cosine Similarity',
        'NumPy',
        'SQLite',
        'JavaScript',
        'HTML5',
        'CSS3',
      ],
      repoUrl: 'https://github.com/Mr-Faisal-0/skillzen-ai',
      demoUrl: null,
      screenshot: null,
    },
    {
      id: 'obsidian-sentinel',
      title: 'Obsidian Sentinel',
      tagline: 'Local-First Cybersecurity Detection & Telemetry Command Center',
      role: 'Sole Developer — Detection Engine, API Hardening & React UI',
      status: 'Phases 1–2 Implemented · Phases 3–4 Lab Previews',
      featured: false,
      order: 3,
      architectureType: 'security-pipeline',
      summary:
        'FastAPI and React/TypeScript security operations platform featuring a declarative YAML detection engine mapped to MITRE ATT&CK, sliding-window correlation, strict API hardening, and an interactive telemetry dashboard.',
      problem:
        'Testing security detection logic and alert correlation safely requires an isolated environment where synthetic attack bursts can be evaluated deterministically without altering host systems or leaking untrusted inputs.',
      approach:
        'Engineered a FastAPI + SQLite WAL detection backend driven by Sigma-inspired YAML rules and paired it with a React + TypeScript + Recharts operations console under strict LAB_SIMULATION_ONLY safety boundaries.',
      engineering: [
        'Evaluates ingested JSON events against 4 YAML detection rules (OS-DET-001 Privilege Escalation T1548.003, OS-DET-002 Brute Force T1110, OS-DET-003 Lateral SMB T1021.002, OS-DET-004 DNS Exfiltration T1048).',
        'Applies asset criticality bonuses (+8 database/identity provider, +4 AI/edge gateway), 15-second exact-retry deduplication, and 15-minute incident correlation windows.',
        'Implements sliding-window event threshold counting (5 failed OIDC logins within 60s) and hardens APIs via pure ASGI payload caps (413), in-memory rate limiting (429), strict Pydantic extra="forbid" validation, and SQLite audit logging.',
      ],
      implementation: [
        '5 seeded virtual lab assets (lab-edge-gw, lab-auth-sso, lab-web-01, lab-ai-proxy, lab-db-vault) and synthetic scenario runner (priv_esc, brute_force, lateral_movement, exfiltration, benign_baseline).',
        'Live backend-connected pages for Command Center, Live Threat Monitor, MITRE ATT&CK Explorer, Detection Rules, and System Health & Audit.',
        'Automated Pytest test suites (test_api_security.py, test_detection_engine.py) and Vitest/RTL frontend specs.',
      ],
      decisions: [
        'Enforced LAB_SIMULATION_ONLY=true at endpoint level (HTTP 403 when disabled) so synthetic telemetry never touches host networking.',
        'Used SQLite WAL mode with explicit SQLAlchemy 2.x models for deterministic zero-dependency local setup on Apple Silicon.',
        'Explicitly badged Phases 3–4 frontend screens (SOAR Playbooks, AI Security Gateway) as Simulated Lab Previews while backend modules remain docstring stubs.',
      ],
      outcome: [
        'Implemented and test-covered Phase 1 security foundation and Phase 2 detection/correlation engine with live Recharts visualization.',
        'Published clear architectural boundary docs (ARCHITECTURE.md, SECURITY_BOUNDARIES.md) separating completed detection pipelines from upcoming SOAR/Gateway phases.',
      ],
      scopeNote:
        'Implementation boundary: Phases 1–2 (YAML detection rules, MITRE mapping, deduplication, incident correlation, API hardening, and live UI views) are fully implemented; backend SOAR playbook execution (backend/app/soar/) and AI Security Gateway (backend/app/gateway/) are placeholder stubs represented by client-side simulated previews.',
      metrics: [
        {
          label: 'YAML Rules (MITRE)',
          value: '4 Rules',
          evidence: 'backend/rules/*.yml (OS-DET-001 through OS-DET-004)',
        },
        {
          label: 'Virtual Lab Assets',
          value: '5 Nodes',
          evidence: 'backend/app/db/seed.py (DEFAULT_LAB_ASSETS)',
        },
        {
          label: 'Correlation / Dedup',
          value: '15m / 15s',
          evidence: 'backend/app/detection/engine.py:146-147',
        },
      ],
      stack: [
        'Python',
        'FastAPI',
        'SQLAlchemy',
        'SQLite WAL',
        'Pydantic v2',
        'PyYAML',
        'TypeScript',
        'React',
        'Tailwind CSS',
        'Recharts',
        'Pytest',
        'Vitest',
      ],
      repoUrl: 'https://github.com/Mr-Faisal-0/ObsidianSentinel-',
      demoUrl: null,
      screenshot: null,
    },
    {
      id: 'sovereign-mesh',
      title: 'Sovereign Mesh',
      tagline: 'Multi-Region Resilience & FinOps Control Plane (Phase 1)',
      role: 'Sole Developer — Control Plane Schema, Core API & Topology UI',
      status: 'Phase 1 Core Prototype · Phases 2–7 Scaffolded',
      featured: false,
      order: 4,
      architectureType: 'control-plane',
      summary:
        'Phase 1 prototype of a local-first multi-region control plane built with FastAPI, SQLite WAL, and React, providing a 5-table resilience schema, region registry APIs, and an interactive SVG topology and outage-simulation shell.',
      problem:
        'Demonstrating active-active failover mechanics, region weight allocation, and infrastructure cost modeling locally requires a clean control-plane contract and persistent state schema without relying on paid cloud infrastructure.',
      approach:
        'Implemented the Phase 1 Control Plane foundation—database schema, standby region seeding, strict CORS/error-sanitized REST endpoints, and a command-center React UI—while scaffolding directories for subsequent Kubernetes, Chaos, and FinOps phases.',
      engineering: [
        'FastAPI control plane (backend/control_plane/app/main.py) with lifespan DB initialization, strict localhost CORS, and sanitized HTTP 503 database error handling.',
        'SQLite WAL persistence (database.py) defining 5 relational tables: regions, failover_incidents, traffic_samples, finops_policies, and chaos_experiments.',
        'Seeds two simulated regions (us-east AWS Sim and eu-west GCP Sim) at 50/50 traffic weights in STANDBY mode via /api/v1/health and /api/v1/regions.',
      ],
      implementation: [
        '8 Pytest integration tests (backend/control_plane/tests/test_api.py) verifying schema creation, CORS origin filtering, path-leak prevention, and 503 sanitization.',
        'React + Vite + Tailwind CSS command-center UI featuring a custom SVG GlobalTopologyMap, RegionHealthCard, OutageSimulatorCard, KpiRibbon, and TrafficSplitChart.',
        'Client-side UI simulation workflow visualizing traffic failover transitions and Phase 4–7 planned module specifications.',
      ],
      decisions: [
        'Sanitized /api/v1/health responses to expose only the SQLite filename rather than absolute host filesystem paths.',
        'Kept Phase 1 simulations explicitly flagged (simulated: true) to distinguish seeded state from live workload telemetry.',
        'Staged modular router and infra directories ahead of Phase 2+ probe and Kind cluster implementations.',
      ],
      outcome: [
        'Established a tested Phase 1 FastAPI + SQLite core paired with a responsive React command-center shell.',
        'Documented real vs. simulated boundaries transparently in README.md.',
      ],
      scopeNote:
        'Implementation boundary: Phase 1 Control Plane core (/api/v1/health, /api/v1/regions, 5-table SQLite schema, 8 Pytest tests, and React/SVG UI shell) is implemented; failover/finops/chaos backend services, region_node, Kubernetes, Terraform, and CI files are currently 0-byte scaffolds for Phases 2–7.',
      metrics: [
        {
          label: 'SQLite Tables',
          value: '5 Tables',
          evidence: 'backend/control_plane/app/database.py:210-285',
        },
        {
          label: 'Seeded Regions',
          value: '2 (50/50 Standby)',
          evidence: 'backend/control_plane/app/database.py:299-322',
        },
        {
          label: 'Verified Tests',
          value: '8 Pytest Specs',
          evidence: 'backend/control_plane/tests/test_api.py',
        },
      ],
      stack: [
        'Python',
        'FastAPI',
        'SQLite WAL',
        'Pydantic v2',
        'React',
        'Vite',
        'Tailwind CSS',
        'SVG',
        'Pytest',
      ],
      repoUrl: 'https://github.com/Mr-Faisal-0/SovereignMesh',
      demoUrl: null,
      screenshot: null,
    },
    {
      id: 'aegisquant',
      title: 'Aegisquant',
      tagline: 'Sovereign Wealth Risk & Fraud Intelligence Terminal',
      role: 'Sole Developer — ML Scoring, Explainability, RAG Analyst & Full-Stack',
      status: 'Full-Stack Prototype (Synthetic Data) · CI Passing',
      featured: false,
      order: 5,
      architectureType: 'risk-terminal',
      summary:
        'Full-stack institutional risk and anomaly surveillance prototype combining scikit-learn risk scoring, additive Shapley-style logit attribution, PSI/KS feature drift telemetry, and a grounded document research analyst.',
      problem:
        'Risk investigators reviewing high-value cross-border transfers need model predictions paired with transparent feature-level attributions, distribution drift indicators, and grounded policy citations rather than opaque risk scores.',
      approach:
        'Built a FastAPI + SQLite + scikit-learn backend servicing a 7-page React/Recharts terminal, training calibrated classifiers on synthetic domain features and pairing predictions with deterministic logit decomposition and sanitized policy retrieval.',
      engineering: [
        'Trains and persists via joblib three scikit-learn models (LogisticRegression, GradientBoostingClassifier, RandomForestClassifier) on 1,400 synthetically generated samples across 8 domain features (notional log-amount, corridor hops, sanctions proximity, velocity z-score, counterparty age, jurisdiction opacity, off-hours flag, UBO opacity).',
        'Computes exact additive linear logit feature contributions (compute_shap) for the production LogisticRegression model, summing within < 0.02 of predicted probability.',
        'Monitors feature distribution shifts via z-shift-derived PSI and KS metrics against the training baseline (Nominal, Watch, Drift) and exposes ROC-AUC, PR-AUC, F1, confusion matrix, and Brier calibration.',
        'Implements a grounded AI Research Analyst (backend/services/analyst.py) performing lexical token-overlap retrieval over SQLite governance documents and sanitized .txt/.md uploads, with deterministic synthesis and optional Anthropic Claude API integration.',
      ],
      implementation: [
        '7-page React + Tailwind + Recharts interface: Executive Overview, Transaction Intelligence, Fraud Investigation, Portfolio Risk, AI Research Analyst, Model Intelligence, and System Settings.',
        'SQLite repository managing seeded institutional transactions, investigation notes with HTML stripping, analyst corpus documents, and admin-token-protected model retraining.',
        'GitHub Actions workflow (.github/workflows/deploy-pages.yml) running Ruff linting, Pytest integration tests (backend/tests/test_api.py), and Vite frontend builds.',
      ],
      decisions: [
        'Selected LogisticRegression as the primary attribution model so feature contributions sum cleanly to probability deltas without heavy external Shapley computation overhead.',
        'Sanitized all user-uploaded documents and analyst notes to strip untrusted HTML/script payloads prior to persistence and retrieval.',
        'Provided deterministic grounded synthesis as default so the analyst operates without external API keys.',
      ],
      outcome: [
        'Delivered a tested FastAPI + React full-stack prototype with passing Pytest integration tests and Ruff lint checks in GitHub Actions.',
        'Demonstrated end-to-end ML scoring, feature attribution, drift tracking, and grounded document querying on synthetic financial risk scenarios.',
      ],
      scopeNote:
        'Evidence disclosure: all training data (1,400 samples via fixed RNG seed), transaction records, and fund sleeves are synthetic/seeded for prototype demonstration—not real financial performance or live fraud telemetry. No hosted backend is attached to the repository’s static GitHub Pages build.',
      metrics: [
        {
          label: 'Sklearn Classifiers',
          value: '3 Models (Joblib)',
          evidence: 'backend/services/ml_engine.py:498-531',
        },
        {
          label: 'Risk Feature Space',
          value: '8 Domain Signals',
          evidence: 'backend/services/ml_engine.py:381-390',
        },
        {
          label: 'Synthetic Dataset',
          value: '1,400 Samples',
          evidence: 'backend/services/ml_engine.py:463',
        },
      ],
      stack: [
        'Python',
        'FastAPI',
        'Scikit-learn',
        'Joblib',
        'NumPy',
        'Pandas',
        'SQLite',
        'React',
        'Recharts',
        'Tailwind CSS',
        'Pytest',
        'Ruff',
      ],
      repoUrl: 'https://github.com/Mr-Faisal-0/Aegisquant',
      // GitHub Pages static build currently has VITE_API_BASE_URL unset and shows
      // "Backend Telemetry Unavailable" without a hosted API server.
      demoUrl: null,
      screenshot: null,
    },
  ],

  credentials: [
    {
      id: 'aws-generative-ai-2026',
      name: 'Introduction to Generative AI - Art of the Possible',
      issuer: 'AWS Training & Certification',
      category: 'Course completions',
      completionDate: 'Nov 2026',
      certificateImage: 'certificates/aws-generative-ai.jpg',
      verificationUrl: null,
      description:
        'Completion certificate from AWS Training & Certification covering foundational generative AI concepts and practical application domains (completed November 21, 2026).',
      supportingEvidence:
        'Owner-supplied AWS Training & Certification Completion Certificate PDF (Nov 21, 2026).',
    },
    {
      id: 'deloitte-cyber-simulation-2026',
      name: 'Cyber Job Simulation',
      issuer: 'Deloitte (via Forage)',
      category: 'Course completions',
      completionDate: 'Nov 2026',
      certificateImage: 'certificates/deloitte-cyber-simulation.jpg',
      verificationUrl: null,
      description:
        'Completed practical cybersecurity simulation tasks via Forage (November 21, 2026; User Verification Code: 6b015ebcc3d488abab687fb5).',
      supportingEvidence:
        'Owner-supplied Deloitte/Forage Certificate of Completion PDF (Enrolment Code 6b015f300bb98e6104bb6fa2).',
    },
    {
      id: 'claude-code-in-action-2026',
      name: 'Claude Code in action',
      issuer: 'Claude Academy',
      category: 'Course completions',
      completionDate: 'Nov 2026',
      certificateImage: 'certificates/claude-code-in-action.jpg',
      verificationUrl: 'https://academy.claude.com/verify/17f2885aa1af8a945e9deeeb4b1c947a',
      description:
        'Course completion badge from Claude Academy covering practical software engineering workflows with Claude Code (issued November 16, 2026).',
      supportingEvidence:
        'Owner-supplied Claude Academy Course Completion Badge PDF and verified academy.claude.com URL.',
    },
    {
      id: 'iitb-latex-2026',
      name: 'LaTeX Training',
      issuer: 'EduPyramids, SINE, IIT Bombay (Spoken Tutorial)',
      category: 'Course completions',
      completionDate: 'Nov 2026',
      certificateImage: 'certificates/iitb-latex.jpg',
      verificationUrl: null,
      description:
        'Passed the remote IIT Bombay Spoken Tutorial / EduPyramids online assessment for LaTeX Training at Navkis College of Engineering (2 credits, score: 81.67%, Certificate ID: 4411669L7X).',
      supportingEvidence:
        'Owner-supplied Spoken Tutorial / EduPyramids Certificate PDF (Nov 25, 2026; ID 4411669L7X).',
    },
    {
      id: 'iitb-git-2026',
      name: 'Git Training',
      issuer: 'EduPyramids, SINE, IIT Bombay (Spoken Tutorial)',
      category: 'Course completions',
      completionDate: 'Nov 2026',
      certificateImage: 'certificates/iitb-git.jpg',
      verificationUrl: null,
      description:
        'Passed the remote IIT Bombay Spoken Tutorial / EduPyramids online assessment for Git Training at Navkis College of Engineering (1 credit, score: 76.67%, Certificate ID: 4411669NLY).',
      supportingEvidence:
        'Owner-supplied Spoken Tutorial / EduPyramids Certificate PDF (Nov 25, 2026; ID 4411669NLY).',
    },
    {
      id: 'team-vortex-ideation-2026',
      name: '3rd Round Participant — Ideation Program',
      issuer: 'Team Vortex',
      category: 'Other recognitions',
      completionDate: 'Apr 2026',
      certificateImage: 'certificates/team-vortex-ideation.jpg',
      verificationUrl: null,
      description:
        'Advanced to the 3rd round and participated in the Team Vortex Ideathon hosted at Navkis College of Engineering on April 25, 2026.',
      supportingEvidence:
        'Owner-supplied Team Vortex Certificate of Participation (Apr 25, 2026) and resume record (3rd Round Participant).',
    },
    {
      id: 'ibm-skillsbuild-ai-2025',
      name: 'Getting Started with Artificial Intelligence',
      issuer: 'IBM SkillsBuild',
      category: 'Course completions',
      completionDate: 'Feb 2026',
      certificateImage: 'certificates/ibm-skillsbuild-ai.jpg',
      verificationUrl: 'https://www.credly.com/badges/7888fd46-ac81-4bcc-be26-e66924dbeb95',
      description:
        'Foundational artificial intelligence course completion credential issued by IBM SkillsBuild (issued February 18, 2026 via Credly).',
      supportingEvidence:
        'Owner-supplied IBM SkillsBuild Completion Certificate PDF (Feb 18, 2026) and verified Credly badge URL.',
    },
    {
      id: 'iitb-css-2025',
      name: 'CSS Training',
      issuer: 'EduPyramids, SINE, IIT Bombay (Spoken Tutorial)',
      category: 'Course completions',
      completionDate: 'Nov 2025',
      certificateImage: 'certificates/iitb-css.jpg',
      verificationUrl: null,
      description:
        'Passed the remote IIT Bombay Spoken Tutorial / EduPyramids online assessment for CSS Training at Navkis College of Engineering (2 credits, score: 90.00%, Certificate ID: 4411669IXU).',
      supportingEvidence:
        'Owner-supplied Spoken Tutorial / EduPyramids Certificate PDF (Nov 19, 2025; ID 4411669IXU).',
    },
    {
      id: 'iitb-python-343-2025',
      name: 'Python 3.4.3 Training',
      issuer: 'EduPyramids, SINE, IIT Bombay (Spoken Tutorial)',
      category: 'Course completions',
      completionDate: 'Nov 2025',
      certificateImage: 'certificates/iitb-python-343.jpg',
      verificationUrl: null,
      description:
        'Passed the remote IIT Bombay Spoken Tutorial / EduPyramids online assessment for Python 3.4.3 Training at Navkis College of Engineering (4 credits, score: 71.00%, Certificate ID: 4411669OMO).',
      supportingEvidence:
        'Owner-supplied Spoken Tutorial / EduPyramids Certificate PDF (Nov 18, 2025; ID 4411669OMO).',
    },
    {
      id: 'django-hackathon-2025',
      name: '2nd Place — Django Hackathon',
      issuer: 'Navkis College of Engineering',
      category: 'Competitions & hackathons',
      completionDate: '2025',
      certificateImage: 'certificates/django-hackathon.jpg',
      verificationUrl: null,
      description:
        'Secured 2nd place in the Django Hackathon hosted at Navkis College of Engineering (participation certificate attached).',
      supportingEvidence:
        'Owner-supplied Navkis College of Engineering Django Hackathon certificate image and resume record (2nd Place, 2025).',
    },
  ],

  education: {
    id: 'vtu-be-aiml',
    degree: 'B.E. — Artificial Intelligence & Machine Learning',
    field: 'Artificial Intelligence & Machine Learning',
    institution: 'Navkis College of Engineering',
    institutionNote: 'An initiative of Sri M. S. Ramaiah',
    university: 'Visvesvaraya Technological University',
    dates: '2023–2027',
    status: 'In Progress',
    cgpa: '7.8 / 10',
    location: 'Karnataka, India',
  },

  // Intentionally empty until verified employment or internship entries exist.
  // Keeping this empty hides the Experience section and its nav link cleanly.
  experience: [],

  approach: [
    {
      number: '01',
      title: 'Frame',
      summary:
        'Understand the problem, define requirements, identify constraints, and determine what success means before writing a line of model or UI code.',
      projectLinkLabel: 'Applied in SkillZen AI & Obsidian Sentinel',
      projectEvidence:
        'Separated hard eligibility gates from continuous ranking in SkillZen AI and enforced LAB_SIMULATION_ONLY safety constraints in Obsidian Sentinel.',
    },
    {
      number: '02',
      title: 'Build',
      summary:
        'Design the data flow, choose appropriate technologies, develop the system, and implement a clean baseline before adding model complexity.',
      projectLinkLabel: 'Applied in Aegisquant & Sovereign Mesh',
      projectEvidence:
        'Structured SQLite schemas, strict Pydantic contracts, and reproducible scikit-learn pipelines before layering interactive dashboards.',
    },
    {
      number: '03',
      title: 'Evaluate',
      summary:
        'Test assumptions, inspect outputs, validate models, identify failure cases, and document real limitations as plainly as strengths.',
      projectLinkLabel: 'Applied in Obsidian Sentinel & Aegisquant',
      projectEvidence:
        'Backed detection rules, API security guards, logit attributions, and drift calculations with Pytest integration suites.',
    },
    {
      number: '04',
      title: 'Ship',
      summary:
        'Deliver usable software, document implementation decisions and setup steps clearly, and make the codebase maintainable by another engineer.',
      projectLinkLabel: 'Applied across all five repositories',
      projectEvidence:
        'Provided reproducible local run instructions, environment templates, CI workflows, and transparent real-vs-simulated disclosures.',
    },
  ],

  skills: [
    {
      id: 'programming',
      category: 'Programming',
      items: ['Python', 'Java', 'C', 'C++'],
    },
    {
      id: 'ai-ml',
      category: 'AI & Machine Learning',
      items: [
        'Natural Language Processing',
        'Supervised Learning',
        'Unsupervised Learning',
        'Deep Learning',
        'Recommendation Systems',
        'TF-IDF',
        'Cosine Similarity',
        'Model Training & Validation',
      ],
    },
    {
      id: 'web-backend',
      category: 'Web & Backend',
      items: ['Flask', 'React', 'HTML5', 'CSS3', 'Backend API Development'],
    },
    {
      id: 'databases',
      category: 'Databases',
      items: ['MySQL', 'MongoDB', 'Database Design'],
    },
    {
      id: 'cs-fundamentals',
      category: 'Computer Science Fundamentals',
      items: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming',
        'Algorithms Design & Analysis',
        'DBMS',
        'Operating Systems',
        'Computer Networks',
        'Cloud Computing & Security',
      ],
    },
    {
      id: 'professional',
      category: 'Professional Skills',
      items: [
        'Analytical Problem Solving',
        'Critical Thinking',
        'Strategic Thinking',
        'Decision-Making',
        'Project Ownership',
        'Accountability',
        'Team Collaboration',
        'Communication',
        'Adaptability',
      ],
    },
    {
      id: 'spoken-languages',
      category: 'Spoken Languages',
      items: ['English', 'Spanish', 'Kannada', 'Urdu', 'Hindi'],
    },
  ],

  about: {
    paragraphs: [
      'I’m Mohammed Faisal Pasha, an Artificial Intelligence and Machine Learning engineering student with a strong interest in building practical software systems. My work brings together machine learning, data-driven problem solving, and full-stack development.',
      'I enjoy understanding how systems work, translating ideas into implementations, and continuously improving through hands-on projects.',
    ],
    focusAreas: [
      'Applied Machine Learning & NLP Pipelines',
      'Full-Stack Python (Flask / FastAPI) & React Systems',
      'Explainable Scoring, Validation & Reliable Architecture',
    ],
  },

  contact: {
    headline: 'Have a meaningful problem to solve? Let’s talk.',
    invitation:
      'I’m actively seeking entry-level AI/ML engineering and software roles in Bangalore or remote teams. Email is the fastest way to start a conversation.',
  },
};
