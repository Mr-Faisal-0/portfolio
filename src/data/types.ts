import type { ThemeName } from '../theme/themes';

export interface ProjectMetric {
  label: string;
  value: string;
  evidence: string;
}

export type ProjectArchitectureKind =
  | 'recommendation'
  | 'translation-studio'
  | 'security-pipeline'
  | 'control-plane'
  | 'risk-terminal'
  | 'finance-dsa'
  | 'os-simulator'
  | 'inventory-dbms'
  | 'route-optimizer'
  | 'library-oop';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  role: string;
  status: string;
  featured: boolean;
  order: number;
  architectureType: ProjectArchitectureKind;
  summary: string;
  problem: string;
  approach: string;
  engineering: string[];
  implementation: string[];
  decisions: string[];
  outcome: string[];
  scopeNote?: string;
  metrics: ProjectMetric[];
  stack: string[];
  repoUrl: string;
  demoUrl?: string | null;
  downloadUrl?: string | null;
  downloadLabel?: string;
  screenshot?: string | null;
  hidden?: boolean;
}

export type CredentialCategory = 'Course completions' | 'Competitions & hackathons' | 'Other recognitions';

export interface Credential {
  id: string;
  name: string;
  issuer: string;
  category: CredentialCategory;
  completionDate: string;
  certificateImage: string | null;
  verificationUrl: string | null;
  description: string;
  supportingEvidence: string;
  hidden?: boolean;
}

export interface EducationEntry {
  id: string;
  degree: string;
  field: string;
  institution: string;
  institutionNote?: string;
  university: string;
  dates: string;
  status: 'In Progress' | 'Completed';
  cgpa: string;
  location?: string;
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  title: string;
  start: string;
  end?: string | null;
  location?: string;
  highlights: string[];
  hidden?: boolean;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface ApproachStep {
  number: string;
  title: string;
  summary: string;
  projectLinkLabel: string;
  projectEvidence: string;
}

export interface SectionText {
  index: string;
  label: string;
  heading: string;
  blurb?: string;
}

export interface PortfolioData {
  site: {
    portfolioTitle: string;
    title: string;
    description: string;
    canonicalUrl: string | null;
    socialImage: string | null;
    activeTheme: ThemeName;
    language: string;
  };
  person: {
    name: string;
    wordmark: string;
    role: string;
    positioning: string;
    location: string;
    timezone: string;
    availability: string;
    showAvailability: boolean;
    email: string;
    altEmail: string | null;
    github: string;
    linkedin: string;
    resume: string | null;
  };
  welcome: {
    displayWord: string;
    eyebrow: string;
    subtitle: string;
    phrase: string;
    scrollCue: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    emphasis: string;
    supportingCopy: string;
    figureCaption: string | null;
  };
  sections: Record<'welcome' | 'work' | 'credentials' | 'approach' | 'experience' | 'education' | 'skills' | 'about' | 'contact', boolean>;
  text: Record<'work' | 'credentials' | 'approach' | 'experience' | 'education' | 'skills' | 'about' | 'contact', SectionText>;
  featuredProjectId: string;
  projects: Project[];
  credentials: Credential[];
  education: EducationEntry;
  experience: ExperienceEntry[];
  approach: ApproachStep[];
  skills: SkillGroup[];
  about: { paragraphs: string[]; focusAreas: string[] };
  contact: { headline: string; invitation: string };
}
