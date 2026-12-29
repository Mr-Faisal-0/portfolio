import type { ProjectArchitectureKind } from '../data/types';

interface StageSpec {
  kicker: string;
  title: string;
  sub: string;
  variant?: 'default' | 'accent' | 'anchor';
}

interface CardDiagramSpec {
  header: string;
  ariaSummary: (title: string) => string;
  stages: [StageSpec, StageSpec, StageSpec];
  footer: string;
}

interface FeaturedNode {
  x: number;
  y: number;
  w: number;
  h: number;
  step: string;
  title: string;
  lines: string[];
  variant?: 'accent' | 'anchor';
  splitIndex?: number;
}

interface FeaturedDiagramSpec {
  markerId: string;
  header: string;
  ariaLabel: string;
  footnote: string;
  captionCode: string[];
  nodes: FeaturedNode[];
}

const FEATURED_DIAGRAMS: Record<'translation-studio' | 'recommendation', FeaturedDiagramSpec> = {
  'translation-studio': {
    markerId: 'lf-arrow',
    header: 'EXPLANATORY SYSTEM ARCHITECTURE — LINGUAFLOW (SOURCE-VERIFIED)',
    ariaLabel:
      'Explanatory architecture diagram for LINGUAFLOW: Media and Live Audio extract to 16 kHz mono PCM, pass through Silero VAD and the 47-language commercial-safe Router, branch into On-Device Whisper ASR plus NMT (WebGPU/WASM or Android ONNX/JNI) and IndexedDB/Room Translation Memory plus Glossary protection, and stream into the 47-language Subtitle Studio with SRT, WebVTT, and ASS export.',
    footnote:
      'Note: Web Studio runs client-side on GitHub Pages via Transformers.js Web Workers; Android source builds native ONNX Runtime + C++ JNI.',
    captionCode: ['packages/*', 'apps/web/src/workers/ai.worker.ts', 'linguaflow_jni.cpp'],
    nodes: [
      { x: 16, y: 106, w: 140, h: 114, step: '01 / INGEST', title: 'Media & Audio', lines: ['MP4 · MKV · Mic / Tab', 'Web Audio / FFmpeg', '16 kHz Mono · C++ JNI'] },
      { x: 190, y: 96, w: 148, h: 134, step: '02 / GATE & ROUTE', title: 'VAD & Router', lines: ['Silero VAD v5 (20–30s)', '47 Languages (incl. RTL)', 'CC-BY-NC Opt-In Guard', 'SHA-256 Model Verify'] },
      { x: 376, y: 46, w: 186, h: 106, step: '03A / LOCAL AI RUNTIME', title: 'Whisper + NMT', lines: ['WebGPU / WASM Workers', 'OPUS-MT · M2M-100 · NLLB', 'Android ONNX + NNAPI'], variant: 'accent' },
      { x: 376, y: 176, w: 186, h: 114, step: '03B / MEMORY & PRIVACY', title: 'TM & Glossary Core', lines: ['Entity & Term Masking', 'IndexedDB / Room Cache', 'Strict Offline Mode'] },
      {
        x: 598, y: 76, w: 206, h: 178, step: '04 / SYNC & EXPORT', title: 'Subtitle Studio',
        lines: ['Dual-Language Overlay', '21 Cataloged Models', 'SRT · WebVTT · ASS Export', 'CPS & Line Diagnostics', 'Live Mic & Tab Captions'],
        variant: 'anchor', splitIndex: 1,
      },
    ],
  },
  recommendation: {
    markerId: 'sz-arrow',
    header: 'EXPLANATORY SYSTEM ARCHITECTURE — SKILLZEN AI (SOURCE-VERIFIED)',
    ariaLabel:
      'Explanatory architecture diagram for SkillZen AI v2.0: Student Profile enters Eligibility Gate, branches into TF-IDF Cosine Similarity (35%) and Traditional Weighted Scoring (65% — 40% Tech Skills, 30% CGPA, 20% Languages, 10% Non-Tech), combines in Hybrid Ranker, and outputs Internship Recommendations and Skill Gap Analysis.',
    footnote:
      'Note: AdvancedAI defaults to TF-IDF cosine + traditional rubric (use_bert=False); SkillZenAI uses the 40/30/20/10 rubric directly.',
    captionCode: ['app/ai_engine.py', 'app/ai_engine_advanced.py'],
    nodes: [
      { x: 16, y: 112, w: 136, h: 106, step: '01 / INPUT', title: 'Student Profile', lines: ['CGPA & SGPA', 'Tech & Soft Skills', 'Languages'] },
      { x: 188, y: 102, w: 144, h: 126, step: '02 / PREPROCESS', title: 'Feature & Gate', lines: ['CGPA >= min_cgpa', 'SGPA >= min_sgpa', 'Synonym Canonicalize'] },
      { x: 372, y: 48, w: 186, h: 96, step: '03A / SEMANTIC (35%)', title: 'TF-IDF & Cosine Sim', lines: ['TfidfVectorizer (sklearn)', 'cosine_similarity × 0.35'], variant: 'accent' },
      { x: 372, y: 178, w: 186, h: 120, step: '03B / WEIGHTED (65%)', title: 'Component Rubric', lines: ['Tech Overlap: 40%', 'Normalized CGPA: 30%', 'Languages: 20% · Soft: 10%'] },
      {
        x: 596, y: 76, w: 208, h: 178, step: '04 / RANK & ADVISE', title: 'Ranked Matches',
        lines: ['Sorted VTU Company List', 'Skill Gap Analysis', 'CRITICAL: CGPA deficit', 'HIGH: Missing tech skills', 'MED/LOW: Lang & soft gaps'],
        variant: 'anchor', splitIndex: 1,
      },
    ],
  },
};

