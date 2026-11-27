import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Rafael Vieira | NestJS Full-stack Developer, UFBA, Salvador",
    description:
      "Full-stack developer in Salvador, Brazil, and Information Systems student at UFBA. APIs with NestJS and TypeScript. Researcher at Aries Lab (PIBIC/CNPq) and author of AriesLinter (SBES 2025).",
    shortDescription: "Full-stack developer with NestJS and TypeScript. UFBA, Salvador, Brazil.",
    siteName: "Rafael Vieira",
    keywords: [
      "Rafael Vieira",
      "full-stack developer",
      "back-end developer",
      "NestJS",
      "TypeScript",
      "Node.js",
      "Prisma",
      "UFBA",
      "Salvador",
      "Aries Lab",
      "AriesLinter",
      "test smells",
      "SBES 2025",
    ],
  },
  ui: {
    skipToContent: "Skip to content",
    navLabel: "Sections",
    socialLabel: "Contact and profiles",
    opensInNewTab: "opens in a new tab",
    privateProject: "Private",
    viewSource: "open project",
    languageSwitch: { label: "Mudar para português", href: "/pt", text: "PT" },
  },
  sidebar: {
    role: "Full-stack developer",
    tagline: "I build back-ends in NestJS and research how to test the code I write better.",
    summary:
      "Information Systems student at UFBA, in Salvador, Brazil. Commercial director at TITAN, a student-run computer engineering consultancy.",
    resume: { label: "Download resume", href: "/curriculo-ingles.pdf" },
    emailLabel: "Get in touch",
  },
  nav: [
    { id: "sobre", label: "About" },
    { id: "experiencia", label: "Experience" },
    { id: "projetos", label: "Projects" },
  ],
  about: {
    title: "About",
    paragraphs: [
      "I am an Information Systems student at [UFBA](https://www.ufba.br) and a full-stack developer focused on **NestJS, Node.js and TypeScript** on the back-end. I work mostly on the server (RESTful APIs, asynchronous queues, third-party integrations) and ship the React and Next.js interface when a project needs it.",
      "In research, I am part of **Aries Lab** on a PIBIC/CNPq scholarship. There I built [AriesLinter](#projetos), a static analysis tool that detects test smells in Java, presented at **SBES 2025**, with an honorable mention at SBES 2026. I also study AI and LLMs and use them in my daily development.",
      "At [TITAN](#experiencia), a junior enterprise (a company run by students, with clients), I work both as the back-end developer of a SaaS and as commercial director. Mixing code and management taught me to understand the client's problem before opening the editor.",
    ],
    stats: [
      { value: "SBES 2025", label: "paper published and presented" },
      { value: "17", label: "test smell rules in AriesLinter" },
      { value: "3h → 3min", label: "active prospecting in the TITAN ERP" },
    ],
  },
  experience: {
    title: "Experience",
    resumeLink: "Full resume in PDF →",
    items: [
      {
        id: "dev-titan",
        period: ["Jan 2025", "present"],
        since: "2025-01",
        role: "Back-end Developer",
        organization: "TITAN · Junior enterprise of Computer Engineering at UFBA",
        organizationHref: "https://titanjr.com.br",
        description:
          "I build the back-end of **NeoTributarIA**, a tax automation SaaS integrated with AI APIs, using Node.js, NestJS and TypeScript. I also built the commercial board's internal ERP (lead management, client portfolio and follow-up calendar), which replaced spreadsheets, cut active prospecting from about 3 hours to 3 minutes and shortened the weekly meeting from 1h30 to 30 minutes without losing information.",
        tags: [
          { label: "NestJS", primary: true },
          { label: "Node.js" },
          { label: "TypeScript" },
          { label: "AI APIs" },
        ],
      },
      {
        id: "diretor-titan",
        period: ["Nov 2025", "present"],
        since: "2025-11",
        role: "Commercial Director",
        organization: "TITAN · Junior enterprise of Computer Engineering at UFBA",
        organizationHref: "https://titanjr.com.br",
        trajectory: "Path: Consultant → Manager → Commercial Director",
        description:
          "I lead the commercial area of the junior enterprise. I redesigned the sales funnel and its diagnosis and closing stages, introduced a referral system and active prospecting, and led the redesign of the visual identity and internal processes.",
        tags: [
          { label: "Team leadership", primary: true },
          { label: "Sales management" },
          { label: "Sales funnel" },
          { label: "Active prospecting" },
        ],
      },
      {
        id: "aries",
        period: ["Sep 2024", "present"],
        since: "2024-09",
        role: "Undergraduate Research Fellow",
        badge: "CNPq · PIBIC",
        organization: "Aries Lab · UFBA",
        description:
          "With master's and PhD researchers, I build static code analysis tools. Main deliverable: AriesLinter, a real-time linter that detects test smells in Java. The paper was presented at **SBES 2025**, with an honorable mention at SBES 2026, and the artifact is published on Zenodo.",
        tags: [
          { label: "Java", primary: true },
          { label: "Static analysis" },
          { label: "Checkstyle" },
          { label: "Academic research" },
        ],
      },
      {
        id: "ufba",
        period: ["2024", "present"],
        since: "2024-01",
        role: "B.Sc. in Information Systems",
        organization: "Federal University of Bahia · UFBA",
        description:
          "Focus on Software Engineering and databases, while working in scientific research (CNPq) and in a junior enterprise.",
        tags: [],
      },
    ],
  },
  projects: {
    title: "Projects",
    items: [
      {
        id: "arieslinter",
        year: "2024",
        name: "AriesLinter",
        href: "https://github.com/viRafael/arieslinter",
        badge: "SBES 2025",
        featured: true,
        description:
          "Real-time linter with 17 rules that detects test smells in Java code, integrated with VS Code and IntelliJ and compatible with CI/CD pipelines. Paper *AriesLinter: Sniffing Test Smells Before They Happen* presented at **SBES 2025**, with the artifact on Zenodo.",
        tags: [
          { label: "Java", primary: true },
          { label: "Checkstyle" },
          { label: "VS Code extension" },
          { label: "IntelliJ plugin" },
        ],
      },
      {
        id: "panorama",
        year: "2025",
        name: "Panorama Marcos",
        href: "https://panorama.eduardofontana.dev/",
        description:
          "Subscription-based financial market SaaS: tick-by-tick quotes over WebSocket, investor chat, an AI-generated daily summary and an economic calendar. In a team of 3 developers, I was responsible for every front: the Go microservice with Redis for real-time data, the NestJS back-end and the Next.js 16 front-end.",
        tags: [
          { label: "Go", primary: true },
          { label: "WebSocket" },
          { label: "Redis" },
          { label: "NestJS" },
          { label: "Next.js" },
        ],
      },
      {
        id: "neotributaria",
        year: "2025",
        name: "NeoTributarIA",
        href: "https://neotributaria.com.br/",
        description:
          "SaaS built at TITAN that uses AI APIs to automate tax analysis and obligations. Back-end in NestJS and TypeScript, organized in modules.",
        tags: [{ label: "NestJS", primary: true }, { label: "TypeScript" }, { label: "AI APIs" }],
      },
      {
        id: "erp",
        year: "2025",
        name: "TITAN Commercial ERP",
        private: true,
        description:
          "Internal system of TITAN's commercial board. It replaced spreadsheets with a visual lead funnel, client portfolio, follow-up calendar and real-time dashboards, and the team uses it every day. Active prospecting and lead generation, once done by hand in about 3 hours, now take 3 minutes. The weekly meeting, once confusing and 1h30 long, now takes 30 minutes without losing information.",
        tags: [
          { label: "React", primary: true },
          { label: "NestJS" },
          { label: "Supabase" },
          { label: "PostgreSQL" },
        ],
      },
      {
        id: "api-agendamento",
        year: "2024",
        name: "Scheduling API",
        href: "https://github.com/viRafael/API-Servicos",
        description:
          "REST scheduling API with JWT authentication, Google Calendar sync, real-time notifications over Socket.io, Stripe payments with webhooks and queues with Bull and Redis.",
        tags: [
          { label: "NestJS", primary: true },
          { label: "Prisma" },
          { label: "Stripe" },
          { label: "Redis" },
          { label: "Docker" },
        ],
      },
    ],
  },
  footer:
    "Design and code by me, built with Next.js and TypeScript. Typeface: [Inter](https://rsms.me/inter/).",
};
