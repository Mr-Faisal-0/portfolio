import type { CSSProperties } from 'react';
import { portfolio } from '../data/portfolio';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';
import { sectionVisibility, visibleSkills } from '../lib/content';
import { SectionHead } from './SectionHead';

export function Skills() {
  const { ref, revealed } = useIntersectionReveal<HTMLElement>();

  if (!sectionVisibility.skills) return null;

  return (
    <section
      id="skills"
      ref={ref}
      className={`section${revealed ? ' is-revealed' : ''}`}
      aria-labelledby="skills-title"
    >
      <div className="wrap">
        <SectionHead id="skills" text={portfolio.text.skills} />

        <div className="skills-ledger">
          {visibleSkills.map((group, index) => (
            <section
              key={group.id}
              className="skill-category glass-surface reveal-stagger"
              data-tilt=""
              data-tilt-max="4"
              style={{ '--stagger-idx': Math.min(index, 5) } as CSSProperties}
              aria-labelledby={`skill-cat-${group.id}`}
            >
              <h3 id={`skill-cat-${group.id}`} className="skill-category__title">
                {group.category}
              </h3>
              <ul className="skill-category__items">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
