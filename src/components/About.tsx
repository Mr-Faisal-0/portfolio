import type { CSSProperties } from 'react';
import { portfolio } from '../data/portfolio';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';
import { sectionVisibility, visibleAboutParagraphs } from '../lib/content';
import { SectionHead } from './SectionHead';

export function About() {
  const { ref, revealed } = useIntersectionReveal<HTMLElement>();
  const { about, person, education } = portfolio;

  if (!sectionVisibility.about) return null;

  return (
    <section
      id="about"
      ref={ref}
      className={`section section--tint${revealed ? ' is-revealed' : ''}`}
      aria-labelledby="about-title"
    >
      <div className="wrap">
        <SectionHead id="about" text={portfolio.text.about} />

        <div className="about-layout">
          <div className="about-prose reveal-stagger" style={{ '--stagger-idx': 0 } as CSSProperties}>
            {visibleAboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <aside
            className="about-rail glass-surface reveal-stagger"
            data-tilt=""
            data-tilt-max="4"
            style={{ '--stagger-idx': 1 } as CSSProperties}
            aria-label="Profile overview"
          >
            <dl className="about-facts">
              <div>
                <dt>Positioning</dt>
                <dd>{person.role} (Entry-Level)</dd>
              </div>
              <div>
                <dt>Degree</dt>
                <dd>
                  {education.degree} ({education.dates})
                </dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>
                  {person.location} · {person.timezone}
                </dd>
              </div>
              {about.focusAreas.length > 0 ? (
                <div>
                  <dt>Focus Areas</dt>
                  <dd>
                    <ul className="about-focus-list">
                      {about.focusAreas.map((area) => (
                        <li key={area}>{area}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ) : null}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
