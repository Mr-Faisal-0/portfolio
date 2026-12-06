import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { portfolio } from '../data/portfolio';
import type { Credential, CredentialCategory } from '../data/types';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';
import {
  isHttpUrl,
  resolvePublicAssetUrl,
  sectionVisibility,
  visibleCredentials,
} from '../lib/content';
import { ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons';
import { SectionHead } from './SectionHead';

type FilterValue = 'All' | CredentialCategory;

const CATEGORIES: FilterValue[] = [
  'All',
  'Course completions',
  'Competitions & hackathons',
  'Other recognitions',
];

export function Credentials() {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>('All');
  const [lightboxCred, setLightboxCred] = useState<Credential | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const { ref, revealed } = useIntersectionReveal<HTMLElement>();

  const imageCredentials = useMemo(
    () => visibleCredentials.filter((c) => Boolean(resolvePublicAssetUrl(c.certificateImage))),
    [],
  );

  const isLightboxOpen = Boolean(lightboxCred);

  const closeLightbox = () => {
    setLightboxCred(null);
    triggerRef.current?.focus({ preventScroll: true });
  };

  // Focus close button only when initially opening, and lock background page scroll while open.
  useEffect(() => {
    if (!isLightboxOpen) return;

    closeBtnRef.current?.focus({ preventScroll: true });

    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [isLightboxOpen]);

  // Manage keyboard navigation & Escape closing while lightbox is open.
  useEffect(() => {
    if (!lightboxCred) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setLightboxCred(null);
        triggerRef.current?.focus({ preventScroll: true });
      } else if (event.key === 'ArrowRight' && imageCredentials.length > 1) {
        event.preventDefault();
        const idx = imageCredentials.findIndex((c) => c.id === lightboxCred.id);
        setLightboxCred(imageCredentials[(idx + 1) % imageCredentials.length]);
      } else if (event.key === 'ArrowLeft' && imageCredentials.length > 1) {
        event.preventDefault();
        const idx = imageCredentials.findIndex((c) => c.id === lightboxCred.id);
        setLightboxCred(
          imageCredentials[(idx - 1 + imageCredentials.length) % imageCredentials.length],
        );
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [lightboxCred, imageCredentials]);

  if (!sectionVisibility.credentials) return null;

  const filtered =
    selectedCategory === 'All'
      ? visibleCredentials
      : visibleCredentials.filter((c) => c.category === selectedCategory);

  const lightboxImg = lightboxCred ? resolvePublicAssetUrl(lightboxCred.certificateImage) : null;
  const lightboxIdx = lightboxCred
    ? imageCredentials.findIndex((c) => c.id === lightboxCred.id)
    : -1;

  const stepLightbox = (delta: number) => {
    if (!lightboxCred || imageCredentials.length <= 1) return;
    const nextIdx = (lightboxIdx + delta + imageCredentials.length) % imageCredentials.length;
    setLightboxCred(imageCredentials[nextIdx]);
  };

  return (
    <section
      id="credentials"
      ref={ref}
      className={`section section--tint${revealed ? ' is-revealed' : ''}`}
      aria-labelledby="credentials-title"
    >
      <div className="wrap">
        <SectionHead id="credentials" text={portfolio.text.credentials} />

        <div className="filter-bar" role="group" aria-label="Filter credentials by category">
          {CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? visibleCredentials.length
                : visibleCredentials.filter((c) => c.category === category).length;
            if (category !== 'All' && count === 0) return null;

            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                className={`filter-chip${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
              >
                <span>{category}</span>
                <span className="filter-chip__count" aria-hidden="true">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {filtered.length} {filtered.length === 1 ? 'entry' : 'entries'} in{' '}
          {selectedCategory}.
        </p>

        <ul className="credentials-grid">
          {filtered.map((cred, index) => {
            const certUrl = resolvePublicAssetUrl(cred.certificateImage);
            const hasVerifyUrl = isHttpUrl(cred.verificationUrl);

            return (
              <li
                key={cred.id}
                className="cred-card glass-surface reveal-stagger"
                data-tilt=""
                data-tilt-max="5"
                style={{ '--stagger-idx': Math.min(index, 5) } as CSSProperties}
              >
                <div className="cred-card__meta">
                  <span className="cred-card__category">{cred.category}</span>
                  <span className="cred-card__date">{cred.completionDate}</span>
                </div>

                <h3 className="cred-card__title">{cred.name}</h3>
                <p className="cred-card__issuer">{cred.issuer}</p>
                <p className="cred-card__desc">{cred.description}</p>

                {certUrl ? (
                  <div className="cred-card__media">
                    <button
                      type="button"
                      className="cred-thumb-btn"
                      onClick={(e) => {
                        triggerRef.current = e.currentTarget;
                        setLightboxCred(cred);
                      }}
                    >
                      <div className="cred-thumb-btn__frame">
                        <img
                          src={certUrl}
                          alt={`${cred.name} certificate issued by ${cred.issuer} (${cred.completionDate})`}
                          loading="lazy"
                          width={1200}
                          height={848}
                        />
                      </div>
                      <span className="cred-thumb-btn__label">Inspect certificate image</span>
                    </button>
                  </div>
                ) : null}

                {hasVerifyUrl ? (
                  <div className="cred-card__footer">
                    <a
                      href={cred.verificationUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cred-verify-link"
                    >
                      <span>Verify credential</span>
                      <ArrowUpRightIcon />
                      <span className="sr-only"> (opens in new tab)</span>
                    </a>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>

      {lightboxCred && lightboxImg && typeof document !== 'undefined'
        ? createPortal(
            <div
              className="lightbox"
              role="dialog"
              aria-modal="true"
              aria-labelledby="lightbox-title"
            >
              <button
                type="button"
                className="lightbox__backdrop"
                aria-label="Close certificate preview"
                tabIndex={-1}
                onClick={closeLightbox}
              />
              <div className="lightbox__dialog">
                <div className="lightbox__header">
                  <div>
                    <p className="mono-label">
                      {lightboxCred.category} · {lightboxCred.completionDate}
                      {imageCredentials.length > 1
                        ? ` · ${lightboxIdx + 1} of ${imageCredentials.length}`
                        : ''}
                    </p>
                    <h3 id="lightbox-title" className="lightbox__title">
                      {lightboxCred.name}
                    </h3>
                    <p className="lightbox__issuer">{lightboxCred.issuer}</p>
                  </div>

                  <div className="lightbox__actions">
                    {imageCredentials.length > 1 ? (
                      <div className="lightbox__nav">
                        <button
                          type="button"
                          className="carousel-btn"
                          aria-label="Previous certificate"
                          onClick={() => stepLightbox(-1)}
                        >
                          <ChevronLeftIcon />
                        </button>
                        <button
                          type="button"
                          className="carousel-btn"
                          aria-label="Next certificate"
                          onClick={() => stepLightbox(1)}
                        >
                          <ChevronRightIcon />
                        </button>
                      </div>
                    ) : null}

                    <button
                      ref={closeBtnRef}
                      type="button"
                      className="lightbox__close"
                      aria-label="Close certificate preview"
                      onClick={closeLightbox}
                    >
                      Close ×
                    </button>
                  </div>
                </div>

                <div className="lightbox__body">
                  <img
                    key={lightboxCred.id}
                    src={lightboxImg}
                    decoding="async"
                    alt={`${lightboxCred.name} certificate issued by ${lightboxCred.issuer}`}
                  />
                </div>

                {isHttpUrl(lightboxCred.verificationUrl) ? (
                  <div className="lightbox__footer">
                    <a
                      href={lightboxCred.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cred-verify-link"
                    >
                      <span>Verify credential externally</span>
                      <ArrowUpRightIcon />
                      <span className="sr-only"> (opens in new tab)</span>
                    </a>
                  </div>
                ) : null}
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}
