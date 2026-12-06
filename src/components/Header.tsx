import { useEffect, useRef, useState, type FocusEvent } from 'react';
import { portfolio } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useScrollDirection } from '../hooks/useScrollDirection';
import { navItems, resumeHref } from '../lib/content';
import { ArrowUpRightIcon, MenuIcon } from './Icons';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [activeId, setActiveId] = useState<string>(navItems[0]?.id ?? 'work');
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const resume = resumeHref();
  const { person } = portfolio;

  const { hidden, scrolled } = useScrollDirection({
    topThreshold: 120,
    downHysteresis: 32,
    upHysteresis: 18,
    pinned: menuOpen || focusWithin,
  });

  // Escape closes mobile navigation and returns focus to the toggle button.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  // Reset mobile drawer state when resizing up to desktop layout.
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 900px)');
    const onChange = () => {
      if (mql.matches) setMenuOpen(false);
    };
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  // Track full-page scroll progress via CSS variable for browsers without scroll() timeline.
  useEffect(() => {
    const root = document.documentElement;
    if (reducedMotion) {
      root.style.setProperty('--scroll-progress', '0');
      return;
    }

    let rafId: number | null = null;
    const syncProgress = () => {
      rafId = null;
      const docHeight = root.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      root.style.setProperty('--scroll-progress', ratio.toFixed(4));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(syncProgress);
      }
    };

    syncProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  // Track which primary section is active inside the viewport.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const sectionIds = navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visibleEntries[0]?.target.id) {
          setActiveId(visibleEntries[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleFocus = () => setFocusWithin(true);

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setFocusWithin(false);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`site-header${hidden ? ' is-hidden' : ''}${scrolled ? ' is-scrolled' : ''}${
        reducedMotion ? ' is-static-motion' : ''
      }`}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <div className="wrap site-header__bar">
        <a className="wordmark" href="#top" onClick={closeMenu}>
          <span className="wordmark__mark" aria-hidden="true" />
          <span className="wordmark__text">{person.wordmark || person.name}</span>
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <MenuIcon open={menuOpen} />
        </button>

        <nav
          id="primary-nav"
          ref={navRef}
          className={`site-nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Primary navigation"
        >
          <ul className="site-nav__list">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`site-nav__link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            {resume ? (
              <li>
                <a
                  className="btn btn--sm btn--outline"
                  href={resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                >
                  Resume
                  <ArrowUpRightIcon />
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
            ) : null}
          </ul>
        </nav>
      </div>
      {!reducedMotion ? <span className="scroll-progress" aria-hidden="true" /> : null}
    </header>
  );
}