const THREE_STAGE_SCHEMATICS: Record<Exclude<ProjectArchitectureKind, 'control-plane'>, CardDiagramSpec> = {
  recommendation: {
    header: 'CONCEPTUAL ML PIPELINE // SKILLZEN AI v2.0',
    ariaSummary: (t) => `Conceptual ML pipeline diagram for ${t}: CGPA/SGPA eligibility gate into 35% TF-IDF Cosine Similarity and 65% Weighted Rubric across 14 companies and 15 learning paths.`,
    stages: [
      { kicker: 'ELIGIBILITY', title: 'CGPA & Profiles', sub: 'PDF Resume · Alias Map' },
      { kicker: 'HYBRID SCORE', title: '35% TF-IDF', sub: '65% Weighted Rubric', variant: 'accent' },
      { kicker: 'OUTPUT', title: '14 Co. Matches', sub: '15 Paths · What-If Sim', variant: 'anchor' },
    ],
    footer: 'Explanatory diagram · Verified against app/ai_engine.py & ai_engine_advanced.py',
  },
  'translation-studio': {
    header: 'CONCEPTUAL PIPELINE // WEB & ANDROID LOCAL AI',
    ariaSummary: (t) => `Conceptual local AI pipeline diagram for ${t}: 16 kHz PCM and Silero VAD to Whisper ONNX ASR and OPUS-MT/M2M-100 to 47-language Studio subtitle export.`,
    stages: [
      { kicker: 'AUDIO & VAD', title: '16 kHz PCM', sub: 'Web Audio · FFmpeg · JNI' },
      { kicker: 'ASR & NMT', title: 'Whisper + OPUS', sub: 'WebGPU/WASM · ONNX', variant: 'accent' },
      { kicker: 'STUDIO', title: '47 Languages', sub: 'SRT · VTT · ASS · Offline', variant: 'anchor' },
    ],
    footer: 'Explanatory diagram · Local browser workers & native Android runtime',
  },
  'security-pipeline': {
    header: 'CONCEPTUAL PIPELINE // PHASES 1–2',
    ariaSummary: (t) => `Conceptual telemetry pipeline diagram for ${t}: Telemetry Ingestion to 4 YAML Rules and 60s Sliding Window to MITRE ATT&CK Incident Correlation.`,
    stages: [
      { kicker: 'INGEST', title: '5 Lab Assets', sub: 'Size Cap & Rate Limit' },
      { kicker: 'EVALUATE', title: '4 YAML Rules', sub: '60s Window · 15s Dedup', variant: 'accent' },
      { kicker: 'CORRELATE', title: 'MITRE Alerts', sub: '15m Incident Graph', variant: 'anchor' },
    ],
    footer: 'Explanatory diagram · Phases 3–4 SOAR & AI Gateway are simulated previews',
  },
  'risk-terminal': {
    header: 'CONCEPTUAL ML PIPELINE // SYNTHETIC DATA',
    ariaSummary: (t) => `Conceptual ML architecture diagram for ${t}: 8 Domain Risk Features scored by 3 Scikit-learn models alongside additive logit attribution, PSI/KS drift checks, and grounded analyst retrieval.`,
    stages: [
      { kicker: 'FEATURES', title: '8 Risk Signals', sub: '1,400 Synthetic Rows' },
      { kicker: 'ML ENGINE', title: 'Logit · GBDT · RF', sub: 'Attribution & PSI/KS', variant: 'anchor' },
      { kicker: 'TERMINAL', title: '7 React Views', sub: 'Grounded Analyst', variant: 'accent' },
    ],
    footer: 'Explanatory diagram · Trained & evaluated on synthetic seeded scenarios',
  },
  'finance-dsa': {
    header: 'CONCEPTUAL ENGINE // CUSTOM DSA + NAIVE BAYES',
    ariaSummary: (t) => `Conceptual architecture diagram for ${t}: PBKDF2 Auth & Ledger processed by Undo Stack, FIFO Alert Queue, Binary Search & Merge Sort alongside 93.55% Naive Bayes into Chart.js & MySQL.`,
    stages: [
      { kicker: 'LEDGER & AUTH', title: 'Flask + MySQL', sub: 'PBKDF2 · 5 Tables' },
      { kicker: 'DSA & ML', title: 'HashMap & NB', sub: 'MergeSort · 93.55% Acc', variant: 'accent' },
      { kicker: 'ANALYTICS', title: 'MaxHeap & Charts', sub: 'FIFO Alerts · CSV Export', variant: 'anchor' },
    ],
    footer: 'Explanatory diagram · Verified against pennypilot/dsa, ml/categorizer.py & docs/js/api.js',
  },
  'os-simulator': {
    header: 'CONCEPTUAL KERNEL SIM // RUST + REACT VISUALIZER',
    ariaSummary: (t) => `Conceptual OS pipeline diagram for ${t}: 5-state PCB queue scheduled via FCFS/SJF/Round Robin alongside Paging/Fit Allocators and Deadlock/Banker checks into Gantt charts.`,
    stages: [
      { kicker: 'PCB & THREADS', title: '5-State Queue', sub: 'Mutex · Condvar · RAG' },
      { kicker: 'SCHED & MEMORY', title: 'FCFS · SJF · RR', sub: 'Paging · 3 Fit Policies', variant: 'accent' },
      { kicker: 'TELEMETRY', title: 'Gantt & Banker', sub: 'Rust CLI · React Pages', variant: 'anchor' },
    ],
    footer: 'Explanatory diagram · Educational OS simulator verified against src/*.rs & integration_tests.rs',
  },
  'inventory-dbms': {
    header: 'CONCEPTUAL DBMS // C++17 X DEVAPI + INNODB ACID',
    ariaSummary: (t) => `Conceptual DBMS diagram for ${t}: C++17 CLI & Repositories executing RAII TransactionGuard with SELECT FOR UPDATE row locks across a 9-table 3NF MySQL InnoDB schema.`,
    stages: [
      { kicker: 'C++17 REPOS', title: 'X DevAPI + CLI', sub: 'OpenSSL SHA-256 · Auth' },
      { kicker: 'ACID ENGINE', title: 'FOR UPDATE Lock', sub: 'RAII TransactionGuard', variant: 'anchor' },
      { kicker: '3NF INNODB', title: '9 Tables · 3 Views', sub: 'M:N Suppliers · Velocity', variant: 'accent' },
    ],
    footer: 'Explanatory diagram · Verified against sql/schema.sql, repositories.cpp & GoogleTest suite',
  },
  'route-optimizer': {
    header: 'CONCEPTUAL SOLVER // DEPENDENCY-FREE C11 GRAPHS',
    ariaSummary: (t) => `Conceptual route optimization diagram for ${t}: RwGraph Adjacency Lists solved via BFS/DFS/Dijkstra/Bellman-Ford and 2-Opt/Held-Karp DP into Graphviz DOT and JS parity studio.`,
    stages: [
      { kicker: 'GRAPH & HEAP', title: 'RwGraph Adj List', sub: 'Indexed MinHeap · FIFO' },
      { kicker: 'SOLVERS', title: 'Dijkstra · B-Ford', sub: '2-Opt · Held-Karp DP', variant: 'accent' },
      { kicker: 'PARITY OUT', title: 'Tour & SVG Map', sub: 'ASan C11 <-> JS Studio', variant: 'anchor' },
    ],
    footer: 'Explanatory diagram · Verified against algorithms.c, planner.c & verify_web_parity.mjs',
  },
  'library-oop': {
    header: 'CONCEPTUAL OOP SYSTEM // JAVA 21 + SWING + JDBC',
    ariaSummary: (t) => `Conceptual OOP architecture diagram for ${t}: Polymorphic User domain rules and custom exceptions routed via JDBC PreparedStatements into 5 MySQL/H2 tables and FIFO waitlists.`,
    stages: [
      { kicker: 'OOP DOMAIN', title: 'User Polymorph', sub: '4 Interfaces · 8 Errors' },
      { kicker: 'JDBC & SERVICE', title: 'FIFO + Fine Rules', sub: 'MySQL 8 · H2 Fallback', variant: 'anchor' },
      { kicker: 'DESK & WEB', title: 'Swing + Simulator', sub: '19 JUnit 5 Specs · CSV', variant: 'accent' },
    ],
    footer: 'Explanatory diagram · Verified against com.libricore.* & .github/workflows/ci.yml',
  },
};

