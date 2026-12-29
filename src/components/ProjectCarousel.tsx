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

    let centers: number[] = [];
    let halfWidth = track.clientWidth / 2;
    let rafId: number | null = null;

    const measure = () => {
      halfWidth = track.clientWidth / 2;
      centers = slideRefs.current.map((s) => (s ? s.offsetLeft + s.offsetWidth / 2 : 0));
    };

    const sync = () => {
      rafId = null;
      if (!centers.length) measure();
      const targetCenter = track.scrollLeft + halfWidth;
      let closest = 0;
      let minDist = Number.POSITIVE_INFINITY;
      for (let i = 0; i < centers.length; i++) {
        const d = Math.abs(centers[i] - targetCenter);
        if (d < minDist) {
          minDist = d;
          closest = i;
        }
      }
      setActiveIndex((prev) => (prev === closest ? prev : closest));
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(sync);
    };

    measure();
    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [total]);

  const goToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(total - 1, index));
    setActiveIndex(clamped);
    const slide = slideRefs.current[clamped];
    const track = trackRef.current;
    if (slide && track) track.scrollTo({ left: slide.offsetLeft, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goToIndex(activeIndex + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); goToIndex(activeIndex - 1); }
  };

  if (total === 0) return null;

  return (
    <div className="carousel-section" role="region" aria-roledescription="carousel" aria-label="Additional engineering projects">
      <div className="carousel-toolbar">
        <div className="carousel-toolbar__title">
          <span className="mono-label">ADDITIONAL SYSTEMS</span>
          <p className="carousel-toolbar__hint">Browse projects with arrows, swipe, or keyboard ← / → keys on controls.</p>
        </div>
        <div className="carousel-controls">
          <span className="carousel-position" aria-live="polite" aria-atomic="true">{activeIndex + 1} of {total}</span>
          <div className="carousel-buttons">
            <button
              type="button"
              className="carousel-btn"
              aria-label={`Previous project (${activeIndex === 0 ? 'at start' : `go to ${activeIndex} of ${total}`})`}
              disabled={activeIndex === 0}
              onClick={() => goToIndex(activeIndex - 1)}
              onKeyDown={handleKeyDown}
            ><ChevronLeftIcon /></button>
            <button
              type="button"
              className="carousel-btn"
              aria-label={`Next project (${activeIndex === total - 1 ? 'at end' : `go to ${activeIndex + 2} of ${total}`})`}
              disabled={activeIndex === total - 1}
              onClick={() => goToIndex(activeIndex + 1)}
              onKeyDown={handleKeyDown}
            ><ChevronRightIcon /></button>
          </div>
        </div>
      </div>

      <div ref={trackRef} className="carousel-track">
        {projects.map((project, idx) => (
          <div
            key={project.id}
            ref={(el) => { slideRefs.current[idx] = el; }}
            className="carousel-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} of ${total}: ${project.title}`}
          >
            <ProjectCard project={project} indexLabel={String(idx + 2).padStart(2, '0')} />
            <CaseStudyDrawer project={project} label={`Inspect ${project.title} case study (01–05)`} />
          </div>
        ))}
      </div>

      <div className="carousel-dots" role="group" aria-label="Select project slide">
        {projects.map((project, idx) => {
          const current = idx === activeIndex;
          return (
            <button
              key={project.id}
              type="button"
              aria-pressed={current}
              aria-label={`Show ${project.title} (${idx + 1} of ${total})`}
              className={`carousel-dot${current ? ' is-active' : ''}`}
              onClick={() => goToIndex(idx)}
              onKeyDown={handleKeyDown}
            />
          );
        })}
      </div>
    </div>
  );
}
