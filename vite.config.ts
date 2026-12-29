import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { portfolio } from './src/data/portfolio';
import { resolveTheme } from './src/theme/themes';

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function portfolioMetaPlugin(): Plugin {
  const { site, person, education } = portfolio;
  const theme = resolveTheme(site.activeTheme);
  const abs = (p: string) => (site.canonicalUrl ? new URL(p.replace(/^\.?\/+/, ''), site.canonicalUrl.replace(/\/?$/, '/')).href : '');
  const canonical = abs('./');
  const ogImage = site.socialImage ? (canonical ? abs(site.socialImage) : `${(process.env.VITE_BASE_PATH || './').replace(/\/?$/, '/')}${site.socialImage.replace(/^\.?\/+/, '')}`) : '';

  const socialTags = [
    '<meta property="og:type" content="website" />',
    `<meta property="og:title" content="${esc(site.title)}" />`,
    `<meta property="og:description" content="${esc(site.description)}" />`,
    canonical && `<meta property="og:url" content="${esc(canonical)}" />`,
    ogImage && `<meta property="og:image" content="${esc(ogImage)}" />`,
    ogImage && '<meta property="og:image:width" content="1200" />',
    ogImage && '<meta property="og:image:height" content="630" />',
    `<meta name="twitter:card" content="${ogImage ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${esc(site.title)}" />`,
    `<meta name="twitter:description" content="${esc(site.description)}" />`,
    ogImage && `<meta name="twitter:image" content="${esc(ogImage)}" />`,
  ].filter(Boolean).join('\n    ');

  const jsonLd = `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: person.role,
    description: person.positioning,
    email: `mailto:${person.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Bangalore', addressCountry: 'IN' },
    affiliation: { '@type': 'CollegeOrUniversity', name: `${education.institution} (${education.university})` },
    sameAs: [person.github, person.linkedin].filter(Boolean),
    ...(canonical ? { url: canonical } : {}),
  })}</script>`;

  return {
    name: 'portfolio-meta',
    enforce: 'pre',
    transformIndexHtml(html) {
      return html
        .replaceAll('%SITE_LANG%', esc(site.language))
        .replaceAll('%SITE_TITLE%', esc(site.title))
        .replaceAll('%SITE_DESCRIPTION%', esc(site.description))
        .replaceAll('%THEME_CANVAS%', esc(theme.core.canvas))
        .replace('<!--CANONICAL_META-->', canonical ? `<link rel="canonical" href="${esc(canonical)}" />` : '')
        .replace('<!--SOCIAL_META-->', socialTags)
        .replace('<!--JSON_LD-->', jsonLd);
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || './',
  plugins: [react(), portfolioMetaPlugin()],
});
