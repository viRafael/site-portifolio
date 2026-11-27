export const LOCALES = ["pt", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const hasLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

export type Tag = { label: string; primary?: boolean };

export type Experience = {
  id: string;
  /** Linhas exibidas na coluna de datas, por exemplo ["jan. 2025", "até hoje"]. */
  period: [string, string];
  /** Valor ISO usado no atributo datetime da data inicial. */
  since: string;
  role: string;
  badge?: string;
  organization: string;
  organizationHref?: string;
  trajectory?: string;
  /** Aceita **negrito** e [texto](link). */
  description: string;
  tags: Tag[];
};

export type Project = {
  id: string;
  year: string;
  name: string;
  href?: string;
  badge?: string;
  featured?: boolean;
  private?: boolean;
  description: string;
  tags: Tag[];
};

export type Dictionary = {
  meta: {
    title: string;
    description: string;
    shortDescription: string;
    siteName: string;
    keywords: string[];
  };
  ui: {
    skipToContent: string;
    navLabel: string;
    socialLabel: string;
    opensInNewTab: string;
    privateProject: string;
    viewSource: string;
    languageSwitch: { label: string; href: string; text: string };
  };
  sidebar: {
    role: string;
    tagline: string;
    summary: string;
    resume: { label: string; href: string };
    emailLabel: string;
  };
  nav: { id: "sobre" | "experiencia" | "projetos"; label: string }[];
  about: {
    title: string;
    paragraphs: string[];
    stats: { value: string; label: string }[];
  };
  experience: { title: string; items: Experience[]; resumeLink: string };
  projects: { title: string; items: Project[] };
  footer: string;
};
