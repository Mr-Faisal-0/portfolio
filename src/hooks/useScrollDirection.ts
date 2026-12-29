import { useEffect, useRef, useState } from 'react';

interface ScrollDirectionOptions {
  topOffsetFromAnchorId?: string;
  topThreshold?: number;
  downHysteresis?: number;
  upHysteresis?: number;
  pinned?: boolean;
}

export function useScrollDirection({
  topOffsetFromAnchorId = 'top',
  topThreshold = 140,
  downHysteresis = 32,
  upHysteresis = 18,
  pinned = false,
}: ScrollDirectionOptions = {}) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const stateRef = useRef({ y: 0, delta: 0, dir: null as 'up' | 'down' | null, hidden: false, scrolled: false, anchorH: 0 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const s = stateRef.current;
    s.y = Math.max(0, window.scrollY);
    let rafId: number | null = null;

    const measureAnchor = () => {
      const el = topOffsetFromAnchorId ? document.getElementById(topOffsetFromAnchorId) : null;
      s.anchorH = el ? el.offsetHeight : 0;
    };

    const update = () => {
      rafId = null;
      const y = Math.max(0, window.scrollY);
      const isScrolled = y > Math.max(24, s.anchorH);
      if (isScrolled !== s.scrolled) {
        s.scrolled = isScrolled;
        setScrolled(isScrolled);
      }

      if (pinned || y <= s.anchorH + topThreshold) {
        if (s.hidden) {
          s.hidden = false;
          setHidden(false);
        }
        s.y = y;
        s.delta = 0;
        s.dir = null;
        return;
      }

      const diff = y - s.y;
      s.y = y;
      if (Math.abs(diff) < 2) return;

      const dir = diff > 0 ? 'down' : 'up';
      s.delta = dir === s.dir ? s.delta + diff : diff;
      s.dir = dir;

      if (dir === 'down' && s.delta >= downHysteresis && !s.hidden) {
        s.hidden = true;
        setHidden(true);
      } else if (dir === 'up' && s.delta <= -upHysteresis && s.hidden) {
        s.hidden = false;
        setHidden(false);
      }
    };

    const schedule = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(update);
    };

    measureAnchor();
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measureAnchor, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measureAnchor);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [topOffsetFromAnchorId, topThreshold, downHysteresis, upHysteresis, pinned]);

  return { hidden: pinned ? false : hidden, scrolled };
}
