import type { ThemeName } from '../theme/themes';

export interface ProjectMetric {
  label: string;
  value: string;
  /** Primary repository file, configuration, or test backing this metric. */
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
  /** Concise summary visible on cards and case study leads. */
  summary: string;
  /** 01 — CONTEXT */
  problem: string;
  /** 02 — APPROACH */
  approach: string;
  /** 03 — ENGINEERING */
  engineering: string[];
  /** 04 — IMPLEMENTATION */
  implementation: string[];
  /** Key architectural trade-offs and decisions. */
  decisions: string[];
  /** 05 — OUTCOME */
  outcome: string[];
  /** Explicit implementation boundary or repository scope caveat. */
  scopeNote?: string;
  metrics: ProjectMetric[];
  stack: string[];
  repoUrl: string;
  /** Set only when an independently functioning live deployment is verified. */
  demoUrl?: string | null;
  /** Optional verified downloadable source archive inside public/ or https:// URL. */
  downloadUrl?: string | null;
  /** Optional custom button/link label for `downloadUrl` (defaults to "Download ZIP"). */
  downloadLabel?: string;
  /** Optional real screenshot path in public/ (never use conceptual SVG as screenshot). */
  screenshot?: string | null;
  hidden?: boolean;
}

export type CredentialCategory =
  | 'Course completions'
  | 'Competitions & hackathons'
  | 'Other recognitions';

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
    /** Populate only after live GitHub Pages deployment is verified HTTP 200. */
    canonicalUrl: string | null;
    /** Path inside public/, e.g. 'og-image.png'. */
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
    /** Keep null until genuine verified resume PDF exists in public/. */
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
  sections: {
    welcome: boolean;
    work: boolean;
    credentials: boolean;
    approach: boolean;
    experience: boolean;
    education: boolean;
    skills: boolean;
    about: boolean;
    contact: boolean;
  };
  text: {
    work: SectionText;
    credentials: SectionText;
    approach: SectionText;
    experience: SectionText;
    education: SectionText;
    skills: SectionText;
    about: SectionText;
    contact: SectionText;
  };
  featuredProjectId: string;
  projects: Project[];
  credentials: Credential[];
  education: EducationEntry;
  experience: ExperienceEntry[];
  approach: ApproachStep[];
  skills: SkillGroup[];
  about: {
    paragraphs: string[];
    focusAreas: string[];
  };
  contact: {
    headline: string;
    invitation: string;
  };
}
