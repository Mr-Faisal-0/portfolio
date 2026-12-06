import type { CSSProperties } from 'react';
import { portfolio } from '../data/portfolio';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';
import { sectionVisibility, visibleApproach } from '../lib/content';
import { SectionHead } from './SectionHead';

export function Approach() {
  const { ref, revealed } = useIntersectionReveal<HTMLElement>();

  if (!sectionVisibility.approach) return null;

  return (
    <section
      id="approach"
      ref={ref}
      className={`section${revealed ? ' is-revealed' : ''}`}
      aria-labelledby="approach-title"
    >
      <div className="wrap">
        <SectionHead id="approach" text={portfolio.text.approach} />

        <ol className="approach-grid">
          {visibleApproach.map((step, index) => (
            <li
              key={step.number}
              className="approach-step glass-surface reveal-stagger"
              data-tilt=""
              data-tilt-max="4.5"
              style={{ '--stagger-idx': Math.min(index, 5) } as CSSProperties}
            >
              <div className="approach-step__head">
                <span className="approach-step__num" aria-hidden="true">
                  {step.number}
                </span>
                <span className="approach-step__rule" aria-hidden="true" />
              </div>

              <h3 className="approach-step__title">{step.title}</h3>
              <p className="approach-step__summary">{step.summary}</p>

              <div className="approach-step__grounding">
                <span className="mono-label">{step.projectLinkLabel}</span>
                <p>{step.projectEvidence}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
