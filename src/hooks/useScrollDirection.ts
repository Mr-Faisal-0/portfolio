import { useEffect, useRef, useState } from 'react';

interface ScrollDirectionOptions {
  /** Additional scroll threshold past the Welcome section before hiding. */
  topOffsetFromAnchorId?: string;
  /** Scroll distance past anchor before header may hide. */
  topThreshold?: number;
  /** Minimum downward scroll distance before hiding to prevent jitter. */
  downHysteresis?: number;
  /** Minimum upward scroll distance before revealing to prevent jitter. */
  upHysteresis?: number;
  /** Disable hiding (e.g., when menu is open or focus is inside header). */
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
  const lastYRef = useRef(0);
  const deltaAccumRef = useRef(0);
  const lastDirRef = useRef<'up' | 'down' | null>(null);
  const hiddenRef = useRef(false);
  const scrolledRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    lastYRef.current = Math.max(0, window.scrollY);

    const update = () => {
      rafRef.current = null;
      const y = Math.max(0, window.scrollY);
      const welcomeEl = topOffsetFromAnchorId
        ? document.getElementById(topOffsetFromAnchorId)
        : null;
      const anchorOffset = welcomeEl ? welcomeEl.offsetHeight : 0;
      const effectiveTopThreshold = anchorOffset + topThreshold;

      const isScrolled = y > Math.max(24, anchorOffset);
      if (isScrolled !== scrolledRef.current) {
        scrolledRef.current = isScrolled;
        setScrolled(isScrolled);
      }

      if (pinned || y <= effectiveTopThreshold) {
        if (hiddenRef.current) {
          hiddenRef.current = false;
          setHidden(false);
        }
        lastYRef.current = y;
        deltaAccumRef.current = 0;
        lastDirRef.current = null;
        return;
      }

      const diff = y - lastYRef.current;
      lastYRef.current = y;

      if (Math.abs(diff) < 2) return;

      const dir = diff > 0 ? 'down' : 'up';
      if (dir !== lastDirRef.current) {
        lastDirRef.current = dir;
        deltaAccumRef.current = diff;
      } else {
        deltaAccumRef.current += diff;
      }

      if (dir === 'down' && deltaAccumRef.current >= downHysteresis && !hiddenRef.current) {
        hiddenRef.current = true;
        setHidden(true);
      } else if (dir === 'up' && deltaAccumRef.current <= -upHysteresis && hiddenRef.current) {
        hiddenRef.current = false;
        setHidden(false);
      }
    };

    const onScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [topOffsetFromAnchorId, topThreshold, downHysteresis, upHysteresis, pinned]);

  return { hidden: pinned ? false : hidden, scrolled };
}
