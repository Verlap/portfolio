/** A month in ISO format, e.g. "2025-08". */
export type YearMonth = `${number}-${number}`;

export type SectionId =
  | "about"
  | "experience"
  | "skills"
  | "projects"
  | "contact";

/** Plain text, or text mixed with links. */
export type RichText = string | (string | { text: string; href: string })[];

export interface Project {
  title: string;
  /** Shows an "in progress" tag next to the title. */
  inProgress?: boolean;
  /** The story of the project: what was wrong, one key choice and what came out of it. */
  problem: string;
  decision: string;
  result: string;
  tech: string[];
  /** Source code URL. */
  repo?: string;
  /** Live demo URL. */
  demo?: string;
  /** Screenshot in /public; cards crop it to 16:10 from the top. */
  image?: { src: string; alt: string };
}

export interface ExperienceItem {
  company: string;
  /** Where the company is based and how the role was worked, e.g. "Houston, TX (Remote)". */
  location: string;
  role: string;
  start: YearMonth;
  end: YearMonth;
  highlights: string[];
}

export interface SkillGroup {
  title: string;
  /** Main skills. */
  items: string[];
  /** Secondary skills, shown smaller at the bottom of the card. */
  also?: string[];
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  ui: {
    skipToContent: string;
    primaryNav: string;
    menu: string;
    darkMode: string;
    opensInNewTab: string;
    switchLanguage: string;
  };
  nav: Record<SectionId, string>;
  hero: {
    title: string;
    valueProposition: string;
    /** One line of proof under the value proposition. */
    support: string;
    location: string;
    availability: string;
    viewExperience: string;
    downloadCv: string;
    cvFormat: string;
    /** The CV in this language, a PDF in /public/cv. */
    cv: { href: string; lang: string };
    contact: string;
    photoAlt: string;
  };
  about: {
    heading: string;
    paragraphs: RichText[];
  };
  experience: {
    heading: string;
    items: ExperienceItem[];
  };
  skills: {
    heading: string;
    intro: string;
    /** Names the secondary skills of each card for screen readers. */
    alsoLabel: string;
    groups: SkillGroup[];
  };
  projects: {
    heading: string;
    intro: string;
    problemLabel: string;
    decisionLabel: string;
    resultLabel: string;
    techLabel: string;
    codeLabel: string;
    demoLabel: string;
    inProgressLabel: string;
    items: Project[];
  };
  contact: {
    heading: string;
    intro: string;
    emailLabel: string;
    /** Copy-email button: its label, the label once copied, and the message if copying fails. */
    copyEmail: string;
    emailCopied: string;
    copyEmailFailed: string;
    linkedinLabel: string;
    githubLabel: string;
  };
  footer: {
    rights: string;
  };
  /** Name of this locale written in its own language, e.g. "Español". */
  languageName: string;
}
