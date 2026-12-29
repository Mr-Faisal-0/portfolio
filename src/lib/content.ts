import { portfolio } from '../data/portfolio';
import type { Credential, ExperienceEntry, Project, SkillGroup } from '../data/types';

const PLACEHOLDER_RE = /(ADD_[A-Z_]+|REPLACE_ME)/;
const GITHUB_REPO_RE = /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+(\/\S*)?$/i;
const HTTP_URL_RE = /^https?:\/\/\S+$/i;

export const isFilled = (value?: string | null): boolean =>
  Boolean(value && value.trim() !== '' && !PLACEHOLDER_RE.test(value));

export const isHttpUrl = (value?: string | null): value is string =>
  Boolean(value && HTTP_URL_RE.test(value.trim()) && !PLACEHOLDER_RE.test(value));

export function resolvePublicAssetUrl(relativeOrUrl?: string | null): string | null {
  if (!isFilled(relativeOrUrl)) return null;
  const raw = relativeOrUrl!.trim();
  if (HTTP_URL_RE.test(raw)) return raw;
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${raw.replace(/^\.?\/+/, '')}`;
}

export function resolveDownloadMeta(relativeOrUrl?: string | null): { href: string; filename?: string } | null {
  const href = resolvePublicAssetUrl(relativeOrUrl);
  if (!href) return null;
  const filename = relativeOrUrl!.trim().split('?')[0]?.split('/').pop()?.trim() || undefined;
  return { href, filename };
}

export const visibleProjects: Project[] = portfolio.projects
  .filter((p) => !p.hidden && isFilled(p.id) && isFilled(p.title) && isFilled(p.summary) && GITHUB_REPO_RE.test(p.repoUrl.trim()))
  .sort((a, b) => a.order - b.order);

export const featuredProject: Project | null =
  visibleProjects.find((p) => p.id === portfolio.featuredProjectId) ??
  visibleProjects.find((p) => p.featured) ??
  visibleProjects[0] ??
  null;

export const secondaryProjects: Project[] = visibleProjects.filter((p) => p.id !== featuredProject?.id);

export const visibleCredentials: Credential[] = portfolio.credentials.filter(
  (c) => !c.hidden && isFilled(c.id) && isFilled(c.name) && isFilled(c.issuer) && isFilled(c.completionDate),
);

export const visibleExperience: ExperienceEntry[] = portfolio.experience.filter(
  (e) => !e.hidden && isFilled(e.organization) && isFilled(e.title) && isFilled(e.start),
);

export const visibleSkills: SkillGroup[] = portfolio.skills
  .map((g) => ({ ...g, items: g.items.filter(isFilled) }))
  .filter((g) => isFilled(g.category) && g.items.length > 0);

export const visibleApproach = portfolio.approach.filter((s) => isFilled(s.title) && isFilled(s.summary));
export const visibleAboutParagraphs = portfolio.about.paragraphs.filter(isFilled);

export interface TimelineMilestone {
  id: string;
  date: string;
  title: string;
  subtitle: string;
  kind: 'Education' | Credential['category'];
}

const MONTHS: Record<string, number> = {
  jan: 0.01, feb: 0.02, mar: 0.03, apr: 0.04, may: 0.05, jun: 0.06,
  jul: 0.07, aug: 0.08, sep: 0.09, oct: 0.1, nov: 0.11, dec: 0.12,
};

const sortKey = (d: string) =>
  (d.match(/\d{4}/) ? parseInt(d.match(/\d{4}/)![0], 10) : 0) + (MONTHS[d.slice(0, 3).toLowerCase()] ?? 0);

export const educationMilestones: TimelineMilestone[] = [
  {
    id: portfolio.education.id,
    date: portfolio.education.dates,
    title: `${portfolio.education.degree} (${portfolio.education.status})`,
    subtitle: `${portfolio.education.institution} · ${portfolio.education.university}`,
    kind: 'Education' as const,
  },
  ...visibleCredentials.map((c) => ({
    id: `milestone-${c.id}`,
    date: c.completionDate,
    title: c.name,
    subtitle: c.issuer,
    kind: c.category,
  })),
].sort((a, b) => sortKey(a.date) - sortKey(b.date));

export const resumeHref = (): string | null => resolvePublicAssetUrl(portfolio.person.resume);

export const sectionVisibility = {
  welcome: portfolio.sections.welcome,
  work: portfolio.sections.work && visibleProjects.length > 0,
  credentials: portfolio.sections.credentials && visibleCredentials.length > 0,
  approach: portfolio.sections.approach && visibleApproach.length > 0,
  experience: portfolio.sections.experience && visibleExperience.length > 0,
  education: portfolio.sections.education && isFilled(portfolio.education.degree),
  skills: portfolio.sections.skills && visibleSkills.length > 0,
  about: portfolio.sections.about && visibleAboutParagraphs.length > 0,
  contact:
    portfolio.sections.contact &&
    (isFilled(portfolio.person.email) || isHttpUrl(portfolio.person.github) || isHttpUrl(portfolio.person.linkedin)),
};

export interface NavItem {
  id: string;
  href: string;
  label: string;
}

export const navItems: NavItem[] = (
  [
    sectionVisibility.work && { id: 'work', href: '#work', label: 'Work' },
    sectionVisibility.credentials && { id: 'credentials', href: '#credentials', label: 'Credentials' },
    sectionVisibility.approach && { id: 'approach', href: '#approach', label: 'Approach' },
    sectionVisibility.experience && { id: 'experience', href: '#experience', label: 'Experience' },
    sectionVisibility.about && { id: 'about', href: '#about', label: 'About' },
    sectionVisibility.contact && { id: 'contact', href: '#contact', label: 'Contact' },
  ] as Array<NavItem | false>
).filter((item): item is NavItem => Boolean(item));
