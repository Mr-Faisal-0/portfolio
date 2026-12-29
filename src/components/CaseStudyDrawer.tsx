import { useId, useState } from 'react';
import type { Project } from '../data/types';

export function CaseStudyDrawer({
  project,
  defaultOpen = false,
  label = 'Read 5-stage engineering breakdown',
}: {
  project: Project;
  defaultOpen?: boolean;
  label?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div className="case-drawer">
      <button
        type="button"
        className="case-drawer__trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((p) => !p)}
      >
        <span>{open ? 'Hide 5-stage engineering breakdown' : label}</span>
        <span className="case-drawer__state" aria-hidden="true">{open ? '−' : '+'}</span>
      </button>

      {open ? (
        <div id={panelId} className="case-drawer__panel">
          <div className="case-study-grid">
            <div className="case-block">
              <p className="case-block__index">01 — CONTEXT</p>
              <p className="case-block__body">{project.problem}</p>
            </div>
            <div className="case-block">
              <p className="case-block__index">02 — APPROACH</p>
              <p className="case-block__body">{project.approach}</p>
            </div>
            <div className="case-block">
              <p className="case-block__index">03 — ENGINEERING</p>
              <ul className="case-block__list">{project.engineering.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
            <div className="case-block">
              <p className="case-block__index">04 — IMPLEMENTATION</p>
              <ul className="case-block__list">{project.implementation.map((i) => <li key={i}>{i}</li>)}</ul>
              {project.decisions.length > 0 ? (
                <div className="case-decisions">
                  <p className="case-decisions__label">Key Engineering Decisions</p>
                  <ul className="case-block__list">{project.decisions.map((d) => <li key={d}>{d}</li>)}</ul>
                </div>
              ) : null}
            </div>
            <div className="case-block case-block--full">
              <p className="case-block__index">05 — OUTCOME &amp; EVIDENCE</p>
              <ul className="case-block__list">{project.outcome.map((i) => <li key={i}>{i}</li>)}</ul>
              {project.scopeNote ? <p className="case-block__note">{project.scopeNote}</p> : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
