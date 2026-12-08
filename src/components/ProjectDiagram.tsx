import type { ProjectArchitectureKind } from '../data/types';

interface StageNodeSpec {
  kicker: string;
  title: string;
  sub: string;
  variant?: 'default' | 'accent' | 'anchor';
}

interface SchematicSpec {
  header: string;
  ariaSummary: (title: string) => string;
  stages: [StageNodeSpec, StageNodeSpec, StageNodeSpec];
  footer: string;
}

const THREE_STAGE_SCHEMATICS: Record<Exclude<ProjectArchitectureKind, 'control-plane'>, SchematicSpec> = {
  recommendation: {
    header: 'CONCEPTUAL ML PIPELINE // SKILLZEN AI v2.0',
    ariaSummary: (title) =>
      `Conceptual ML pipeline diagram for ${title}: Student Profile CGPA/SGPA eligibility gate into 35% TF-IDF Cosine Similarity and 65% Traditional Weighted Rubric across 14 Multi-Domain Companies and 15 Learning Paths.`,
    stages: [
      { kicker: 'ELIGIBILITY', title: 'CGPA & Profiles', sub: 'PDF Resume · Alias Map' },
      { kicker: 'HYBRID SCORE', title: '35% TF-IDF', sub: '65% Weighted Rubric', variant: 'accent' },
      { kicker: 'OUTPUT', title: '14 Co. Matches', sub: '15 Paths · What-If Sim', variant: 'anchor' },
    ],
    footer: 'Explanatory diagram · Verified against app/ai_engine.py & ai_engine_advanced.py',
  },
  'translation-studio': {
    header: 'CONCEPTUAL PIPELINE // WEB & ANDROID LOCAL AI',
    ariaSummary: (title) =>
      `Conceptual local AI pipeline diagram for ${title}: 16 kHz PCM extraction and Silero VAD chunking to Whisper ONNX ASR and OPUS-MT/M2M-100 translation to 47-language Studio subtitle export.`,
    stages: [
      { kicker: 'AUDIO & VAD', title: '16 kHz PCM', sub: 'Web Audio · FFmpeg · JNI' },
      { kicker: 'ASR & NMT', title: 'Whisper + OPUS', sub: 'WebGPU/WASM · ONNX', variant: 'accent' },
      { kicker: 'STUDIO', title: '47 Languages', sub: 'SRT · VTT · ASS · Offline', variant: 'anchor' },
    ],
    footer: 'Explanatory diagram · Local browser workers & native Android runtime',
  },
  'security-pipeline': {
    header: 'CONCEPTUAL PIPELINE // PHASES 1–2',
    ariaSummary: (title) =>
      `Conceptual telemetry pipeline diagram for ${title}: Telemetry Ingestion to 4 YAML Rules and 60s Sliding Window to MITRE ATT&CK Incident Correlation.`,
    stages: [
      { kicker: 'INGEST', title: '5 Lab Assets', sub: 'Size Cap & Rate Limit' },
      { kicker: 'EVALUATE', title: '4 YAML Rules', sub: '60s Window · 15s Dedup', variant: 'accent' },
      { kicker: 'CORRELATE', title: 'MITRE Alerts', sub: '15m Incident Graph', variant: 'anchor' },
    ],
    footer: 'Explanatory diagram · Phases 3–4 SOAR & AI Gateway are simulated previews',
  },
  'risk-terminal': {
    header: 'CONCEPTUAL ML PIPELINE // SYNTHETIC DATA',
    ariaSummary: (title) =>
      `Conceptual ML architecture diagram for ${title}: 8 Domain Risk Features scored by 3 Scikit-learn models alongside additive logit attribution, PSI/KS drift checks, and grounded analyst retrieval.`,
    stages: [
      { kicker: 'FEATURES', title: '8 Risk Signals', sub: '1,400 Synthetic Rows' },
      { kicker: 'ML ENGINE', title: 'Logit · GBDT · RF', sub: 'Attribution & PSI/KS', variant: 'anchor' },
      { kicker: 'TERMINAL', title: '7 React Views', sub: 'Grounded Analyst', variant: 'accent' },
    ],
    footer: 'Explanatory diagram · Trained & evaluated on synthetic seeded scenarios',
  },
  'finance-dsa': {
    header: 'CONCEPTUAL ENGINE // CUSTOM DSA + NAIVE BAYES',
    ariaSummary: (title) =>
      `Conceptual architecture diagram for ${title}: PBKDF2 Auth & Ledger events processed by O(1) Undo Stack, FIFO Alert Queue, Binary Search & Merge Sort alongside 93.55% Multinomial Naive Bayes into Chart.js & MySQL.`,
    stages: [
      { kicker: 'LEDGER & AUTH', title: 'Flask + MySQL', sub: 'PBKDF2 · 5 Tables' },
      { kicker: 'DSA & ML', title: 'HashMap & NB', sub: 'MergeSort · 93.55% Acc', variant: 'accent' },
      { kicker: 'ANALYTICS', title: 'MaxHeap & Charts', sub: 'FIFO Alerts · CSV Export', variant: 'anchor' },
    ],
    footer: 'Explanatory diagram · Verified against pennypilot/dsa, ml/categorizer.py & docs/js/api.js',
  },
  'os-simulator': {
    header: 'CONCEPTUAL KERNEL SIM // RUST + REACT VISUALIZER',
    ariaSummary: (title) =>
      `Conceptual OS pipeline diagram for ${title}: 5-state PCB queue scheduled via FCFS/SJF/Round Robin alongside Paging/Fit Allocators and Mutex/Wait-For Deadlock/Banker checks into ASCII & React Gantt charts.`,
    stages: [
      { kicker: 'PCB & THREADS', title: '5-State Queue', sub: 'Mutex · Condvar · RAG' },
      { kicker: 'SCHED & MEMORY', title: 'FCFS · SJF · RR', sub: 'Paging · 3 Fit Policies', variant: 'accent' },
      { kicker: 'TELEMETRY', title: 'Gantt & Banker', sub: 'Rust CLI · React Pages', variant: 'anchor' },
    ],
    footer: 'Explanatory diagram · Educational OS simulator verified against src/*.rs & integration_tests.rs',
  },
  'inventory-dbms': {
    header: 'CONCEPTUAL DBMS // C++17 X DEVAPI + INNODB ACID',
    ariaSummary: (title) =>
      `Conceptual DBMS diagram for ${title}: C++17 CLI & Repositories executing RAII TransactionGuard with sorted SELECT FOR UPDATE row locks across a 9-table 3NF MySQL InnoDB schema into 3 reporting views.`,
    stages: [
      { kicker: 'C++17 REPOS', title: 'X DevAPI + CLI', sub: 'OpenSSL SHA-256 · Auth' },
      { kicker: 'ACID ENGINE', title: 'FOR UPDATE Lock', sub: 'RAII TransactionGuard', variant: 'anchor' },
      { kicker: '3NF INNODB', title: '9 Tables · 3 Views', sub: 'M:N Suppliers · Velocity', variant: 'accent' },
    ],
    footer: 'Explanatory diagram · Verified against sql/schema.sql, repositories.cpp & GoogleTest suite',
  },
  'route-optimizer': {
    header: 'CONCEPTUAL SOLVER // DEPENDENCY-FREE C11 GRAPHS',
    ariaSummary: (title) =>
      `Conceptual route optimization diagram for ${title}: RwGraph Adjacency Lists solved via BFS/DFS/Dijkstra/Bellman-Ford and Greedy/2-Opt/Held-Karp DP into Graphviz DOT reports and JS parity visualizer.`,
    stages: [
      { kicker: 'GRAPH & HEAP', title: 'RwGraph Adj List', sub: 'Indexed MinHeap · FIFO' },
      { kicker: 'SOLVERS', title: 'Dijkstra · B-Ford', sub: '2-Opt · Held-Karp DP', variant: 'accent' },
      { kicker: 'PARITY OUT', title: 'Tour & SVG Map', sub: 'ASan C11 <-> JS Studio', variant: 'anchor' },
    ],
    footer: 'Explanatory diagram · Verified against algorithms.c, planner.c & verify_web_parity.mjs',
  },
  'library-oop': {
    header: 'CONCEPTUAL OOP SYSTEM // JAVA 21 + SWING + JDBC',
    ariaSummary: (title) =>
      `Conceptual OOP architecture diagram for ${title}: Polymorphic Student/Staff/Librarian domain rules and custom exceptions routed via JDBC PreparedStatements into 5 MySQL/H2 tables and FIFO reservation desks.`,
    stages: [
      { kicker: 'OOP DOMAIN', title: 'User Polymorph', sub: '4 Interfaces · 8 Errors' },
      { kicker: 'JDBC & SERVICE', title: 'FIFO + Fine Rules', sub: 'MySQL 8 · H2 Fallback', variant: 'anchor' },
      { kicker: 'DESK & WEB', title: 'Swing + Simulator', sub: '19 JUnit 5 Specs · CSV', variant: 'accent' },
    ],
    footer: 'Explanatory diagram · Verified against com.libricore.* & .github/workflows/ci.yml',
  },
};

