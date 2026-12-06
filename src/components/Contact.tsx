import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { portfolio } from '../data/portfolio';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';
import { isFilled, isHttpUrl, resumeHref, sectionVisibility } from '../lib/content';
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from './Icons';
import { SectionHead } from './SectionHead';

export function Contact() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [copyMessage, setCopyMessage] = useState('');
  const timerRef = useRef<number | null>(null);
  const { ref, revealed } = useIntersectionReveal<HTMLElement>();

  const { person, contact } = portfolio;
  const resume = resumeHref();
  const hasGithub = isHttpUrl(person.github);
  const hasLinkedin = isHttpUrl(person.linkedin);
  const hasAltEmail = isFilled(person.altEmail);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  if (!sectionVisibility.contact) return null;

  const scheduleReset = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopyState('idle');
      setCopyMessage('');
    }, 3500);
  };

  const handleCopyEmail = async () => {
    const email = person.email;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(email);
        setCopyState('copied');
        setCopyMessage(`Copied ${email} to clipboard.`);
        scheduleReset();
        return;
      }
      throw new Error('Clipboard API unavailable');
    } catch {
      try {
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.setAttribute('readonly', 'true');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        const succeeded = document.execCommand('copy');
        document.body.removeChild(helper);

        if (succeeded) {
          setCopyState('copied');
          setCopyMessage(`Copied ${email} to clipboard.`);
          scheduleReset();
          return;
        }
      } catch {
        // Fallback failed as well; surface explicit failure guidance below.
      }
      setCopyState('failed');
      setCopyMessage(`Could not access clipboard. Please copy ${email} manually or use the email link.`);
      scheduleReset();
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`section section--contact${revealed ? ' is-revealed' : ''}`}
      aria-labelledby="contact-title"
    >
      <div className="wrap">
        <SectionHead id="contact" text={portfolio.text.contact} />

        <div className="contact-layout">
          <div className="contact-lead reveal-stagger" style={{ '--stagger-idx': 0 } as CSSProperties}>
            <p className="contact-lead__text">{contact.invitation}</p>

            <div
              className="contact-primary-box glass-surface"
              data-tilt=""
              data-tilt-max="3.5"
            >
              <div className="contact-email-row">
                <a className="contact-email" href={`mailto:${person.email}`}>
                  {person.email}
                </a>
                <button
                  type="button"
                  className={`btn btn--sm btn--outline copy-btn${copyState === 'copied' ? ' is-copied' : ''}`}
                  onClick={handleCopyEmail}
                >
                  {copyState === 'copied' ? <CheckIcon /> : <CopyIcon />}
                  <span>
                    {copyState === 'copied'
                      ? 'Email copied'
                      : copyState === 'failed'
                        ? 'Copy failed'
                        : 'Copy email'}
                  </span>
                </button>
              </div>

              <p
                className={`copy-status${copyState === 'failed' ? ' copy-status--error' : ''}`}
                aria-live="polite"
                role="status"
              >
                {copyMessage}
              </p>

              {hasAltEmail ? (
                <p className="contact-alt-row">
                  <span className="mono-label">ALTERNATE</span>
                  <a className="contact-alt-link" href={`mailto:${person.altEmail!}`}>
                    {person.altEmail}
                  </a>
                </p>
              ) : null}
            </div>
          </div>

          <div
            className="contact-links-panel glass-surface reveal-stagger"
            data-tilt=""
            data-tilt-max="3.5"
            style={{ '--stagger-idx': 1 } as CSSProperties}
          >
            <p className="mono-heading">Direct Channels</p>
            <ul className="contact-channels">
              {hasGithub ? (
                <li>
                  <a href={person.github} target="_blank" rel="noopener noreferrer">
                    <span>GitHub Profile (@Mr-Faisal-0)</span>
                    <ArrowUpRightIcon />
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                </li>
              ) : null}
              {hasLinkedin ? (
                <li>
                  <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
                    <span>LinkedIn Profile</span>
                    <ArrowUpRightIcon />
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                </li>
              ) : null}
              {resume ? (
                <li>
                  <a href={resume} target="_blank" rel="noopener noreferrer">
                    <span>Download Resume (PDF)</span>
                    <ArrowUpRightIcon />
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
