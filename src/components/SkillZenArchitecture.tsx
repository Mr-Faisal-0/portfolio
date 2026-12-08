/**
 * Explanatory architecture diagram for SkillZen AI derived directly from
 * `app/ai_engine.py`, `app/ai_engine_advanced.py`, and `app/routes.py`.
 * Explicitly labeled as a conceptual system diagram, not a live screenshot.
 */
export function SkillZenArchitecture() {
  return (
    <figure className="arch-figure">
      <svg
        className="arch-svg"
        viewBox="0 0 820 330"
        role="img"
        aria-label="Explanatory architecture diagram for SkillZen AI v2.0: Student Profile enters Eligibility Gate, branches into TF-IDF Cosine Similarity (35%) and Traditional Weighted Scoring (65% — 40% Tech Skills, 30% CGPA, 20% Languages, 10% Non-Tech), combines in Hybrid Ranker, and outputs Internship Recommendations and Skill Gap Analysis."
      >
        <defs>
          <marker
            id="sz-arrow"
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
          EXPLANATORY SYSTEM ARCHITECTURE — SKILLZEN AI (SOURCE-VERIFIED)
        </text>
        <line x1="16" y1="32" x2="804" y2="32" className="arch-rule" />

        {/* Node 1: Student Profile */}
        <g>
          <rect x="16" y="112" width="136" height="106" rx="3" className="arch-box" />
          <text x="28" y="136" className="arch-mono-step">01 / INPUT</text>
          <text x="28" y="158" className="arch-title">Student Profile</text>
          <text x="28" y="178" className="arch-sub">CGPA &amp; SGPA</text>
          <text x="28" y="194" className="arch-sub">Tech &amp; Soft Skills</text>
          <text x="28" y="210" className="arch-sub">Languages</text>
        </g>

        <line
          x1="152"
          y1="165"
          x2="184"
          y2="165"
          className="arch-line arch-line--animated"
          pathLength={1}
          markerEnd="url(#sz-arrow)"
        />
        <line x1="152" y1="165" x2="182" y2="165" className="arch-flow-stream" />

        {/* Node 2: Feature Extraction & Gate */}
        <g>
          <rect x="188" y="102" width="144" height="126" rx="3" className="arch-box" />
          <text x="200" y="126" className="arch-mono-step">02 / PREPROCESS</text>
          <text x="200" y="148" className="arch-title">Feature &amp; Gate</text>
          <text x="200" y="170" className="arch-sub">CGPA &ge; min_cgpa</text>
          <text x="200" y="188" className="arch-sub">SGPA &ge; min_sgpa</text>
          <text x="200" y="206" className="arch-sub">Synonym Canonicalize</text>
        </g>

        {/* Branching Arrows to Dual Scorers */}
        <path
          d="M 332 138 L 368 96"
          className="arch-line arch-line--animated"
          pathLength={1}
          markerEnd="url(#sz-arrow)"
        />
        <path d="M 332 138 L 366 98" className="arch-flow-stream" />
        <path
          d="M 332 192 L 368 234"
          className="arch-line arch-line--animated"
          pathLength={1}
          markerEnd="url(#sz-arrow)"
        />
        <path d="M 332 192 L 366 232" className="arch-flow-stream" />

        {/* Branch A: TF-IDF + Cosine Similarity */}
        <g>
          <rect x="372" y="48" width="186" height="96" rx="3" className="arch-box arch-box--accent" />
          <text x="384" y="70" className="arch-mono-step">03A / SEMANTIC (35%)</text>
          <text x="384" y="92" className="arch-title">TF-IDF &amp; Cosine Sim</text>
          <text x="384" y="112" className="arch-sub">TfidfVectorizer (sklearn)</text>
          <text x="384" y="128" className="arch-sub">cosine_similarity &times; 0.35</text>
        </g>

        {/* Branch B: Traditional Weighted Scoring */}
        <g>
          <rect x="372" y="178" width="186" height="120" rx="3" className="arch-box" />
          <text x="384" y="200" className="arch-mono-step">03B / WEIGHTED (65%)</text>
          <text x="384" y="222" className="arch-title">Component Rubric</text>
          <text x="384" y="242" className="arch-sub">Tech Overlap: 40%</text>
          <text x="384" y="258" className="arch-sub">Normalized CGPA: 30%</text>
          <text x="384" y="274" className="arch-sub">Languages: 20% &middot; Soft: 10%</text>
        </g>

        {/* Merge Arrows to Hybrid Ranker */}
        <path
          d="M 558 96 L 592 142"
          className="arch-line arch-line--animated"
          pathLength={1}
          markerEnd="url(#sz-arrow)"
        />
        <path d="M 558 96 L 590 140" className="arch-flow-stream" />
        <path
          d="M 558 234 L 592 188"
          className="arch-line arch-line--animated"
          pathLength={1}
          markerEnd="url(#sz-arrow)"
        />
        <path d="M 558 234 L 590 190" className="arch-flow-stream" />

        {/* Node 4: Hybrid Ranking & Outputs */}
        <g>
          <rect x="596" y="76" width="208" height="178" rx="3" className="arch-box arch-box--anchor" />
          <text x="610" y="100" className="arch-mono-step arch-mono-step--inv">04 / RANK &amp; ADVISE</text>
          <text x="610" y="124" className="arch-title arch-title--inv">Ranked Matches</text>
          <text x="610" y="144" className="arch-sub arch-sub--inv">Sorted VTU Company List</text>
          <line x1="610" y1="158" x2="790" y2="158" className="arch-rule-inv" />
          <text x="610" y="180" className="arch-title arch-title--inv">Skill Gap Analysis</text>
          <text x="610" y="200" className="arch-sub arch-sub--inv">CRITICAL: CGPA deficit</text>
          <text x="610" y="216" className="arch-sub arch-sub--inv">HIGH: Missing tech skills</text>
          <text x="610" y="232" className="arch-sub arch-sub--inv">MED/LOW: Lang &amp; soft gaps</text>
        </g>

        {/* Bottom footnote inside diagram */}
        <text x="16" y="318" className="arch-mono-note">
          Note: AdvancedAI defaults to TF-IDF cosine + traditional rubric (use_bert=False); SkillZenAI uses the 40/30/20/10 rubric directly.
        </text>
      </svg>
      <figcaption className="arch-caption">
        Explanatory architecture diagram (not a live application screenshot) — verified against{' '}
        <code>app/ai_engine.py</code> and <code>app/ai_engine_advanced.py</code>.
      </figcaption>
    </figure>
  );
}
