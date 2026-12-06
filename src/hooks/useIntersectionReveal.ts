import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Observes when a section enters the viewport and triggers a one-time reveal.
 * Automatically stays visible when reduced motion is preferred or IO is unavailable.
 */
export function useIntersectionReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const reducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return typeof IntersectionObserver === 'undefined';
  });

  useEffect(() => {
    if (reducedMotion || revealed) return;

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const checkImmediate = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    if (checkImmediate()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -32px 0px' },
    );

    observer.observe(node);
    const onHashChange = () => {
      if (checkImmediate()) observer.disconnect();
    };
    window.addEventListener('hashchange', onHashChange);

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [reducedMotion, revealed]);

  return { ref, revealed: reducedMotion || revealed };
}
