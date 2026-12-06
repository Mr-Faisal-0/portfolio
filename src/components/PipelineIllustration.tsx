import type { CSSProperties } from 'react';

const signalPoints = [
  { x: 42, y: 122, r: 2.6, key: false },
  { x: 64, y: 102, r: 3.1, key: true },
  { x: 86, y: 156, r: 2.4, key: false },
  { x: 108, y: 118, r: 3.2, key: false },
  { x: 128, y: 144, r: 2.6, key: false },
  { x: 52, y: 176, r: 2.3, key: false },
  { x: 74, y: 204, r: 3.4, key: true },
  { x: 96, y: 186, r: 2.5, key: false },
  { x: 118, y: 222, r: 2.8, key: false },
  { x: 142, y: 196, r: 3.1, key: true },
  { x: 58, y: 244, r: 2.5, key: false },
  { x: 84, y: 266, r: 2.9, key: false },
  { x: 112, y: 254, r: 2.3, key: false },
  { x: 136, y: 274, r: 3.0, key: false },
];

const outcomeBars = [
  { labelWidth: 46, barHeight: 28, highlight: false },
  { labelWidth: 38, barHeight: 42, highlight: false },
  { labelWidth: 52, barHeight: 34, highlight: false },
  { labelWidth: 44, barHeight: 56, highlight: true },
];

/**
 * Original editorial vector diagram depicting:
 * RAW DATA -> INTELLIGENCE -> USEFUL OUTCOME
 * Draws once when reduced motion is disabled; renders statically otherwise.
 */
export function PipelineIllustration() {
  return (
    <svg
      className="pipeline-svg"
      viewBox="0 0 640 360"
      role="img"
      aria-label="Conceptual architectural diagram: Stage 01 raw data signals flow into Stage 02 feature extraction and threshold intelligence, producing Stage 03 structured software outcomes."
    >
      {/* Subtle architectural baseline rules */}
      <line x1="20" y1="36" x2="620" y2="36" className="svg-rule" />
      <line x1="20" y1="324" x2="620" y2="324" className="svg-rule" />

      {/* Stage 01: RAW DATA */}
      <g className="svg-stage">
        <text x="24" y="24" className="svg-mono-label">01 / RAW DATA</text>
        <rect x="20" y="52" width="152" height="256" rx="3" className="svg-panel" />
        {/* Coordinate grid lines */}
        <path
          d="M36 96H156M36 144H156M36 192H156M36 240H156M36 288H156"
          className="svg-grid-line"
        />
        <path
          d="M56 74V294M96 74V294M136 74V294"
          className="svg-grid-line"
        />
        {/* Structured signal observations */}
        {signalPoints.map((pt, index) => (
          <circle
            key={`${pt.x}-${pt.y}`}
            cx={pt.x}
            cy={pt.y}
            r={pt.r}
            className={pt.key ? 'svg-dot svg-dot--accent' : 'svg-dot'}
            style={{ '--step': index } as CSSProperties}
          />
        ))}
        {/* Feature vector brackets */}
        <path d="M36 76H44M36 76V84M156 76H148M156 76V84" className="svg-bracket" />
      </g>

      {/* Connector 01 -> 02 */}
      <g className="svg-connector">
        <path d="M178 180H218" className="svg-flow-line" pathLength={1} />
        <path d="M178 180H218" className="svg-signal-stream" />
        <path d="M211 174L219 180L211 186" className="svg-arrow-head" />
      </g>

      {/* Stage 02: INTELLIGENCE */}
      <g className="svg-stage">
        <text x="228" y="24" className="svg-mono-label">02 / INTELLIGENCE</text>
        <rect x="226" y="52" width="188" height="256" rx="3" className="svg-panel" />

        {/* Feature extraction horizontal channels */}
        <path
          d="M244 102H396M244 146H396M244 190H396M244 234H396M244 278H396"
          className="svg-grid-line"
        />
        {/* Calibrated threshold line */}
        <line x1="244" y1="146" x2="396" y2="146" className="svg-threshold" />
        <text x="342" y="138" className="svg-mono-micro">THRESHOLD</text>

        {/* Transformation curve */}
        <path
          d="M244 272 C276 266, 294 226, 320 182 S368 104, 396 88"
          className="svg-curve"
          pathLength={1}
        />
        <path
          d="M244 272 C276 266, 294 226, 320 182 S368 104, 396 88"
          className="svg-curve-stream"
        />

        {/* Evaluation nodes */}
        <circle cx="244" cy="272" r="4.2" className="svg-node" />
        <circle cx="320" cy="182" r="4.2" className="svg-node" />
        <circle cx="354" cy="128" r="4.2" className="svg-node" />
        <circle cx="396" cy="88" r="9" className="svg-pulse-ring" />
        <circle cx="396" cy="88" r="5.5" className="svg-node svg-node--accent" />
      </g>

      {/* Connector 02 -> 03 */}
      <g className="svg-connector">
        <path d="M420 180H460" className="svg-flow-line" pathLength={1} />
        <path d="M420 180H460" className="svg-signal-stream" />
        <path d="M453 174L461 180L453 186" className="svg-arrow-head" />
      </g>

      {/* Stage 03: USEFUL OUTCOME */}
      <g className="svg-stage">
        <text x="470" y="24" className="svg-mono-label">03 / USEFUL OUTCOME</text>
        <rect x="468" y="52" width="152" height="256" rx="3" className="svg-panel svg-panel--elevated" />

        {/* Verified status badge */}
        <circle cx="496" cy="88" r="11" className="svg-badge-ring" />
        <path d="M491 88.5L494.5 92L501.5 84.5" className="svg-check-stroke" pathLength={1} />
        <rect x="518" y="81" width="78" height="6" rx="1" className="svg-ink-bar" />
        <rect x="518" y="93" width="52" height="4" rx="1" className="svg-muted-bar" />

        {/* Structured summary rows */}
        <line x1="484" y1="120" x2="604" y2="120" className="svg-rule" />
        <rect x="484" y="136" width="112" height="5" rx="1" className="svg-ink-bar" />
        <rect x="484" y="150" width="88" height="5" rx="1" className="svg-muted-bar" />
        <rect x="484" y="164" width="98" height="5" rx="1" className="svg-muted-bar" />

        {/* Output decision chart panel */}
        <rect x="484" y="192" width="120" height="96" rx="2" className="svg-inset" />
        {outcomeBars.map((bar, idx) => (
          <g key={idx}>
            <rect
              x={498 + idx * 24}
              y={272 - bar.barHeight}
              width="14"
              height={bar.barHeight}
              rx="1"
              className={bar.highlight ? 'svg-out-bar svg-out-bar--accent' : 'svg-out-bar'}
            />
          </g>
        ))}
        <line x1="494" y1="274" x2="594" y2="274" className="svg-rule" />
      </g>
    </svg>
  );
}
