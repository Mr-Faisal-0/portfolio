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
    figureCaption: null,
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
      heading: 'Ten engineered systems, audited against source.',
      blurb:
        'Each case study distinguishes implemented functionality from scaffolded roadmaps or browser simulations and cites its exact GitHub repository.',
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
      id: 'pennypilot',
      title: 'PennyPilot',
      tagline: 'Personal Finance Intelligence with Custom DSA & Naive Bayes',
      role: 'Sole Developer — Flask API, MySQL Schema, Custom DSA Suite & ML Classifier',
      status: 'Full-Stack + ML & DSA · Pages Live',
      featured: false,
      order: 2,
      architectureType: 'finance-dsa',
      summary:
        'Full-stack Rupee expense and budget intelligence system built on Flask and MySQL 8/SQLite, powered by custom from-scratch data structures (FNV-1a HashMap, Binary MaxHeap, Undo Stack, FIFO Alert Queue, Merge Sort, Binary Search) and a Multinomial Naive Bayes categorizer achieving 93.55% test accuracy.',
      problem:
        'Personal expense trackers rarely pair relational accounting integrity and automated threshold alerting with transparent algorithmic speedups or offline-trainable ML categorization.',
      approach:
        'Built a modular Flask REST backend and SQLite/MySQL persistence layer backed by hand-rolled data structures, a bigram-aware Multinomial Naive Bayes model, and a dual-mode Chart.js frontend deployable to static GitHub Pages.',
      engineering: [
        'Implements custom TransactionArray, 32-bit FNV-1a HashMap (auto-rehash above 0.75 load), bounded LIFO UndoStack (k <= 50), singly-linked FIFO NotificationQueue, and Floyd bottom-up Binary MaxHeap without Python heapq.',
        'Pairs iterative bottom-up Merge Sort (Theta(n log n)) with lower-bound Binary Search (O(log n)), benchmarked via scripts/benchmark_dsa.py at 38.62x speedup over Linear Search at N=1,000 and 314.20x at N=10,000.',
        'Trains a Multinomial Naive Bayes classifier (unigrams + bigrams, 968-token vocabulary across 11 classes) in pennypilot/ml/categorizer.py, reaching 93.55% accuracy and 0.936 macro-F1 on 62 held-out samples.',
        'Secures accounts via PBKDF2-SHA256 salted hashing and signed Bearer tokens across 5 foreign-keyed tables (users, categories, transactions, budgets, notifications) plus sanitized CSV export.',
      ],
      implementation: [
        '15 REST endpoints covering authentication, Binary Search/Merge Sort filtering, LIFO undo reversal, HashMap monthly aggregations, MaxHeap top-K category rankings, FIFO budget alerts (>=80% warning, >=100% critical), and live DSA benchmarks.',
        '15 pytest test functions across 8 test modules (tests/test_dsa.py, API auth/transactions/budgets, ML categorizer, frontend JS, Pages bundle sync, and live MySQL 8.0 CI in .github/workflows/ci.yml).',
        'Standalone GitHub Pages interactive engine (docs/js/api.js + dsa.js) mirroring the exact HashMap, MaxHeap, Merge Sort, Binary Search, and Naive Bayes inference client-side using Chart.js 4 and localStorage.',
      ],
      decisions: [
        'Supported dual MySQL 8+ and embedded SQLite backends cleanly while verifying schema and queries against real MySQL 8.0 containers in GitHub Actions.',
        'Chose iterative bottom-up Merge Sort over recursive splits to guarantee stability across sort keys without hitting Python recursion limits.',
        'Bundled exported JSON classifier weights (docs/data/categorizer_model.json) so the GitHub Pages demo categorizes descriptions offline in O(T) token time.',
      ],
      outcome: [
        'Delivered a passing CI suite spanning custom DSA invariants, ML accuracy regression tests, MySQL integration, and GitHub Pages sync verification.',
        'Deployed the interactive dual-mode financial dashboard and DSA/ML benchmark playground live to GitHub Pages.',
      ],
      scopeNote:
        'Deployment boundary: GitHub Actions tests the Flask + MySQL 8.0 API and SQLite mode end-to-end; the live GitHub Pages deployment serves the client-side browser engine (docs/js/api.js + dsa.js + Chart.js) backed by localStorage and exported model weights without a hosted Flask process.',
      metrics: [
        {
          label: 'ML Categorizer',
          value: '93.55% Test Acc',
          evidence: 'pennypilot/ml/model.json (macro-F1: 0.936 across 11 classes)',
        },
        {
          label: 'Binary Search Gain',
          value: '314.20x (N=10k)',
          evidence: 'COMPLEXITY_ANALYSIS.md & scripts/benchmark_dsa.py',
        },
        {
          label: 'CI Test Coverage',
          value: '15 Pytest Suites',
          evidence: 'tests/test_*.py & .github/workflows/ci.yml (MySQL 8.0 + SQLite)',
        },
      ],
      stack: [
        'Python',
        'Flask',
        'MySQL',
        'SQLite',
        'Naive Bayes',
        'DSA',
        'JavaScript',
        'Chart.js',
        'Pytest',
        'GitHub Pages',
      ],
      repoUrl: 'https://github.com/Mr-Faisal-0/PennyPilot',
      demoUrl: 'https://mr-faisal-0.github.io/PennyPilot/',
      screenshot: null,
    },
    {
      id: 'processx',
      title: 'ProcessX',
      tagline: 'Rust OS Process Scheduling, Paging & Deadlock Simulator',
      role: 'Sole Developer — Rust Engine, Concurrency Primitives & React Visualizer',
      status: 'Rust Tested · React Visualizer Live',
      featured: false,
      order: 3,
      architectureType: 'os-simulator',
      summary:
        'Educational operating-system kernel simulator written in Rust featuring a 5-state PCB state machine, FCFS/SJF/Round Robin Gantt scheduling, paged virtual memory translation, First/Best/Worst-Fit comparison, multithreaded Mutex/Condvar sync, and RAG/Banker’s deadlock detection, paired with a React + Vite dashboard.',
      problem:
        'Operating-systems courses typically teach scheduling, paging, and deadlock avoidance in isolation without showing how state transitions, memory fragmentation, and mutex ordering interact inside one system.',
      approach:
        'Engineered a dependency-light Rust library and CLI (serde/serde_json serialization, ASCII Gantt & frame-map UI) alongside an interactive React + Vite browser dashboard executing matched scheduling, memory, and deadlock simulations.',
      engineering: [
        'Enforces valid transitions across a 5-state Process Control Block (NEW, READY, RUNNING, WAITING, TERMINATED) with preemption and audit trails in src/process.rs.',
        'Implements FCFS, SJF, and preemptive Round Robin schedulers (src/scheduler.rs) recording IDLE gaps, waiting/turnaround/response times, CPU utilization %, and context-switch counts.',
        'Simulates fixed-frame virtual paging with per-process PageTable address translation (PagingMemoryManager) alongside a contiguous ContiguousAllocator benchmarking First-Fit, Best-Fit, and Worst-Fit coalescing (src/memory.rs).',
        'Spawns real std::thread workers coordinated by Arc<(Mutex<SharedPool>, Condvar)> and mpsc streams, plus Wait-For RAG cycle detection (detect_wait_for_cycle) and Banker’s Algorithm safety validation (src/concurrency.rs).',
      ],
      implementation: [
        'Interactive terminal CLI supporting demo, schedule, workload JSON loading (examples/workload.json), memory, deadlock, sync, and structured JSON report exports.',
        '7 Rust integration tests (tests/integration_tests.rs) verifying PCB lifecycle rules, FCFS/RR/SJF scheduler metrics, paging translation faults, fit-strategy fragmentation differences, and deadlock/Banker checks.',
        'React 19 + Vite dashboard (dashboard/src/simEngine.js) compiled to docs/ and live on GitHub Pages with interactive Gantt timelines and workload editing.',
      ],
      decisions: [
        'Used explicit state-transition validation and typed MemoryError variants so invalid PCB transitions or page faults fail deterministically.',
        'Kept Rust dependencies minimal (only serde and serde_json) so std::thread, Mutex, Condvar, and Wait-For cycle logic remain transparent.',
        'Separated the browser visualization model (simEngine.js) into docs/ so GitHub Pages delivers instant zero-backend OS experimentation.',
      ],
      outcome: [
        'Built and verified the Rust simulator core and 7 integration specs across scheduling, memory allocation, multithreading, and deadlock avoidance.',
        'Published the interactive React + Vite OS & Gantt visualizer cleanly on GitHub Pages.',
      ],
      scopeNote:
        'Verification boundary: ProcessX is an educational simulator rather than a host OS kernel. Multithreaded Mutex/Condvar worker runs execute in the compiled Rust binary (cargo test / cargo run), while the GitHub Pages React dashboard runs a client-side JavaScript simulation engine (dashboard/src/simEngine.js).',
      metrics: [
        {
          label: 'CPU Schedulers',
          value: 'FCFS · SJF · RR',
          evidence: 'src/scheduler.rs & tests/integration_tests.rs',
        },
        {
          label: 'Memory Engine',
          value: 'Paging + 3 Fit Algos',
          evidence: 'src/memory.rs (First / Best / Worst Fit)',
        },
        {
          label: 'Rust Test Suite',
          value: '7 Cargo Specs',
          evidence: 'tests/integration_tests.rs (Lifecycle to Banker)',
        },
      ],
      stack: [
        'Rust',
        'Serde JSON',
        'Multithreading',
        'OS Scheduling',
        'Virtual Paging',
        'Banker’s Algorithm',
        'React',
        'Vite',
        'GitHub Pages',
      ],
      repoUrl: 'https://github.com/Mr-Faisal-0/ProcessX',
      demoUrl: 'https://mr-faisal-0.github.io/ProcessX/',
      screenshot: null,
    },
    {
      id: 'stockforge',
      title: 'StockForge',
      tagline: 'C++17 & MySQL InnoDB ACID Retail Inventory DBMS',
      role: 'Sole Developer — C++17 Core, 3NF MySQL Schema, GoogleTest & Sandbox',
      status: 'C++17 + GoogleTest · Sandbox Live',
      featured: false,
      order: 4,
      architectureType: 'inventory-dbms',
      summary:
        'C++17 inventory and relational DBMS powered by MySQL Connector/C++ X DevAPI, featuring a 9-table 3NF InnoDB schema, M:N supplier sourcing, full-text indexed search, RAII TransactionGuard row locking via SELECT ... FOR UPDATE, automated backup/restore scripts, and an interactive GitHub Pages ACID sandbox.',
      problem:
        'Concurrent retail checkouts and multi-vendor restocks corrupt stock balances or create orphaned receipts unless row locks, foreign keys, and rollback boundaries are strictly enforced at the database transaction layer.',
      approach:
        'Engineered a C++17 repository architecture over MySQL X DevAPI with RAII transaction guards, ascending product_id row locking, 30-day sales velocity reorder analysis, and OpenSSL-backed SHA-256 credentials.',
      engineering: [
        'Designs a 9-table 3NF InnoDB schema (sql/schema.sql: users, categories, products, suppliers, product_suppliers M:N junction, purchases, purchase_items, sales, sale_items) plus 3 views (v_low_stock_products, v_product_supplier_catalog, v_daily_sales_summary).',
        'Enforces atomic multi-item checkout and sale voiding in TransactionService (src/repositories.cpp) using RAII TransactionGuard and ascending product_id ORDER BY SELECT ... FOR UPDATE row locks to prevent deadlocks and negative stock.',
        'Computes 30-day sales velocity reorder targets alongside FULLTEXT (name, description) and B-tree indexes over stock thresholds and sale dates.',
        'Secures CLI/console roles with OpenSSL SHA-256 verification (src/crypto.cpp), validates dynamic SQL identifiers, and ships backup_db.sh / restore_db.sh snapshot scripts.',
      ],
      implementation: [
        'CMake 3.20+ build compiling stockforge_core static library and scriptable CLI supporting interactive menus, sales, purchases, reorder advisor, demo-acid demonstrations, and CSV exports.',
        '15 GoogleTest cases across tests/test_unit.cpp (8 unit specs: SHA-256 vectors, CLI/port validation, SQL splitter, identifier guards, reorder math) and tests/test_integration_mysql.cpp (7 live MySQL integration specs verifying ACID rollback on insufficient stock).',
        'Interactive GitHub Pages sandbox (docs/app.js) demonstrating the normalized 9-table schema, checkout workflows, and rollback scenarios live in the browser.',
      ],
      decisions: [
        'Locked basket SKUs in deterministic ascending product_id order before decrementing stock so concurrent transactions cannot deadlock.',
        'Used RAII TransactionGuard destructors so any validation exception triggers automatic InnoDB ROLLBACK with zero partial stock mutation.',
        'Added ON DELETE RESTRICT on product categories while maintaining soft-archive flags to preserve historical sale ledger integrity.',
      ],
      outcome: [
        'Verified 15 GoogleTest unit and MySQL integration tests alongside normalized SQL seed/query tooling and InnoDB backup scripts.',
        'Published an interactive GitHub Pages DBMS sandbox illustrating live ACID commits, insufficient-stock rollbacks, and reorder calculations.',
      ],
      scopeNote:
        'Deployment boundary: The native C++17 binary integrates with a local MySQL 8+/9+ X Plugin instance (port 33060); the live GitHub Pages site (docs/) runs an interactive browser-side sandbox simulating the 9-table schema and TransactionGuard flows without a live MySQL connection.',
      metrics: [
        {
          label: '3NF InnoDB Schema',
          value: '9 Tables · 3 Views',
          evidence: 'sql/schema.sql (FK, B-Tree & FULLTEXT indexes)',
        },
        {
          label: 'Concurrency Safety',
          value: 'RAII + FOR UPDATE',
          evidence: 'include/stockforge/database.hpp & repositories.cpp',
        },
        {
          label: 'GoogleTest Suite',
          value: '15 Specs (8+7)',
          evidence: 'tests/test_unit.cpp & test_integration_mysql.cpp',
        },
      ],
      stack: [
        'C++17',
        'MySQL',
        'InnoDB',
        'X DevAPI',
        'OpenSSL',
        'CMake',
        'GoogleTest',
        'SQL',
        'GitHub Pages',
      ],
      repoUrl: 'https://github.com/Mr-Faisal-0/StockForge',
      demoUrl: 'https://mr-faisal-0.github.io/StockForge/',
      screenshot: null,
    },
    {
      id: 'routewise',
      title: 'RouteWise',
      tagline: 'Dependency-Free C11 Graph Routing & Multi-Stop Tour Engine',
      role: 'Sole Developer — C11 Algorithms, ASan/Bench Harness & Web Parity Studio',
      status: 'C11 ASan + Web Parity CI · Live',
      featured: false,
      order: 5,
      architectureType: 'route-optimizer',
      summary:
        'Zero-dependency strict C11 graph routing and multi-stop TSP optimization engine implementing BFS, iterative DFS, indexed-heap Dijkstra, Bellman-Ford, Greedy Nearest-Neighbor, 2-Opt, and exact Held-Karp bitmask DP, verified under ASan/UBSan and mirrored in a parity-tested interactive GitHub Pages SVG studio.',
      problem:
        'Delivery dispatch networks require switching cleanly between hop minimization, shortest weighted roads, negative rebate edges, disconnected-zone detection, and multi-stop tour optimization without heavy third-party graph runtimes.',
      approach:
        'Built a modular strict-C11 library (Makefile + CMake) backed by custom queues and an indexed binary min-heap, benchmarked across sparse, grid, and dense topologies up to 5,000 vertices, and paired with a parity-verified browser SVG studio.',
      engineering: [
        'Implements custom dynamic arrays, circular FIFO queues, and an indexed binary min-heap (RwMinHeap with pos[v] index tracking for true O(log V) decrease-key) in src/ds.c.',
        'Solves single-source/point-to-point routing via BFS (O(V+E)), iterative heap-safe DFS, Dijkstra (O((V+E)log V)), and Bellman-Ford (O(V*E) with early termination and negative-cycle detection) in src/algorithms.c.',
        'Precomputes compressed K x K shortest-path matrices between stops and solves multi-stop delivery circuits via Greedy NN, Greedy + 2-Opt local search, and exact Held-Karp Bitmask DP (O(S^2 * 2^S) for S <= 16) in src/planner.c.',
        'Exports Graphviz DOT route visualizations and empirical scaling telemetry across Sparse (~3V edges), 2D Street Grids, and Dense topologies in benchmarks/results.csv.',
      ],
      implementation: [
        '15 C11 unit tests across 5 modules (test_ds, test_graph, test_algorithms, test_planner, test_io) executed cleanly via both Make and CTest in .github/workflows/ci.yml.',
        'Continuous AddressSanitizer + UndefinedBehaviorSanitizer checks (make asan) and strict compiler warnings (-std=c11 -O2 -Wall -Wextra -Werror -Wpedantic).',
        'Interactive GitHub Pages visualization studio (docs/engine.js + app.js) continuously verified against the compiled C11 binary outputs by tests/verify_web_parity.mjs.',
      ],
      decisions: [
        'Replaced recursive DFS with an explicit stack (RwIntArray) to prevent call-stack overflow on graphs with >= 5,000 vertices.',
        'Maintained an indexed pos[v] array inside RwMinHeap to perform O(log V) decrease-key updates in-place instead of pushing duplicate stale heap entries.',
        'Verified C11-to-JavaScript parity in CI via automated Node assertions against ./build/routewise CLI outputs.',
      ],
      outcome: [
        'Achieved green CI across standard builds, CMake/CTest, ASan/UBSan sanitizers, CLI scenarios, and automated C11-to-JS parity checks.',
        'Shipped an interactive browser visualizer on GitHub Pages for live step-by-step shortest-path and multi-stop tour inspection.',
      ],
      scopeNote:
        'Verification scope: C11 binaries execute locally for benchmarks up to V=5,000; the GitHub Pages studio runs the parity-tested JavaScript engine (docs/engine.js) directly in the browser, with tour/path equivalence verified in CI by tests/verify_web_parity.mjs.',
      metrics: [
        {
          label: 'Graph & TSP Solvers',
          value: '6 Algorithms (V<=5k)',
          evidence: 'src/algorithms.c, src/planner.c & benchmarks/results.csv',
        },
        {
          label: 'C11 + Sanitizer CI',
          value: '15 Tests (ASan/UBSan)',
          evidence: '.github/workflows/ci.yml & tests/test_*.c',
        },
        {
          label: 'Web Engine Parity',
          value: 'C11 <-> JS Verified',
          evidence: 'tests/verify_web_parity.mjs & docs/engine.js',
        },
      ],
      stack: [
        'C11',
        'Graphs & DP',
        'Dijkstra',
        'Bellman-Ford',
        'Held-Karp',
        'ASan / UBSan',
        'CMake / Make',
        'JavaScript',
        'GitHub Pages',
      ],
      repoUrl: 'https://github.com/Mr-Faisal-0/RouteWise',
      demoUrl: 'https://mr-faisal-0.github.io/RouteWise/',
      screenshot: null,
    },
    {
      id: 'libricore',
      title: 'LibriCore',
      tagline: 'Java 21 OOP Library, FIFO Waitlist & JDBC Persistence System',
      role: 'Sole Developer — Domain OOP Architecture, JDBC DAOs, Swing UI & Simulator',
      status: 'Java 21 + JUnit 5 CI · Simulator Live',
      featured: false,
      order: 6,
      architectureType: 'library-oop',
      summary:
        'Java 21 library management and reservation system modeling role polymorphism (Student, StaffMember, Librarian), four domain interfaces, checked LibraryException hierarchies, transactional MySQL 8.0 / H2 JDBC persistence, FIFO waitlists, fine calculation, a Swing + FlatLaf desktop UI, and a companion GitHub Pages simulator.',
      problem:
        'Small institutional libraries tracking checkouts, overdue penalties, and copy reservations in manual registers struggle with un-enforced borrowing caps, fine discrepancies, and waitlist queue-jumping.',
      approach:
        'Designed a clean layered OOP architecture in Java 21 separating polymorphic domain models, checked business exceptions, JDBC PreparedStatement DAOs (with zero-config H2 MySQL-mode fallback), and runtime-editable properties.',
      engineering: [
        'Models four contracts (LibraryUser, Borrowable, Reservable, Searchable) alongside an abstract User base class extended polymorphically by Student, StaffMember, and Librarian (com/libricore/model/).',
        'Handles domain edge cases with a 9-class checked exception hierarchy under LibraryException (including BookUnavailableException, BorrowLimitExceededException, ReservationConflictException, InvalidReturnException).',
        'Executes transactional circulation, FIFO reservation promotion (PENDING -> READY without queue-jumping), and grace-period capped fines across 5 normalized tables (users, books, loans, reservations, fines).',
        'Persists via PreparedStatement DAOs (BookDao, UserDao, LoanDao, ReservationDao, FineDao) targeting MySQL 8.0 with automatic embedded H2 fallback governed by src/main/resources/libricore.properties.',
      ],
      implementation: [
        'Desktop application built with Java Swing and FlatLaf (BooksPanel, CirculationPanel, DashboardPanel, FinesPanel, MembersPanel, ReservationsPanel, ReportsAndSettingsPanel) packaged as an executable shaded JAR via Maven.',
        '19 JUnit 5 @Test specs spanning OOP polymorphism, borrow/return flows, FIFO reservation fairness, fine math, catalog search/reporting, Swing UI smoke tests, and live MySQL 8.0 + H2 CI (.github/workflows/ci.yml).',
        'Companion GitHub Pages browser simulator (docs/js/engine.js + app.js) reproducing polymorphic role limits, loan periods, FIFO waitlists, and fine ledgers client-side.',
      ],
      decisions: [
        'Provided embedded H2 in MySQL compatibility mode alongside mysql-connector-j so local tests and runs work cleanly with or without a running MySQL 8.0 daemon.',
        'Externalized loan days, borrow limits, daily fine rates, and caps into libricore.properties so librarians can adjust policies at runtime.',
        'Backed ISBN normalization and transactional copy-count guards in both domain entities and SQL check constraints.',
      ],
      outcome: [
        'Verified all 19 JUnit 5 specs against both embedded H2 and live MySQL 8.0 containers in GitHub Actions plus shaded JAR builds.',
        'Deployed the interactive client-side library circulation and reservation simulator to GitHub Pages.',
      ],
      scopeNote:
        'Deployment boundary: The full desktop Swing UI and JDBC DAO layer run locally under JDK 21 + Maven (MySQL 8.0 or H2); the live GitHub Pages URL serves a companion client-side browser simulator (docs/js/engine.js) mirroring the Java role policies, FIFO waitlists, and fine rules.',
      metrics: [
        {
          label: 'JUnit 5 CI Suite',
          value: '19 Specs (H2+MySQL)',
          evidence: 'src/test/java/com/libricore/* & .github/workflows/ci.yml',
        },
        {
          label: 'OOP Contract Design',
          value: '4 Interfaces · 8 Errors',
          evidence: 'src/main/java/com/libricore/model & exception/',
        },
        {
          label: 'Relational Schema',
          value: '5 MySQL / H2 Tables',
          evidence: 'sql/schema.sql (users, books, loans, reservations, fines)',
        },
      ],
      stack: [
        'Java 21',
        'OOP',
        'MySQL 8',
        'JDBC',
        'H2',
        'Java Swing',
        'Maven',
        'JUnit 5',
        'GitHub Pages',
      ],
      repoUrl: 'https://github.com/Mr-Faisal-0/LibriCore',
      demoUrl: 'https://mr-faisal-0.github.io/LibriCore/',
      screenshot: null,
    },
    {
      id: 'skillzen-ai',
      title: 'SkillZen AI v2.0',
      tagline: 'Multi-Domain AI Internship Recommendation & Placement Platform',
      role: 'Sole Developer — Hybrid AI Scoring, Placement Workflows & Full-Stack',
      status: 'Flask + Unittest Verified · Pages Showcase Live',
      featured: false,
      order: 7,
      architectureType: 'recommendation',
      summary:
        'Full-stack Flask and scikit-learn placement and internship matching platform tailored for VTU students across tech and industry domains, combining CGPA/SGPA eligibility gates, weighted profile scoring, ontology-normalized TF-IDF similarity, PDF resume parsing, a What-If Skill Simulator, and a GitHub Pages interactive showcase.',
      problem:
        'Students navigating multi-domain internships lack unified visibility into CGPA/SGPA eligibility gates, weighted skill overlap, resume-extracted gaps, application pipeline tracking, and step-by-step upskilling progress.',
      approach:
        'Architected a multi-role Flask + SQLAlchemy application uniting unified student/admin auth, hybrid TF-IDF/weighted scoring, interactive What-If simulation, 15 progressive learning paths, and automated unittest verification paired with a static GitHub Pages showcase.',
      engineering: [
        'Base scorer (app/ai_engine.py) enforces min_cgpa/min_sgpa eligibility gates and computes 40% Technical Skills, 30% normalized CGPA, 20% Programming Languages, and 10% Non-Technical Skills.',
        'Advanced scorer (app/ai_engine_advanced.py) normalizes skill aliases across 25 languages and 28 non-technical skills and blends 35% TF-IDF Cosine Similarity with 65% Traditional Weighted scoring (or 65% BERT + 35% Traditional via USE_BERT=true).',
        'Parses uploaded student PDF resumes in /api/profile/<user_id>/resume to extract recognized domain skills and feeds interactive What-If Skill Simulator projections alongside Chart.js radar breakdowns.',
        'Covers 8 SQLAlchemy models (Admin, Company, StudentProfileExtended, Application, SkillTrend, LearningPath, LearningProgress, PlatformAnalytics) with 10 automated unittest specs in tests/test_*.py.',
      ],
      implementation: [
        '11 Jinja2 templates and modular vanilla JS frontends for unified /login, /student-dashboard, multi-domain /student matcher, 18-field /profile, /applications pipeline, /skill-trends, /learning-paths, and CSV-enabled /admin console.',
        'Seeds 14 multi-domain companies (seed_data.py), 38 market skill trends, and 15 curated learning paths with persistent step progress in seed_advanced.py.',
        'Static interactive preview deployed automatically to GitHub Pages (docs/index.html via .github/workflows/deploy-pages.yml) alongside Render deployment config (render.yaml).',
      ],
      decisions: [
        'Weighted the default hybrid ranker at 35% TF-IDF + 65% traditional structured scoring so explicit CGPA and core skill eligibility drive rankings cleanly while remaining overridable to 65/35 BERT mode.',
        'Kept sentence-transformers outside core requirements.txt behind USE_BERT=false for fast lightweight startup without large model downloads.',
        'Separated client-side GitHub Pages preview logic (docs/index.html) cleanly from Flask/SQLAlchemy session and resume storage.',
      ],
      outcome: [
        'Shipped a tested 11-template Flask placement system backed by 10 Python unittest cases spanning scoring engines, v2 APIs, and student/admin auth.',
        'Published an interactive static GitHub Pages showcase for zero-setup exploration alongside Render deployment configuration.',
      ],
      scopeNote:
        'Deployment boundary: Full Flask + SQLAlchemy APIs, SQLite/PostgreSQL persistence, CSV imports, and PDF resume parsing run locally or on Render (render.yaml); the live GitHub Pages URL (docs/index.html via .github/workflows/deploy-pages.yml) runs a self-contained static HTML/JS preview without a Python backend.',
      metrics: [
        {
          label: 'AdvancedAI Hybrid Blend',
          value: '35% TF-IDF + 65% Weighted',
          evidence: 'app/ai_engine_advanced.py (USE_BERT=false; 65/35 BERT opt-in)',
        },
        {
          label: 'Base Component Weights',
          value: '40 / 30 / 20 / 10%',
          evidence: 'app/ai_engine.py (Tech / CGPA / Languages / Soft Skills)',
        },
        {
          label: 'Seeded Catalog & Tests',
          value: '14 Co. · 15 Paths · 10 Tests',
          evidence: 'seed_data.py, seed_advanced.py & tests/test_*.py',
        },
      ],
      stack: [
        'Python',
        'Flask',
        'SQLAlchemy',
        'Scikit-learn',
        'TF-IDF',
        'Cosine Similarity',
        'SQLite / Postgres',
        'Chart.js',
        'JavaScript',
        'Unittest',
        'GitHub Pages',
      ],
      repoUrl: 'https://github.com/Mr-Faisal-0/skillzen-ai-v2',
      demoUrl: 'https://mr-faisal-0.github.io/skillzen-ai-v2/',
      screenshot: null,
    },
    {
      id: 'obsidian-sentinel',
      title: 'Obsidian Sentinel',
      tagline: 'Local-First Cybersecurity Detection & Telemetry Command Center',
      role: 'Sole Developer — Detection Engine, API Hardening & React UI',
      status: 'Phases 1–2 Implemented · Phases 3–4 Lab Previews',
      featured: false,
      order: 8,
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
      order: 9,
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
      order: 10,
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
      id: 'claude-code-101-2026',
      name: 'Claude Code 101',
      issuer: 'Claude Academy',
      category: 'Course completions',
      completionDate: 'Dec 2026',
      certificateImage: 'certificates/claude-code-101.jpg',
      verificationUrl: 'https://academy.claude.com/verify/a2fb175a67270f4b296106eb185bc366',
      description:
        'Course completion badge from Claude Academy for Claude Code 101 (issued December 29, 2026).',
      supportingEvidence:
        'Owner-supplied Claude Academy Course Completion Badge PDF (Dec 29, 2026) and academy.claude.com verification URL.',
    },
    {
      id: 'claude-human-agent-teams-2026',
      name: 'Building effective human-agent teams (beta)',
      issuer: 'Claude Academy',
      category: 'Course completions',
      completionDate: 'Dec 2026',
      certificateImage: 'certificates/claude-human-agent-teams.jpg',
      verificationUrl: 'https://academy.claude.com/verify/63fe69afdefb03333845318ba1270af7',
      description:
        'Course completion badge from Claude Academy for Building effective human-agent teams (beta) (issued December 29, 2026).',
      supportingEvidence:
        'Owner-supplied Claude Academy Course Completion Badge PDF (Dec 29, 2026) and academy.claude.com verification URL.',
    },
    {
      id: 'claude-101-2026',
      name: 'Claude 101',
      issuer: 'Claude Academy',
      category: 'Course completions',
      completionDate: 'Dec 2026',
      certificateImage: 'certificates/claude-101.jpg',
      verificationUrl: 'https://academy.claude.com/verify/1fc0dfbab420f5a88f6adfbd3435135c',
      description:
        'Course completion badge from Claude Academy for Claude 101 (issued December 29, 2026).',
      supportingEvidence:
        'Owner-supplied Claude Academy Course Completion Badge PDF (Dec 29, 2026) and academy.claude.com verification URL.',
    },
    {
      id: 'gemini-for-bharat-challenge-2026',
      name: 'Gemini for Bharat Challenge',
      issuer: 'Sattva Human · Google for Education',
      category: 'Other recognitions',
      completionDate: 'Dec 2026',
      certificateImage: 'certificates/gemini-for-bharat-challenge.jpg',
      verificationUrl: null,
      description:
        'Certificate of Participation awarded for attending the Gemini for Bharat Challenge conducted by Sattva Human (co-branded with Google for Education; PDF issued December 23, 2026).',
      supportingEvidence:
        'Owner-supplied Sattva Human / Google for Education Certificate of Participation PDF (CreationDate Dec 23, 2026; no verification URL or date printed on page).',
    },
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
      projectLinkLabel: 'Applied in SkillZen AI v2.0 & Obsidian Sentinel',
      projectEvidence:
        'Separated hard eligibility gates from continuous ranking in SkillZen AI v2.0 and enforced LAB_SIMULATION_ONLY safety constraints in Obsidian Sentinel.',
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
      projectLinkLabel: 'Applied across all ten repositories',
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