function ThreeStageDiagram({ spec, title }: { spec: SchematicSpec; title: string }) {
  const layouts = [
    { x: 14, width: 112 },
    { x: 152, width: 116 },
    { x: 294, width: 112 },
  ];

  return (
    <svg className="card-diagram" viewBox="0 0 420 156" role="img" aria-label={spec.ariaSummary(title)}>
      <rect x="1" y="1" width="418" height="154" rx="2" className="diag-frame" />
      <text x="14" y="22" className="diag-label">{spec.header}</text>
      <line x1="14" y1="30" x2="406" y2="30" className="diag-rule" />

      {spec.stages.map((stage, idx) => {
        const box = layouts[idx];
        const isAnchor = stage.variant === 'anchor';
        const isAccent = stage.variant === 'accent';
        const nodeClass = isAnchor
          ? 'diag-node diag-node--anchor'
          : isAccent
            ? 'diag-node diag-node--accent'
            : 'diag-node';
        const kickerClass = isAnchor ? 'diag-kicker diag-kicker--inv' : 'diag-kicker';
        const titleClass = isAnchor ? 'diag-title diag-title--inv' : 'diag-title';
        const subClass = isAnchor ? 'diag-sub diag-sub--inv' : 'diag-sub';
        const tx = box.x + 10;

        return (
          <g key={stage.kicker}>
            <rect x={box.x} y="46" width={box.width} height="72" rx="2" className={nodeClass} />
            <text x={tx} y="66" className={kickerClass}>{stage.kicker}</text>
            <text x={tx} y="84" className={titleClass}>{stage.title}</text>
            <text x={tx} y="100" className={subClass}>{stage.sub}</text>
          </g>
        );
      })}

      <path d="M128 82H148M142 77L148 82L142 87" className="diag-arrow" />
      <path d="M128 82H146" className="diag-flow-stream" />
      <path d="M270 82H290M284 77L290 82L284 87" className="diag-arrow" />
      <path d="M270 82H288" className="diag-flow-stream" />

      <text x="14" y="140" className="diag-foot">{spec.footer}</text>
    </svg>
  );
}

/**
 * Distinct, concise architectural schematic SVGs tailored per project type.
 * These are conceptual system diagrams rather than screenshots.
 */
export function ProjectDiagram({
  kind,
  title,
}: {
  kind: ProjectArchitectureKind;
  title: string;
}) {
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

  return <ThreeStageDiagram spec={THREE_STAGE_SCHEMATICS[kind]} title={title} />;
}
