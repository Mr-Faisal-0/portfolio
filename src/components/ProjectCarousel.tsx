import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { Project } from '../data/types';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { CaseStudyDrawer } from './CaseStudyDrawer';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';
import { ProjectCard } from './ProjectCard';

export function ProjectCarousel({ projects }: { projects: Project[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reducedMotion = useReducedMotion();

  const total = projects.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track || total === 0) return;

    let rafId: number | null = null;

    const syncActiveSlide = () => {
      rafId = null;
      const trackRect = track.getBoundingClientRect();
      const trackCenter = trackRect.left + trackRect.width / 2;
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;

      slideRefs.current.forEach((slide, idx) => {
        if (!slide) return;
        const rect = slide.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        const dist = Math.abs(center - trackCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(syncActiveSlide);
      }
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [total]);

  const goToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(total - 1, index));
    setActiveIndex(clamped);
    const slide = slideRefs.current[clamped];
    const track = trackRef.current;
    if (!slide || !track) return;

    track.scrollTo({
      left: slide.offsetLeft,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToIndex(activeIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToIndex(activeIndex - 1);
    }
  };

  if (total === 0) return null;

  return (
    <div
      className="carousel-section"
      role="region"
      aria-roledescription="carousel"
      aria-label="Additional engineering projects"
    >
      {/* Controls kept cleanly outside clickable ProjectCard boundaries */}
      <div className="carousel-toolbar">
        <div className="carousel-toolbar__title">
          <span className="mono-label">ADDITIONAL SYSTEMS</span>
          <p className="carousel-toolbar__hint">
            Browse projects with arrows, swipe, or keyboard ← / → keys on controls.
          </p>
        </div>

        <div className="carousel-controls">
          <span className="carousel-position" aria-live="polite" aria-atomic="true">
            {activeIndex + 1} of {total}
          </span>

          <div className="carousel-buttons">
            <button
              type="button"
              className="carousel-btn"
              aria-label={`Previous project (${activeIndex === 0 ? 'at start' : `go to ${activeIndex} of ${total}`})`}
              disabled={activeIndex === 0}
              onClick={() => goToIndex(activeIndex - 1)}
              onKeyDown={handleKeyDown}
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              className="carousel-btn"
              aria-label={`Next project (${activeIndex === total - 1 ? 'at end' : `go to ${activeIndex + 2} of ${total}`})`}
              disabled={activeIndex === total - 1}
              onClick={() => goToIndex(activeIndex + 1)}
              onKeyDown={handleKeyDown}
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>
      </div>

      {/* Scroll-snap track */}
      <div ref={trackRef} className="carousel-track">
        {projects.map((project, idx) => (
          <div
            key={project.id}
            ref={(el) => {
              slideRefs.current[idx] = el;
            }}
            className="carousel-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} of ${total}: ${project.title}`}
          >
            <ProjectCard
              project={project}
              indexLabel={String(idx + 2).padStart(2, '0')}
            />
            <CaseStudyDrawer
              project={project}
              label={`Inspect ${project.title} case study (01–05)`}
            />
          </div>
        ))}
      </div>

      {/* Accessible pagination dots outside cards */}
      <div className="carousel-dots" role="group" aria-label="Select project slide">
        {projects.map((project, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={project.id}
              type="button"
              aria-pressed={isCurrent}
              aria-label={`Show ${project.title} (${idx + 1} of ${total})`}
              className={`carousel-dot${isCurrent ? ' is-active' : ''}`}
              onClick={() => goToIndex(idx)}
              onKeyDown={handleKeyDown}
            />
          );
        })}
      </div>
    </div>
  );
}
