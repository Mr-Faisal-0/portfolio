import { portfolio } from '../data/portfolio';
import { isHttpUrl, resumeHref } from '../lib/content';
import { resolveTheme } from '../theme/themes';

export function Footer() {
  const { person, site } = portfolio;
  const resume = resumeHref();
  const activeThemeDef = resolveTheme(site.activeTheme);

  const links = [
    { label: 'Top', href: '#top', external: false },
    isHttpUrl(person.github) ? { label: 'GitHub', href: person.github, external: true } : null,
    isHttpUrl(person.linkedin)
      ? { label: 'LinkedIn', href: person.linkedin, external: true }
      : null,
    person.email ? { label: 'Email', href: `mailto:${person.email}`, external: false } : null,
    resume ? { label: 'Resume', href: resume, external: true } : null,
  ].filter((item): item is { label: string; href: string; external: boolean } => Boolean(item));

  return (
    <footer className="site-footer">
      <div className="wrap site-footer__bar">
        <div className="site-footer__identity">
          <p className="site-footer__copy">
            © {new Date().getFullYear()} {person.name}
          </p>
          <p className="site-footer__edition">
            {site.portfolioTitle} · Palette: {activeThemeDef.name}
          </p>
        </div>

        <ul className="site-footer__links">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {link.label}
                {link.external ? <span className="sr-only"> (opens in new tab)</span> : null}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
