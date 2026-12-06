import type { CSSProperties } from 'react';
import { portfolio } from '../data/portfolio';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';
import { sectionVisibility, visibleExperience } from '../lib/content';
import { SectionHead } from './SectionHead';

export function Experience() {
  const { ref, revealed } = useIntersectionReveal<HTMLElement>();

  // Section and nav item remain hidden when no verified experience entries exist.
  if (!sectionVisibility.experience) return null;

  return (
    <section
      id="experience"
      ref={ref}
      className={`section${revealed ? ' is-revealed' : ''}`}
      aria-labelledby="experience-title"
    >
      <div className="wrap">
        <SectionHead id="experience" text={portfolio.text.experience} />

        <ol className="exp-timeline">
          {visibleExperience.map((entry, index) => (
            <li
              key={entry.id}
              className="exp-item reveal-stagger"
              style={{ '--stagger-idx': Math.min(index, 5) } as CSSProperties}
            >
              <div className="exp-item__dates">
                <span>
                  {entry.start} — {entry.end?.trim() ? entry.end : 'Present'}
                </span>
                {entry.location ? <span className="exp-item__loc">{entry.location}</span> : null}
              </div>

              <div className="exp-item__body">
                <h3 className="exp-item__title">{entry.title}</h3>
                <p className="exp-item__org">{entry.organization}</p>
                {entry.highlights.length > 0 ? (
                  <ul className="editorial-list">
                    {entry.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
