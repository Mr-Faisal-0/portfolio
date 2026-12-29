import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

const callbacks = new WeakMap<Element, () => void>();
let sharedObserver: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return null;
  return (sharedObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          callbacks.get(entry.target)?.();
          callbacks.delete(entry.target);
          sharedObserver?.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.05, rootMargin: '0px 0px -32px 0px' },
  ));
}

/** Observes section entry via one shared IntersectionObserver across the page. */
export function useIntersectionReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const reducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(
    () => typeof window === 'undefined' || typeof IntersectionObserver === 'undefined',
  );

  useEffect(() => {
    const node = ref.current;
    if (reducedMotion || revealed || !node) return;
    if (node.getBoundingClientRect().top < window.innerHeight * 0.96) {
      setRevealed(true);
      return;
    }

    const observer = getObserver();
    if (!observer) return;
    callbacks.set(node, () => setRevealed(true));
    observer.observe(node);

    const onHash = () => {
      if (node.getBoundingClientRect().top < window.innerHeight * 0.96) {
        setRevealed(true);
        callbacks.delete(node);
        observer.unobserve(node);
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => {
      callbacks.delete(node);
      observer.unobserve(node);
      window.removeEventListener('hashchange', onHash);
    };
  }, [reducedMotion, revealed]);

  return { ref, revealed: reducedMotion || revealed };
}
