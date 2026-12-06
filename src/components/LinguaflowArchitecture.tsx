/**
 * Explanatory architecture diagram for LINGUAFLOW derived directly from
 * `packages/*`, `apps/web/src/workers/ai.worker.ts`, and `apps/android/.../linguaflow_jni.cpp`.
 * Explicitly labeled as a conceptual system diagram, not a live screenshot.
 */
export function LinguaflowArchitecture() {
  return (
    <figure className="arch-figure">
      <svg
        className="arch-svg"
        viewBox="0 0 820 330"
        role="img"
        aria-label="Explanatory architecture diagram for LINGUAFLOW: Media and Live Audio extract to 16 kHz mono PCM, pass through Silero VAD and the 47-language commercial-safe Router, branch into On-Device Whisper ASR plus NMT (WebGPU/WASM or Android ONNX/JNI) and IndexedDB/Room Translation Memory plus Glossary protection, and stream into the 47-language Subtitle Studio with SRT, WebVTT, and ASS export."
      >
        <defs>
          <marker
            id="lf-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 9 5 L 1 9 z" className="arch-arrow-fill" />
          </marker>
        </defs>

        {/* Top header bar */}
        <text x="16" y="22" className="arch-mono-kicker">
          EXPLANATORY SYSTEM ARCHITECTURE — LINGUAFLOW (SOURCE-VERIFIED)
        </text>
        <line x1="16" y1="32" x2="804" y2="32" className="arch-rule" />

        {/* Node 1: Media & PCM Extraction */}
        <g>
          <rect x="16" y="106" width="140" height="114" rx="3" className="arch-box" />
          <text x="28" y="130" className="arch-mono-step">01 / INGEST</text>
          <text x="28" y="152" className="arch-title">Media &amp; Audio</text>
          <text x="28" y="172" className="arch-sub">MP4 · MKV · Mic / Tab</text>
          <text x="28" y="188" className="arch-sub">Web Audio / FFmpeg</text>
          <text x="28" y="204" className="arch-sub">16 kHz Mono · C++ JNI</text>
        </g>

        <line
          x1="156"
          y1="163"
          x2="186"
          y2="163"
          className="arch-line arch-line--animated"
          pathLength={1}
          markerEnd="url(#lf-arrow)"
        />
        <line x1="156" y1="163" x2="184" y2="163" className="arch-flow-stream" />

        {/* Node 2: VAD & Language Router */}
        <g>
          <rect x="190" y="96" width="148" height="134" rx="3" className="arch-box" />
          <text x="202" y="120" className="arch-mono-step">02 / GATE &amp; ROUTE</text>
          <text x="202" y="142" className="arch-title">VAD &amp; Router</text>
          <text x="202" y="164" className="arch-sub">Silero VAD v5 (20–30s)</text>
          <text x="202" y="182" className="arch-sub">47 Languages (incl. RTL)</text>
          <text x="202" y="200" className="arch-sub">CC-BY-NC Opt-In Guard</text>
          <text x="202" y="216" className="arch-sub">SHA-256 Model Verify</text>
        </g>

        {/* Branching Arrows */}
        <path
          d="M 338 136 L 372 96"
          className="arch-line arch-line--animated"
          pathLength={1}
          markerEnd="url(#lf-arrow)"
        />
        <path d="M 338 136 L 370 98" className="arch-flow-stream" />
        <path
          d="M 338 190 L 372 232"
          className="arch-line arch-line--animated"
          pathLength={1}
          markerEnd="url(#lf-arrow)"
        />
        <path d="M 338 190 L 370 230" className="arch-flow-stream" />

        {/* Branch A: Local AI Workers / ONNX Runtime */}
        <g>
          <rect x="376" y="46" width="186" height="106" rx="3" className="arch-box arch-box--accent" />
          <text x="388" y="68" className="arch-mono-step">03A / LOCAL AI RUNTIME</text>
          <text x="388" y="90" className="arch-title">Whisper + NMT</text>
          <text x="388" y="110" className="arch-sub">WebGPU / WASM Workers</text>
          <text x="388" y="126" className="arch-sub">OPUS-MT · M2M-100 · NLLB</text>
          <text x="388" y="142" className="arch-sub">Android ONNX + NNAPI</text>
        </g>

        {/* Branch B: Translation Memory & Glossary */}
        <g>
          <rect x="376" y="176" width="186" height="114" rx="3" className="arch-box" />
          <text x="388" y="198" className="arch-mono-step">03B / MEMORY &amp; PRIVACY</text>
          <text x="388" y="220" className="arch-title">TM &amp; Glossary Core</text>
          <text x="388" y="240" className="arch-sub">Entity &amp; Term Masking</text>
          <text x="388" y="256" className="arch-sub">IndexedDB / Room Cache</text>
          <text x="388" y="272" className="arch-sub">Strict Offline Mode</text>
        </g>

        {/* Merge Arrows */}
        <path
          d="M 562 96 L 594 140"
          className="arch-line arch-line--animated"
          pathLength={1}
          markerEnd="url(#lf-arrow)"
        />
        <path d="M 562 96 L 592 138" className="arch-flow-stream" />
        <path
          d="M 562 232 L 594 188"
          className="arch-line arch-line--animated"
          pathLength={1}
          markerEnd="url(#lf-arrow)"
        />
        <path d="M 562 232 L 592 190" className="arch-flow-stream" />

        {/* Node 4: Subtitle Studio & Export */}
        <g>
          <rect x="598" y="76" width="206" height="178" rx="3" className="arch-box arch-box--anchor" />
          <text x="612" y="100" className="arch-mono-step arch-mono-step--inv">04 / SYNC &amp; EXPORT</text>
          <text x="612" y="124" className="arch-title arch-title--inv">Subtitle Studio</text>
          <text x="612" y="144" className="arch-sub arch-sub--inv">Dual-Language Overlay</text>
          <line x1="612" y1="158" x2="790" y2="158" className="arch-rule-inv" />
          <text x="612" y="180" className="arch-title arch-title--inv">21 Cataloged Models</text>
          <text x="612" y="200" className="arch-sub arch-sub--inv">SRT · WebVTT · ASS Export</text>
          <text x="612" y="216" className="arch-sub arch-sub--inv">CPS &amp; Line Diagnostics</text>
          <text x="612" y="232" className="arch-sub arch-sub--inv">Live Mic &amp; Tab Captions</text>
        </g>

        {/* Bottom footnote inside diagram */}
        <text x="16" y="318" className="arch-mono-note">
          Note: Web Studio runs client-side on GitHub Pages via Transformers.js Web Workers; Android source builds native ONNX Runtime + C++ JNI.
        </text>
      </svg>
      <figcaption className="arch-caption">
        Explanatory architecture diagram (not a live application screenshot) — verified against{' '}
        <code>packages/*</code>, <code>apps/web/src/workers/ai.worker.ts</code>, and{' '}
        <code>linguaflow_jni.cpp</code>.
      </figcaption>
    </figure>
  );
}
