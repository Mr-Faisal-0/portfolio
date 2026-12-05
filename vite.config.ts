import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { portfolio } from './src/data/portfolio';
import { resolveTheme } from './src/theme/themes';

const esc = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/**
 * Injects SEO metadata, conditional canonical URL, Open Graph/Twitter cards,
 * active theme-color, and verified Person JSON-LD from src/data/portfolio.ts.
 */
function portfolioMetaPlugin(): Plugin {
  const { site, person, education } = portfolio;
  const theme = resolveTheme(site.activeTheme);

  const resolveAbsolute = (path: string) => {
    if (!site.canonicalUrl) return '';
    try {
      const base = site.canonicalUrl.endsWith('/') ? site.canonicalUrl : `${site.canonicalUrl}/`;
      return new URL(path.replace(/^\.?\/+/, ''), base).href;
    } catch {
      return '';
    }
  };

  const canonical = site.canonicalUrl ? resolveAbsolute('./') : '';
  const basePrefix = (process.env.VITE_BASE_PATH || './').replace(/\/?$/, '/');
  const ogImage = site.socialImage
    ? canonical
      ? resolveAbsolute(site.socialImage)
      : `${basePrefix}${site.socialImage.replace(/^\.?\/+/, '')}`
    : '';

  const canonicalTag = canonical ? `<link rel="canonical" href="${esc(canonical)}" />` : '';

  const socialTags = [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(site.title)}" />`,
    `<meta property="og:description" content="${esc(site.description)}" />`,
    canonical ? `<meta property="og:url" content="${esc(canonical)}" />` : '',
    ogImage ? `<meta property="og:image" content="${esc(ogImage)}" />` : '',
    ogImage ? `<meta property="og:image:width" content="1200" />` : '',
    ogImage ? `<meta property="og:image:height" content="630" />` : '',
    `<meta name="twitter:card" content="${ogImage ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${esc(site.title)}" />`,
    `<meta name="twitter:description" content="${esc(site.description)}" />`,
    ogImage ? `<meta name="twitter:image" content="${esc(ogImage)}" />` : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  // Strict privacy & truth rule: never emit phone numbers or unverified employers.
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: person.role,
    description: person.positioning,
    email: `mailto:${person.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bangalore',
      addressCountry: 'IN',
    },
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: `${education.institution} (${education.university})`,
    },
    sameAs: [person.github, person.linkedin].filter(Boolean),
    ...(canonical ? { url: canonical } : {}),
  };

  const jsonLdTag = `<script type="application/ld+json">${JSON.stringify(personJsonLd)}</script>`;

  return {
    name: 'portfolio-meta',
    enforce: 'pre',
    transformIndexHtml(html) {
      return html
        .replaceAll('%SITE_LANG%', esc(site.language))
        .replaceAll('%SITE_TITLE%', esc(site.title))
        .replaceAll('%SITE_DESCRIPTION%', esc(site.description))
        .replaceAll('%THEME_CANVAS%', esc(theme.core.canvas))
        .replace('<!--CANONICAL_META-->', canonicalTag)
        .replace('<!--SOCIAL_META-->', socialTags)
        .replace('<!--JSON_LD-->', jsonLdTag);
    },
  };
}

// Supports both root-site ('/') and repository-subpath ('/portfolio/') deployments
// via VITE_BASE_PATH, defaulting to './' so relative assets work everywhere.
export default defineConfig({
  base: process.env.VITE_BASE_PATH || './',
  plugins: [react(), portfolioMetaPlugin()],
});
