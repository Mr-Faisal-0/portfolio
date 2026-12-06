import type { CSSProperties } from 'react';
import { portfolio } from '../data/portfolio';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';
import { featuredProject, secondaryProjects, sectionVisibility } from '../lib/content';
import { FeaturedCaseStudy } from './FeaturedCaseStudy';
import { ProjectCarousel } from './ProjectCarousel';
import { SectionHead } from './SectionHead';

export function Work() {
  const { ref, revealed } = useIntersectionReveal<HTMLElement>();

  if (!sectionVisibility.work) return null;

  return (
    <section
      id="work"
      ref={ref}
      className={`section${revealed ? ' is-revealed' : ''}`}
      aria-labelledby="work-title"
    >
      <div className="wrap">
        <SectionHead id="work" text={portfolio.text.work} />

        {featuredProject ? <FeaturedCaseStudy project={featuredProject} /> : null}

        {secondaryProjects.length > 0 ? (
          <div className="reveal-stagger" style={{ '--stagger-idx': 1 } as CSSProperties}>
            <ProjectCarousel projects={secondaryProjects} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
