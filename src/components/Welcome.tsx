import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { portfolio } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

/** Full-viewport editorial welcome layer with reversible scroll exit and off-screen inert guard. */
export function Welcome() {
  const { welcome, sections } = portfolio;
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [offScreen, setOffScreen] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!sections.welcome || !section || !stage) return;
    if (reducedMotion) {
      stage.style.setProperty('--welcome-progress', '0');
      return;
    }

    const nativeViewTimeline = typeof CSS !== 'undefined' && Boolean(CSS.supports?.('animation-timeline', 'view()'));
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const rect = section.getBoundingClientRect();
      if (!nativeViewTimeline) {
        const progress = Math.min(1, Math.max(0, -rect.top) / (Math.max(rect.height, 1) * 0.85));
        stage.style.setProperty('--welcome-progress', progress.toFixed(4));
      }
      const nowOff = rect.height > 0 && rect.bottom <= 4;
      setOffScreen((prev) => (prev === nowOff ? prev : nowOff));
    };

    const schedule = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, sections.welcome]);

  if (!sections.welcome) return null;

  return (
    <section
      id="top"
      ref={sectionRef}
      className={`welcome${reducedMotion ? ' welcome--static' : ''}`}
      data-spotlight="true"
      aria-label="Introduction"
      aria-hidden={offScreen || undefined}
      inert={offScreen ? true : undefined}
    >
      <div ref={stageRef} className="wrap welcome__stage" style={{ '--welcome-progress': 0 } as CSSProperties}>
        <div className="welcome__meta">
          <span className="welcome__rule" aria-hidden="true" />
          <p className="welcome__eyebrow">{welcome.eyebrow}</p>
          <p className="welcome__subtitle">{welcome.subtitle}</p>
        </div>
        <p className="welcome__display" aria-hidden={offScreen || undefined}>{welcome.displayWord}</p>
        <div className="welcome__footer">
          <p className="welcome__phrase">{welcome.phrase}</p>
          <a className="welcome__cue" href="#hero">
            <span>{welcome.scrollCue}</span>
            <span className="welcome__cue-line" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
