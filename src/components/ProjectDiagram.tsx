import type { ProjectArchitectureKind } from '../data/types';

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
  if (kind === 'recommendation') {
    return (
      <svg
        className="card-diagram"
        viewBox="0 0 420 156"
        role="img"
        aria-label={`Conceptual ML pipeline diagram for ${title}: Student Profile CGPA/SGPA eligibility gate into 50% TF-IDF Cosine Similarity and 40/30/20/10% Weighted Rubric to 5 VTU Company Matches and Skill Gaps.`}
      >
        <rect x="1" y="1" width="418" height="154" rx="2" className="diag-frame" />
        <text x="14" y="22" className="diag-label">CONCEPTUAL ML PIPELINE // SKILLZEN AI</text>
        <line x1="14" y1="30" x2="406" y2="30" className="diag-rule" />

        <rect x="14" y="46" width="110" height="72" rx="2" className="diag-node" />
        <text x="24" y="66" className="diag-kicker">ELIGIBILITY</text>
        <text x="24" y="84" className="diag-title">CGPA &amp; SGPA</text>
        <text x="24" y="100" className="diag-sub">Synonym Normalize</text>

        <path d="M126 82H150M144 77L150 82L144 87" className="diag-arrow" />
        <path d="M126 82H148" className="diag-flow-stream" />

        <rect x="154" y="46" width="114" height="72" rx="2" className="diag-node diag-node--accent" />
        <text x="164" y="66" className="diag-kicker">HYBRID SCORE</text>
        <text x="164" y="84" className="diag-title">50% TF-IDF</text>
        <text x="164" y="100" className="diag-sub">40/30/20/10% Rubric</text>

        <path d="M270 82H294M288 77L294 82L288 87" className="diag-arrow" />
        <path d="M270 82H292" className="diag-flow-stream" />

        <rect x="298" y="46" width="108" height="72" rx="2" className="diag-node diag-node--anchor" />
        <text x="308" y="66" className="diag-kicker diag-kicker--inv">OUTPUT</text>
        <text x="308" y="84" className="diag-title diag-title--inv">VTU Matches</text>
        <text x="308" y="100" className="diag-sub diag-sub--inv">Skill Gap Actions</text>

        <text x="14" y="140" className="diag-foot">Explanatory diagram · Verified against app/ai_engine.py &amp; ai_engine_advanced.py</text>
      </svg>
    );
  }

  if (kind === 'translation-studio') {
    return (
      <svg
        className="card-diagram"
        viewBox="0 0 420 156"
        role="img"
        aria-label={`Conceptual local AI pipeline diagram for ${title}: 16 kHz PCM extraction and Silero VAD chunking to Whisper ONNX ASR and OPUS-MT/M2M-100 translation to 47-language Studio subtitle export.`}
      >
        <rect x="1" y="1" width="418" height="154" rx="2" className="diag-frame" />
        <text x="14" y="22" className="diag-label">CONCEPTUAL PIPELINE // WEB &amp; ANDROID LOCAL AI</text>
        <line x1="14" y1="30" x2="406" y2="30" className="diag-rule" />

        <rect x="14" y="46" width="110" height="72" rx="2" className="diag-node" />
        <text x="24" y="66" className="diag-kicker">AUDIO &amp; VAD</text>
        <text x="24" y="84" className="diag-title">16 kHz PCM</text>
        <text x="24" y="100" className="diag-sub">Web Audio · FFmpeg · JNI</text>

        <path d="M126 82H150M144 77L150 82L144 87" className="diag-arrow" />
        <path d="M126 82H148" className="diag-flow-stream" />

        <rect x="154" y="46" width="114" height="72" rx="2" className="diag-node diag-node--accent" />
        <text x="164" y="66" className="diag-kicker">ASR &amp; NMT</text>
        <text x="164" y="84" className="diag-title">Whisper + OPUS</text>
        <text x="164" y="100" className="diag-sub">WebGPU/WASM · ONNX</text>

        <path d="M270 82H294M288 77L294 82L288 87" className="diag-arrow" />
        <path d="M270 82H292" className="diag-flow-stream" />

        <rect x="298" y="46" width="108" height="72" rx="2" className="diag-node diag-node--anchor" />
        <text x="308" y="66" className="diag-kicker diag-kicker--inv">STUDIO</text>
        <text x="308" y="84" className="diag-title diag-title--inv">47 Languages</text>
        <text x="308" y="100" className="diag-sub diag-sub--inv">SRT · VTT · ASS · Offline</text>

        <text x="14" y="140" className="diag-foot">Explanatory diagram · Local browser workers &amp; native Android runtime</text>
      </svg>
    );
  }

  if (kind === 'security-pipeline') {
    return (
      <svg
        className="card-diagram"
        viewBox="0 0 420 156"
        role="img"
        aria-label={`Conceptual telemetry pipeline diagram for ${title}: Telemetry Ingestion to 4 YAML Rules and 60s Sliding Window to MITRE ATT&CK Incident Correlation.`}
      >
        <rect x="1" y="1" width="418" height="154" rx="2" className="diag-frame" />
        <text x="14" y="22" className="diag-label">CONCEPTUAL PIPELINE // PHASES 1–2</text>
        <line x1="14" y1="30" x2="406" y2="30" className="diag-rule" />

        <rect x="14" y="46" width="110" height="72" rx="2" className="diag-node" />
        <text x="24" y="66" className="diag-kicker">INGEST</text>
        <text x="24" y="84" className="diag-title">5 Lab Assets</text>
        <text x="24" y="100" className="diag-sub">Size Cap &amp; Rate Limit</text>

        <path d="M126 82H150M144 77L150 82L144 87" className="diag-arrow" />
        <path d="M126 82H148" className="diag-flow-stream" />

        <rect x="154" y="46" width="114" height="72" rx="2" className="diag-node diag-node--accent" />
        <text x="164" y="66" className="diag-kicker">EVALUATE</text>
        <text x="164" y="84" className="diag-title">4 YAML Rules</text>
        <text x="164" y="100" className="diag-sub">60s Window · 15s Dedup</text>

        <path d="M270 82H294M288 77L294 82L288 87" className="diag-arrow" />
        <path d="M270 82H292" className="diag-flow-stream" />

        <rect x="298" y="46" width="108" height="72" rx="2" className="diag-node diag-node--anchor" />
        <text x="308" y="66" className="diag-kicker diag-kicker--inv">CORRELATE</text>
        <text x="308" y="84" className="diag-title diag-title--inv">MITRE Alerts</text>
        <text x="308" y="100" className="diag-sub diag-sub--inv">15m Incident Graph</text>

        <text x="14" y="140" className="diag-foot">Explanatory diagram · Phases 3–4 SOAR &amp; AI Gateway are simulated previews</text>
      </svg>
    );
  }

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

  return (
    <svg
      className="card-diagram"
      viewBox="0 0 420 156"
      role="img"
      aria-label={`Conceptual ML architecture diagram for ${title}: 8 Domain Risk Features scored by 3 Scikit-learn models alongside additive logit attribution, PSI/KS drift checks, and grounded analyst retrieval.`}
    >
      <rect x="1" y="1" width="418" height="154" rx="2" className="diag-frame" />
      <text x="14" y="22" className="diag-label">CONCEPTUAL ML PIPELINE // SYNTHETIC DATA</text>
      <line x1="14" y1="30" x2="406" y2="30" className="diag-rule" />

      <rect x="14" y="46" width="108" height="72" rx="2" className="diag-node" />
      <text x="24" y="66" className="diag-kicker">FEATURES</text>
      <text x="24" y="84" className="diag-title">8 Risk Signals</text>
      <text x="24" y="100" className="diag-sub">1,400 Synthetic Rows</text>

      <path d="M124 82H144M138 77L144 82L138 87" className="diag-arrow" />
      <path d="M124 82H142" className="diag-flow-stream" />

      <rect x="148" y="46" width="122" height="72" rx="2" className="diag-node diag-node--anchor" />
      <text x="158" y="66" className="diag-kicker diag-kicker--inv">ML ENGINE</text>
      <text x="158" y="84" className="diag-title diag-title--inv">Logit · GBDT · RF</text>
      <text x="158" y="100" className="diag-sub diag-sub--inv">Attribution &amp; PSI/KS</text>

      <path d="M272 82H292M286 77L292 82L286 87" className="diag-arrow" />
      <path d="M272 82H290" className="diag-flow-stream" />

      <rect x="296" y="46" width="110" height="72" rx="2" className="diag-node diag-node--accent" />
      <text x="306" y="66" className="diag-kicker">TERMINAL</text>
      <text x="306" y="84" className="diag-title">7 React Views</text>
      <text x="306" y="100" className="diag-sub">Grounded Analyst</text>

      <text x="14" y="140" className="diag-foot">Explanatory diagram · Trained &amp; evaluated on synthetic seeded scenarios</text>
    </svg>
  );
}
