import { portfolio } from '../data/portfolio';
import type {
  Credential,
  ExperienceEntry,
  Project,
  SkillGroup,
} from '../data/types';

const PLACEHOLDER_RE = /(ADD_[A-Z_]+|REPLACE_ME)/;
const GITHUB_REPO_RE = /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+(\/\S*)?$/i;
const HTTP_URL_RE = /^https?:\/\/\S+$/i;

export function isFilled(value?: string | null): boolean {
  return Boolean(value && value.trim() !== '' && !PLACEHOLDER_RE.test(value));
}

export function isHttpUrl(value?: string | null): value is string {
  return Boolean(value && HTTP_URL_RE.test(value.trim()) && !PLACEHOLDER_RE.test(value));
}

export function resolvePublicAssetUrl(relativeOrUrl?: string | null): string | null {
  if (!isFilled(relativeOrUrl)) return null;
  const raw = relativeOrUrl!.trim();
  if (HTTP_URL_RE.test(raw)) return raw;
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${raw.replace(/^\.?\/+/, '')}`;
}

/** Resolves a verified local or remote archive path along with a clean download filename. */
export function resolveDownloadMeta(
  relativeOrUrl?: string | null,
): { href: string; filename?: string } | null {
  const href = resolvePublicAssetUrl(relativeOrUrl);
  if (!href) return null;
  const cleanPath = relativeOrUrl!.trim().split('?')[0] ?? '';
  const filename = cleanPath.split('/').pop()?.trim() || undefined;
  return { href, filename };
}

export function isProjectComplete(project: Project): boolean {
  return (
    !project.hidden &&
    isFilled(project.id) &&
    isFilled(project.title) &&
    isFilled(project.summary) &&
    GITHUB_REPO_RE.test(project.repoUrl.trim())
  );
}

export function isCredentialComplete(cred: Credential): boolean {
  return (
    !cred.hidden &&
    isFilled(cred.id) &&
    isFilled(cred.name) &&
    isFilled(cred.issuer) &&
    isFilled(cred.completionDate)
  );
}

export function isExperienceComplete(entry: ExperienceEntry): boolean {
  return (
    !entry.hidden &&
    isFilled(entry.organization) &&
    isFilled(entry.title) &&
    isFilled(entry.start)
  );
}

export const visibleProjects: Project[] = [...portfolio.projects]
  .filter(isProjectComplete)
  .sort((a, b) => a.order - b.order);

export const featuredProject: Project | null =
  visibleProjects.find((p) => p.id === portfolio.featuredProjectId) ??
  visibleProjects.find((p) => p.featured) ??
  visibleProjects[0] ??
  null;

export const secondaryProjects: Project[] = visibleProjects.filter(
  (p) => p.id !== featuredProject?.id,
);

export const visibleCredentials: Credential[] = portfolio.credentials.filter(isCredentialComplete);

export const visibleExperience: ExperienceEntry[] = portfolio.experience.filter(isExperienceComplete);

export const visibleSkills: SkillGroup[] = portfolio.skills
  .map((group) => ({
    ...group,
    items: group.items.filter((item) => isFilled(item)),
  }))
  .filter((group) => isFilled(group.category) && group.items.length > 0);

export const visibleApproach = portfolio.approach.filter(
  (step) => isFilled(step.title) && isFilled(step.summary),
);

export const visibleAboutParagraphs = portfolio.about.paragraphs.filter((p) => isFilled(p));

export interface TimelineMilestone {
  id: string;
  date: string;
  title: string;
  subtitle: string;
  kind: 'Education' | Credential['category'];
}

const MONTHS: Record<string, number> = {
  jan: 0.01,
  feb: 0.02,
  mar: 0.03,
  apr: 0.04,
  may: 0.05,
  jun: 0.06,
  jul: 0.07,
  aug: 0.08,
  sep: 0.09,
  oct: 0.1,
  nov: 0.11,
  dec: 0.12,
};

function milestoneSortKey(dateStr: string): number {
  const yearMatch = dateStr.match(/\d{4}/);
  const year = yearMatch ? parseInt(yearMatch[0], 10) : 0;
  const monthKey = dateStr.slice(0, 3).toLowerCase();
  return year + (MONTHS[monthKey] ?? 0);
}

/**
 * Single source of truth: combines the education record and verified
 * credentials into one unified chronological ledger without duplicating data.
 */
export const educationMilestones: TimelineMilestone[] = [
  {
    id: portfolio.education.id,
    date: portfolio.education.dates,
    title: `${portfolio.education.degree} (${portfolio.education.status})`,
    subtitle: `${portfolio.education.institution} · ${portfolio.education.university}`,
    kind: 'Education' as const,
  },
  ...visibleCredentials.map((cred) => ({
    id: `milestone-${cred.id}`,
    date: cred.completionDate,
    title: cred.name,
    subtitle: cred.issuer,
    kind: cred.category,
  })),
].sort((a, b) => milestoneSortKey(a.date) - milestoneSortKey(b.date));

export function resumeHref(): string | null {
  return resolvePublicAssetUrl(portfolio.person.resume);
}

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
    (isFilled(portfolio.person.email) ||
      isHttpUrl(portfolio.person.github) ||
      isHttpUrl(portfolio.person.linkedin)),
};

export interface NavItem {
  id: string;
  href: string;
  label: string;
}

export const navItems: NavItem[] = [
  sectionVisibility.work && { id: 'work', href: '#work', label: 'Work' },
  sectionVisibility.credentials && { id: 'credentials', href: '#credentials', label: 'Credentials' },
  sectionVisibility.approach && { id: 'approach', href: '#approach', label: 'Approach' },
  sectionVisibility.experience && { id: 'experience', href: '#experience', label: 'Experience' },
  sectionVisibility.about && { id: 'about', href: '#about', label: 'About' },
  sectionVisibility.contact && { id: 'contact', href: '#contact', label: 'Contact' },
].filter((item): item is NavItem => Boolean(item));