/** Explanatory 4-stage SVG architecture diagram for featured case studies. */
export function FeaturedArchitectureDiagram({ kind }: { kind: 'translation-studio' | 'recommendation' }) {
  const spec = FEATURED_DIAGRAMS[kind];
  const [n0, n1, n2, n3, n4] = spec.nodes;
  const connectors = [
    `M${n0.x + n0.w} 164 H${n1.x - 4}`,
    `M${n1.x + n1.w} 136 L${n2.x - 4} 96`,
    `M${n1.x + n1.w} 191 L${n3.x - 4} 232`,
    `M${n2.x + n2.w} 96 L${n4.x - 4} 141`,
    `M${n3.x + n3.w} 232 L${n4.x - 4} 188`,
  ];

  return (
    <figure className="arch-figure">
      <svg className="arch-svg" viewBox="0 0 820 330" role="img" aria-label={spec.ariaLabel}>
        <defs>
          <marker id={spec.markerId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" className="arch-arrow-fill" />
          </marker>
        </defs>
        <text x="16" y="22" className="arch-mono-kicker">{spec.header}</text>
        <line x1="16" y1="32" x2="804" y2="32" className="arch-rule" />

        {connectors.map((d) => (
          <g key={d}>
            <path d={d} className="arch-line arch-line--animated" pathLength={1} markerEnd={`url(#${spec.markerId})`} />
            <path d={d} className="arch-flow-stream" />
          </g>
        ))}

        {spec.nodes.map((node) => {
          const isAnchor = node.variant === 'anchor';
          const boxCls = isAnchor ? 'arch-box arch-box--anchor' : node.variant === 'accent' ? 'arch-box arch-box--accent' : 'arch-box';
          const tx = node.x + (isAnchor ? 14 : 12);
          return (
            <g key={node.step}>
              <rect x={node.x} y={node.y} width={node.w} height={node.h} rx="3" className={boxCls} />
              <text x={tx} y={node.y + 24} className={isAnchor ? 'arch-mono-step arch-mono-step--inv' : 'arch-mono-step'}>{node.step}</text>
              <text x={tx} y={node.y + 46} className={isAnchor ? 'arch-title arch-title--inv' : 'arch-title'}>{node.title}</text>
              {node.lines.map((line, i) => {
                const isSplitHead = node.splitIndex === i;
                const y = node.y + 66 + i * 17 + (node.splitIndex !== undefined && i >= node.splitIndex ? 14 : 0);
                return (
                  <g key={line}>
                    {isSplitHead ? <line x1={tx} y1={node.y + 82} x2={node.x + node.w - 14} y2={node.y + 82} className="arch-rule-inv" /> : null}
                    <text x={tx} y={y} className={isSplitHead ? 'arch-title arch-title--inv' : isAnchor ? 'arch-sub arch-sub--inv' : 'arch-sub'}>
                      {line}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}

        <text x="16" y="318" className="arch-mono-note">{spec.footnote}</text>
      </svg>
      <figcaption className="arch-caption">
        Explanatory architecture diagram (not a live application screenshot) — verified against{' '}
        {spec.captionCode.map((c, idx) => (
          <span key={c}>
            {idx > 0 ? (idx === spec.captionCode.length - 1 ? ' and ' : ', ') : ''}
            <code>{c}</code>
          </span>
        ))}.
      </figcaption>
    </figure>
  );
}

/** Concise conceptual architecture SVG per project card. */
export function ProjectDiagram({ kind, title }: { kind: ProjectArchitectureKind; title: string }) {
  if (kind === 'control-plane') {
    return (
      <svg
        className="card-diagram"
        viewBox="0 0 420 156"
        role="img"
        aria-label={`Conceptual topology diagram for ${title}: FastAPI Control Plane connected to SQLite WAL 5-Table State and two 50/50 standby regions US-East and EU-West.`}
      >
        <rect x="1" y="1" width="418" height="154" rx="2" className="diag-frame" />
        <text x="14" y="22" className="diag-label">CONCEPTUAL TOPOLOGY // PHASE 1 CORE</text>
        <line x1="14" y1="30" x2="406" y2="30" className="diag-rule" />
        <rect x="14" y="46" width="128" height="72" rx="2" className="diag-node diag-node--anchor" />
        <text x="24" y="66" className="diag-kicker diag-kicker--inv">CONTROL PLANE</text>
        <text x="24" y="84" className="diag-title diag-title--inv">FastAPI + SQLite</text>
        <text x="24" y="100" className="diag-sub diag-sub--inv">5-Table WAL Schema</text>
        <path d="M144 68L194 60M144 96L194 104" className="diag-arrow" />
        <path d="M144 68L194 60M144 96L194 104" className="diag-flow-stream" />
        <rect x="196" y="42" width="102" height="36" rx="2" className="diag-node" />
        <text x="206" y="59" className="diag-title">US-East (Sim)</text>
        <text x="206" y="72" className="diag-sub">50% Standby</text>
        <rect x="196" y="86" width="102" height="36" rx="2" className="diag-node" />
        <text x="206" y="103" className="diag-title">EU-West (Sim)</text>
        <text x="206" y="116" className="diag-sub">50% Standby</text>
        <path d="M300 82H318" className="diag-arrow" />
        <rect x="320" y="46" width="86" height="72" rx="2" className="diag-node diag-node--accent" />
        <text x="330" y="66" className="diag-kicker">CONSOLE</text>
        <text x="330" y="84" className="diag-title">React UI</text>
        <text x="330" y="100" className="diag-sub">Outage Sim</text>
        <text x="14" y="140" className="diag-foot">Explanatory diagram · Phases 2–7 automation &amp; K8s are scaffolded targets</text>
      </svg>
    );
  }

  const spec = THREE_STAGE_SCHEMATICS[kind];
  const layouts = [{ x: 14, w: 112 }, { x: 152, w: 116 }, { x: 294, w: 112 }];

  return (
    <svg className="card-diagram" viewBox="0 0 420 156" role="img" aria-label={spec.ariaSummary(title)}>
      <rect x="1" y="1" width="418" height="154" rx="2" className="diag-frame" />
      <text x="14" y="22" className="diag-label">{spec.header}</text>
      <line x1="14" y1="30" x2="406" y2="30" className="diag-rule" />
      {spec.stages.map((stage, idx) => {
        const box = layouts[idx];
        const inv = stage.variant === 'anchor';
        const nodeCls = inv ? 'diag-node diag-node--anchor' : stage.variant === 'accent' ? 'diag-node diag-node--accent' : 'diag-node';
        const tx = box.x + 10;
        return (
          <g key={stage.kicker}>
            <rect x={box.x} y="46" width={box.w} height="72" rx="2" className={nodeCls} />
            <text x={tx} y="66" className={inv ? 'diag-kicker diag-kicker--inv' : 'diag-kicker'}>{stage.kicker}</text>
            <text x={tx} y="84" className={inv ? 'diag-title diag-title--inv' : 'diag-title'}>{stage.title}</text>
            <text x={tx} y="100" className={inv ? 'diag-sub diag-sub--inv' : 'diag-sub'}>{stage.sub}</text>
          </g>
        );
      })}
      <path d="M128 82H148M142 77L148 82L142 87M270 82H290M284 77L290 82L284 87" className="diag-arrow" />
      <path d="M128 82H146M270 82H288" className="diag-flow-stream" />
      <text x="14" y="140" className="diag-foot">{spec.footer}</text>
    </svg>
  );
}
