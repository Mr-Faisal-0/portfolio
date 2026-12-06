import type { CSSProperties } from 'react';
import { portfolio } from '../data/portfolio';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';
import { educationMilestones, sectionVisibility } from '../lib/content';
import { SectionHead } from './SectionHead';

export function Education() {
  const { ref, revealed } = useIntersectionReveal<HTMLElement>();
  const { education } = portfolio;

  if (!sectionVisibility.education) return null;

  return (
    <section
      id="education"
      ref={ref}
      className={`section section--tint${revealed ? ' is-revealed' : ''}`}
      aria-labelledby="education-title"
    >
      <div className="wrap">
        <SectionHead id="education" text={portfolio.text.education} />

        <div className="education-layout">
          <article
            className="degree-card glass-surface reveal-stagger"
            data-tilt=""
            data-tilt-max="4"
            style={{ '--stagger-idx': 0 } as CSSProperties}
            aria-label="Undergraduate degree details"
          >
            <div className="degree-card__top">
              <span className="badge badge--accent">{education.status}</span>
              <span className="mono-label">{education.dates}</span>
            </div>

            <h3 className="degree-card__title">{education.degree}</h3>
            <p className="degree-card__inst">
              <strong>{education.institution}</strong>
              {education.institutionNote ? (
                <span className="degree-card__inst-note"> · {education.institutionNote}</span>
              ) : null}
            </p>
            <p className="degree-card__uni">{education.university}</p>

            <dl className="degree-card__facts">
              <div>
                <dt>Status</dt>
                <dd>Currently Pursuing ({education.dates})</dd>
              </div>
              <div>
                <dt>CGPA</dt>
                <dd>{education.cgpa}</dd>
              </div>
            </dl>
          </article>

          <div className="milestones-col reveal-stagger" style={{ '--stagger-idx': 1 } as CSSProperties}>
            <h3 className="mono-heading">Education &amp; Milestones Ledger</h3>
            <ol className="milestone-list">
              {educationMilestones.map((item, index) => (
                <li
                  key={item.id}
                  className="milestone-item reveal-stagger"
                  style={{ '--stagger-idx': Math.min(index, 5) } as CSSProperties}
                >
                  <span className="milestone-item__date">{item.date}</span>
                  <div className="milestone-item__content">
                    <span className="milestone-item__kind">{item.kind}</span>
                    <p className="milestone-item__title">{item.title}</p>
                    <p className="milestone-item__sub">{item.subtitle}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
