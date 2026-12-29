import { useEffect, useRef, useState, type FocusEvent } from 'react';
import { portfolio } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useScrollDirection } from '../hooks/useScrollDirection';
import { navItems, resumeHref } from '../lib/content';
import { ArrowUpRightIcon, MenuIcon } from './Icons';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [activeId, setActiveId] = useState(navItems[0]?.id ?? 'work');
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const resume = resumeHref();
  const { person } = portfolio;

  const { hidden, scrolled } = useScrollDirection({
    topThreshold: 120,
    pinned: menuOpen || focusWithin,
  });

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const mql = window.matchMedia?.('(min-width: 900px)');
    if (!mql) return;
    const onChange = () => { if (mql.matches) setMenuOpen(false); };
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  // Fallback scroll progress variable only when CSS scroll() timeline is unsupported.
  useEffect(() => {
    const root = document.documentElement;
    if (reducedMotion) return void root.style.setProperty('--scroll-progress', '0');
    if (typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline', 'scroll()')) return;

    let rafId: number | null = null;
    let maxScroll = Math.max(0, root.scrollHeight - window.innerHeight);

    const measure = () => { maxScroll = Math.max(0, root.scrollHeight - window.innerHeight); };
    const sync = () => {
      rafId = null;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      root.style.setProperty('--scroll-progress', ratio.toFixed(4));
    };
    const onScroll = () => { if (rafId === null) rafId = window.requestAnimationFrame(sync); };
    const onResize = () => { measure(); onScroll(); };

    sync();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = navItems.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit?.target.id) setActiveId(hit.target.id);
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`site-header${hidden ? ' is-hidden' : ''}${scrolled ? ' is-scrolled' : ''}${reducedMotion ? ' is-static-motion' : ''}`}
      onFocus={() => setFocusWithin(true)}
      onBlur={(e: FocusEvent<HTMLElement>) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusWithin(false);
      }}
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
          onClick={() => setMenuOpen((p) => !p)}
        >
          <MenuIcon open={menuOpen} />
        </button>

        <nav id="primary-nav" className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label="Primary navigation">
          <ul className="site-nav__list">
            {navItems.map((item) => {
              const active = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`site-nav__link${active ? ' is-active' : ''}`}
                    aria-current={active ? 'location' : undefined}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            {resume ? (
              <li>
                <a className="btn btn--sm btn--outline" href={resume} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
                  Resume<ArrowUpRightIcon /><span className="sr-only"> (opens in new tab)</span>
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
