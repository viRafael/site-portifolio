import type { Dictionary } from "./types";

export const pt: Dictionary = {
  meta: {
    title: "Rafael Vieira | Desenvolvedor full-stack NestJS, UFBA, Salvador",
    description:
      "Desenvolvedor full-stack em Salvador (BA) e estudante de Sistemas de Informação na UFBA. APIs com NestJS e TypeScript. Pesquisador no Aries Lab (PIBIC/CNPq), autor do AriesLinter (SBES 2025).",
    shortDescription: "Desenvolvedor full-stack com NestJS e TypeScript. UFBA, Salvador (BA).",
    siteName: "Rafael Vieira",
    keywords: [
      "Rafael Vieira",
      "desenvolvedor full-stack",
      "desenvolvedor back-end",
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
    skipToContent: "Pular para o conteúdo",
    navLabel: "Seções",
    socialLabel: "Contato e redes",
    opensInNewTab: "abre em nova aba",
    privateProject: "Privado",
    viewSource: "abrir projeto",
    languageSwitch: { label: "Switch to English", href: "/en", text: "EN" },
  },
  sidebar: {
    role: "Desenvolvedor full-stack",
    tagline: "Desenvolvo back-ends em NestJS e pesquiso como testar melhor o código que escrevo.",
    summary:
      "Estudante de Sistemas de Informação na UFBA, em Salvador. Diretor comercial da TITAN, empresa júnior de Engenharia da Computação.",
    resume: { label: "Baixar currículo", href: "/curriculo-portugues.pdf" },
    emailLabel: "Falar comigo",
  },
  nav: [
    { id: "sobre", label: "Sobre" },
    { id: "experiencia", label: "Experiência" },
    { id: "projetos", label: "Projetos" },
  ],
  about: {
    title: "Sobre",
    paragraphs: [
      "Sou estudante de Sistemas de Informação na [UFBA](https://www.ufba.br) e desenvolvedor full-stack, com foco em **NestJS, Node.js e TypeScript** no back-end. Trabalho principalmente no servidor (APIs RESTful, filas assíncronas, integração com serviços externos) e entrego a interface em React e Next.js quando o projeto exige.",
      "Na pesquisa, integro o **Aries Lab** com bolsa PIBIC/CNPq. Lá desenvolvi o [AriesLinter](#projetos), ferramenta de análise estática que detecta test smells em Java, apresentada no **SBES 2025**, com menção honrosa no SBES 2026. Também estudo IA e LLMs e uso essas ferramentas no desenvolvimento do dia a dia.",
      "Na [TITAN](#experiencia), empresa júnior (uma empresa gerida por estudantes, com clientes), atuo em paralelo como desenvolvedor back-end de um SaaS e como diretor comercial. Essa combinação de código e gestão me ensinou a entender o problema do cliente antes de abrir o editor.",
    ],
    stats: [
      { value: "SBES 2025", label: "artigo publicado e apresentado" },
      { value: "17", label: "regras de test smells no AriesLinter" },
      { value: "3h → 3min", label: "prospecção ativa no ERP da TITAN" },
    ],
  },
  experience: {
    title: "Experiência",
    resumeLink: "Currículo completo em PDF →",
    items: [
      {
        id: "dev-titan",
        period: ["jan. 2025", "até hoje"],
        since: "2025-01",
        role: "Desenvolvedor Back-end",
        organization: "TITAN · Empresa júnior de Engenharia da Computação da UFBA",
        organizationHref: "https://titanjr.com.br",
        description:
          "Desenvolvo o back-end do **NeoTributarIA**, SaaS de automação tributária com integração a APIs de IA, em Node.js, NestJS e TypeScript. Também construí o ERP interno da diretoria comercial (gestão de leads, carteira de clientes e agenda de follow-up), que substituiu planilhas, reduziu a prospecção ativa de cerca de 3 horas para 3 minutos e encurtou a reunião semanal de 1h30 para 30 minutos, sem perder informação.",
        tags: [
          { label: "NestJS", primary: true },
          { label: "Node.js" },
          { label: "TypeScript" },
          { label: "APIs de IA" },
        ],
      },
      {
        id: "diretor-titan",
        period: ["nov. 2025", "até hoje"],
        since: "2025-11",
        role: "Diretor Comercial",
        organization: "TITAN · Empresa júnior de Engenharia da Computação da UFBA",
        organizationHref: "https://titanjr.com.br",
        trajectory: "Trajetória: Consultor → Gerente → Diretor Comercial",
        description:
          "Lidero a área comercial da empresa júnior. Reformulei o funil de vendas e as etapas de diagnóstico e fechamento, implementei um sistema de indicação e prospecção ativa e conduzi a reformulação da identidade visual e dos processos internos.",
        tags: [
          { label: "Liderança de equipe", primary: true },
          { label: "Gestão comercial" },
          { label: "Funil de vendas" },
          { label: "Prospecção ativa" },
        ],
      },
      {
        id: "aries",
        period: ["set. 2024", "até hoje"],
        since: "2024-09",
        role: "Bolsista de Iniciação Científica",
        badge: "CNPq · PIBIC",
        organization: "Aries Lab · UFBA",
        description:
          "Desenvolvo, com pesquisadores de mestrado e doutorado, ferramentas de análise estática de código. Principal entrega: o AriesLinter, linter em tempo real que detecta test smells em Java. O artigo foi apresentado no **SBES 2025**, com menção honrosa no SBES 2026, e o artefato está publicado no Zenodo.",
        tags: [
          { label: "Java", primary: true },
          { label: "Análise estática" },
          { label: "Checkstyle" },
          { label: "Pesquisa acadêmica" },
        ],
      },
      {
        id: "ufba",
        period: ["2024", "até hoje"],
        since: "2024-01",
        role: "Bacharelado em Sistemas de Informação",
        organization: "Universidade Federal da Bahia · UFBA",
        description:
          "Foco em Engenharia de Software e bancos de dados, com atuação simultânea em pesquisa científica (CNPq) e em empresa júnior.",
        tags: [],
      },
    ],
  },
  projects: {
    title: "Projetos",
    items: [
      {
        id: "arieslinter",
        year: "2024",
        name: "AriesLinter",
        href: "https://github.com/viRafael/arieslinter",
        badge: "SBES 2025",
        featured: true,
        description:
          "Linter em tempo real com 17 regras que detecta test smells em código Java, integrado a VS Code e IntelliJ e compatível com pipelines de CI/CD. Artigo *AriesLinter: Sniffing Test Smells Before They Happen* apresentado no **SBES 2025**, com artefato no Zenodo.",
        tags: [
          { label: "Java", primary: true },
          { label: "Checkstyle" },
          { label: "Extensão VS Code" },
          { label: "Plugin IntelliJ" },
        ],
      },
      {
        id: "panorama",
        year: "2025",
        name: "Panorama Marcos",
        href: "https://panorama.eduardofontana.dev/",
        description:
          "Plataforma SaaS de mercado financeiro por assinatura: cotações tick a tick via WebSocket, chat entre investidores, resumo diário gerado por IA e calendário econômico. Em uma equipe de 3 desenvolvedores, fui responsável por todas as frentes: o microserviço em Go com Redis para os dados em tempo real, o back-end em NestJS e o front-end em Next.js 16.",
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
          "SaaS desenvolvido na TITAN que usa APIs de IA para automatizar análises e obrigações fiscais. Back-end em NestJS e TypeScript, organizado em módulos.",
        tags: [
          { label: "NestJS", primary: true },
          { label: "TypeScript" },
          { label: "APIs de IA" },
        ],
      },
      {
        id: "erp",
        year: "2025",
        name: "ERP Comercial Titan",
        private: true,
        description:
          "Sistema interno da diretoria comercial da TITAN. Substituiu planilhas por funil de leads visual, carteira de clientes, agenda de follow-up e dashboards em tempo real, e é usado pelo time no dia a dia. A prospecção ativa e a geração de leads, antes feitas à mão em cerca de 3 horas, agora levam 3 minutos. A reunião semanal, antes confusa e com 1h30, dura 30 minutos sem perder informação.",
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
        name: "API de Agendamento",
        href: "https://github.com/viRafael/API-Servicos",
        description:
          "API REST de agendamento com autenticação JWT, sincronização com Google Calendar, notificações em tempo real via Socket.io, pagamentos Stripe com webhooks e filas com Bull e Redis.",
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
    "Design e código por mim, feitos com Next.js e TypeScript. Tipografia: [Inter](https://rsms.me/inter/).",
};
