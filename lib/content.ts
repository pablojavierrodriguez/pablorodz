/**
 * content.ts: Single source of truth for all professional data.
 * UI components import from here; translations.ts handles display strings.
 */

// ─── SITE URL HELPER ─────────────────────────────────────────────────────────
export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '')
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`
  }
  return 'https://pablorodz.vercel.app'
}

// ─── PROFILE ─────────────────────────────────────────────────────────────────
export const profile = {
  name: 'Pablo Javier Rodríguez',
  handle: 'pablorodz',
  email: 'pabjrodriguez@gmail.com',
  avatar: '/images/pablo-portrait-dark.jpg',
  avatarLight: '/images/pablo-portrait.jpg',
  cv: {
    en: '/cv/Pablo-Javier-Rodriguez-CV-EN.pdf',
    es: '/cv/Pablo-Javier-Rodriguez-CV-ES.pdf',
  },
  links: {
    github: 'https://github.com/pablojavierrodriguez',
    linkedin: 'https://linkedin.com/in/pablojavierrodriguez',
  },
}

// ─── LIVING SYSTEM INDEX (own projects / repos) ───────────────────────────────
export interface SystemProject {
  id: string
  name: string
  lifecycle: { es: string; en: string }
  links: {
    github?: string
    demo?: string
    npm?: string
  }
  previewImage?: {
    src: { es: string; en: string }
    alt: { es: string; en: string }
  }
}

export const systems: SystemProject[] = [
  {
    id: 'gripm',
    name: 'gripm',
    lifecycle: { es: 'Producción · v1.16.0', en: 'Production · v1.16.0' },
    links: {
      github: 'https://github.com/pablojavierrodriguez/gripm',
      demo: 'https://gripm.vercel.app',
      npm: 'https://www.npmjs.com/package/@gripm/board',
    },
    previewImage: {
      src: {
        es: '/images/projects/gripm-board.png',
        en: '/images/projects/gripm-board-en.png',
      },
      alt: {
        es: 'Captura real del tablero Kanban local-first de gripm en producción',
        en: 'Live screenshot of the gripm local-first Kanban workspace in production',
      },
    },
  },
  {
    id: 'gripm-playbook',
    name: 'gripm-playbook',
    lifecycle: { es: 'Activo · v3.4.0 · OSS', en: 'Active · v3.4.0 · OSS' },
    links: {
      github: 'https://github.com/pablojavierrodriguez/gripm-playbook',
      npm: 'https://www.npmjs.com/package/@gripm/playbook',
    },
  },
  {
    id: 'c3admin',
    name: 'c3admin',
    lifecycle: { es: 'En producción · Primer cliente activo', en: 'In production · First client live' },
    links: {},
  },
  {
    id: 'dom',
    name: 'DOM',
    lifecycle: { es: 'Uso diario · Local-first PWA', en: 'Daily driver · Local-first PWA' },
    links: {},
  },
]

// ─── PROFESSIONAL EXPERIENCE (Chronological timeline) ─────────────────────────
export interface ExperienceEntry {
  id: string
  title: { es: string; en: string }
  company: string
  period: { es: string; en: string }
  isCurrent?: boolean
  summary: { es: string; en: string }
  outcomes?: { es: string; en: string; shortEs?: string; shortEn?: string }[]
}

export const experience: ExperienceEntry[] = [
  {
    id: 'solutions-architect',
    title: { es: 'Arquitecto de Soluciones', en: 'Solutions Architect' },
    company: 'Personal (ex Telecom Argentina)',
    period: { es: 'Jun 2026 - Presente', en: 'Jun 2026 - Present' },
    isCurrent: true,
    summary: {
      es: 'Arquitectura de soluciones OSS (tickets, órdenes y workflows): límites entre plataformas, contratos de integración y evolución hacia TM Forum ODA.',
      en: 'OSS solution architecture (tickets, orders, and workflows): platform boundaries, integration contracts, and evolution toward TM Forum ODA.',
    },
    outcomes: [
      {
        es: 'Contratos de integración, boundaries OSS y evolución a TM Forum ODA (en curso)',
        en: 'OSS integration contracts, platform boundaries & TM Forum ODA (ongoing)',
        shortEs: 'Boundaries OSS y TM Forum ODA (en curso)',
        shortEn: 'OSS boundaries & TM Forum ODA (ongoing)',
      },
    ],
  },
  {
    id: 'technical-product-owner',
    title: { es: 'Technical Product Owner · OSS Core', en: 'Technical Product Owner · OSS Core' },
    company: 'Telecom Argentina',
    period: { es: 'Mar 2023 - Jun 2026', en: 'Mar 2023 - Jun 2026' },
    summary: {
      es: 'Ownership end-to-end de la ticketera OSS core (BMC Helix ITSM + NetOps), incluida la migración de la app core en 2025 sin interrumpir la operación.',
      en: 'End-to-end ownership of the core OSS ticketing platform (BMC Helix ITSM + NetOps), including the 2025 core app migration without operational disruption.',
    },
    outcomes: [
      {
        es: '+25% automatización ITSM / -15% delivery time (2026)',
        en: '+25% ITSM automation / -15% delivery time (2026)',
        shortEs: '+25% automatización / -15% delivery (2026)',
        shortEn: '+25% automation / -15% delivery (2026)',
      },
      {
        es: 'Reemplazo app OSS core sin impacto operativo (2025)',
        en: 'Core OSS app replacement with zero disruption (2025)',
        shortEs: 'Reemplazo app OSS core (2025)',
        shortEn: 'Core OSS app replacement (2025)',
      },
      {
        es: '~20% reducción FTE en assurance (2024)',
        en: '~20% assurance FTE reduction (2024)',
        shortEs: '~20% reducción FTE (2024)',
        shortEn: '~20% FTE reduction (2024)',
      },
    ],
  },
  {
    id: 'business-analyst-po',
    title: { es: 'Business Analyst & Product Owner · OSS', en: 'Business Analyst & Product Owner · OSS' },
    company: 'Telecom Argentina',
    period: { es: 'Feb 2022 - Feb 2023', en: 'Feb 2022 - Feb 2023' },
    summary: {
      es: 'Discovery basado en datos y priorización del backlog técnico y funcional del ecosistema OSS entre negocio, ingeniería y operaciones.',
      en: 'Data-driven discovery and technical/functional backlog prioritization for the OSS ecosystem across business, engineering, and operations.',
    },
    outcomes: [
      { es: '+25% KPIs de UX', en: '+25% UX KPIs' },
      { es: '~30% eficiencia de sprints', en: '~30% sprint efficiency' },
    ],
  },
  {
    id: 'process-analyst',
    title: { es: 'Analista Sr. de Mejora Continua (CTO)', en: 'Sr. Continuous Improvement Analyst (CTO)' },
    company: 'Telecom Argentina',
    period: { es: 'Jun 2019 - Ene 2022', en: 'Jun 2019 - Jan 2022' },
    summary: {
      es: 'Convergencia post-fusión Telecom + Cablevisión en el ámbito CTO: un único sistema de tickets para la operación combinada.',
      en: 'Post-merger Telecom + Cablevisión convergence under CTO: a single ticketing system for the combined operation.',
    },
    outcomes: [
      {
        es: '3.500+ usuarios migrados sin interrupciones',
        en: '3,500+ users migrated with zero disruption',
      },
    ],
  },
  {
    id: 'cto-processes',
    title: { es: 'Analista de Mejora Continua y Procesos (CTO)', en: 'Continuous Improvement & Process Analyst (CTO)' },
    company: 'Cablevisión - Fibertel / Telecom Argentina',
    period: { es: 'Oct 2016 - Jun 2019', en: 'Oct 2016 - Jun 2019' },
    summary: {
      es: 'Definición, documentación y optimización de procesos clave en el ámbito CTO, conectando áreas técnicas con operaciones comerciales B2C y B2B.',
      en: 'Defined, documented, and optimized key CTO processes bridging technical teams with B2C and B2B commercial operations.',
    },
    outcomes: [
      {
        es: 'Optimización de procesos CTO · Operaciones B2C y B2B',
        en: 'CTO process optimization · B2C & B2B operations',
        shortEs: 'Procesos CTO · Ops B2C/B2B',
        shortEn: 'CTO processes · B2C/B2B ops',
      },
    ],
  },
  {
    id: 'cablevision',
    title: { es: 'Atención al cliente, calidad, procesos y scripting B2C', en: 'B2C Customer Service, Quality, Processes & Scripting' },
    company: 'Cablevisión - Fibertel',
    period: { es: 'Mar 2008 - Sep 2016', en: 'Mar 2008 - Sep 2016' },
    summary: {
      es: 'Recorrido por atención al cliente, calidad y procesos B2C de soporte técnico (2008 - 2013), seguido por rediseño integral de procedimientos y scripting técnico (2013 - 2016).',
      en: 'Progressed across B2C customer service, quality, and technical support processes (2008 - 2013), followed by full redesign of B2C technical support procedures and scripting (2013 - 2016).',
    },
    outcomes: [
      {
        es: 'Rediseño de soporte técnico B2C: mejora de FCR y AHT',
        en: 'B2C technical support redesign: improved FCR and AHT',
      },
    ],
  },
]

// ─── EDUCATION & CREDENTIALS ──────────────────────────────────────────────────
export const education = {
  degrees: [
    {
      degree: { es: 'Licenciatura en Publicidad, Comunicación y Marketing', en: 'Bachelor\'s in Advertising, Communication & Marketing' },
      institution: 'Universidad Nacional de Lomas de Zamora (UNLZ)',
      period: '2015',
    },
  ],
  certifications: [
    'Introduction to Model Context Protocol (MCP) · Anthropic',
    'Atlassian Agile Project Management Professional',
    'Product Management Basics · Pendo.io',
    'Product Manager & Data Analytics · Coderhouse',
    'ITIL® Foundation & PPO · Xelere',
    'LeSS (Large-Scale Scrum) Practitioner',
  ],
}

// ─── RECRUITER SCREENING FACTS & SKILLS MATRIX ───────────────────────────────
export interface RecruiterFacts {
  workMode: { es: string; en: string }
  hiringModels: { es: string[]; en: string[] }
  availability: { es: string; en: string }
  noticePeriod: { es: string; en: string }
  location: {
    country: string
    timezone: string
    overlap: { es: string; en: string }
  }
  languages: {
    name: { es: string; en: string }
    level: { es: string; en: string }
    cefr: string
  }[]
  targetRoles: { es: string[]; en: string[] }
  notLookingFor: { es: string[]; en: string[] }
}

export const recruiterFacts: RecruiterFacts = {
  workMode: {
    es: '100% Remoto',
    en: '100% Remote',
  },
  hiringModels: {
    es: [
      'Cualquier modalidad de contratación mientras sea 100% remota (contractor global, EOR o relación de dependencia)',
      'Freelance B2B selectivo por proyecto (arquitectura, workflows, integraciones y entrega end-to-end)',
    ],
    en: [
      'Open to any hiring model as long as the role is 100% remote (global contractor, EOR, or direct full-time employment)',
      'Selective project-based B2B freelance engagements (architecture, workflows, integrations, and end-to-end delivery)',
    ],
  },
  availability: {
    es: 'Abierto a conversaciones para roles remotos de arquitectura o producto técnico, y proyectos freelance B2B selectivos.',
    en: 'Open to conversations for remote architecture or technical product roles, plus selective B2B freelance engagements.',
  },
  noticePeriod: {
    es: 'Preaviso estándar (2 a 4 semanas) para roles full-time; disponibilidad selectiva para proyectos freelance B2B.',
    en: 'Standard notice period (2-4 weeks) for full-time roles; selective availability for B2B freelance projects.',
  },
  location: {
    country: 'Argentina',
    timezone: 'America/Argentina/Buenos_Aires (ART, UTC-3)',
    overlap: {
      es: 'Solapamiento completo con EE. UU. y Américas; solapamiento parcial con Europa (mañana ART / tarde CET).',
      en: 'Full working-hours overlap with US & Americas; partial overlap with Europe (ART morning / CET afternoon).',
    },
  },
  languages: [
    {
      name: { es: 'Español', en: 'Spanish' },
      level: { es: 'Nativo', en: 'Native' },
      cefr: 'Native',
    },
    {
      name: { es: 'Inglés', en: 'English' },
      level: {
        es: 'Intermedio Alto (B2) · Fluidez profesional escrita y oral',
        en: 'Upper-Intermediate (B2) · Professional working proficiency (written & spoken)',
      },
      cefr: 'B2',
    },
  ],
  targetRoles: {
    es: [
      'Solutions Architect',
      'Integration Architect / Enterprise Architect',
      'Technical Product Manager / Technical Product Owner',
      'Product Architect / AI-Enabled Systems Architect',
      'Consultoría y entrega B2B freelance (sistemas internos, workflows e integraciones)',
    ],
    en: [
      'Solutions Architect',
      'Integration Architect / Enterprise Architect',
      'Technical Product Manager / Technical Product Owner',
      'Product Architect / AI-Enabled Systems Architect',
      'B2B freelance architecture & delivery (internal systems, workflows, and integrations)',
    ],
  },
  notLookingFor: {
    es: ['Roles presenciales o híbridos con asistencia obligatoria a oficina'],
    en: ['Onsite-only or mandatory-office hybrid roles'],
  },
}

export interface SkillGroup {
  id: string
  domain: { es: string; en: string }
  skills: string[]
  evidenceIds: string[]
}

export const skillsMatrix: SkillGroup[] = [
  {
    id: 'enterprise-architecture',
    domain: {
      es: 'Arquitectura de Soluciones e Integraciones Enterprise',
      en: 'Solutions & Enterprise Integration Architecture',
    },
    skills: [
      'System of Record (SoR) Boundaries',
      'Event-Driven & Async Integrations',
      'API-First Contracts & Idempotency',
      'TM Forum ODA (Open Digital Architecture)',
      'Enterprise EAM / ERP Decoupling (IBM MAS, SAP S/4HANA)',
      'Architecture Decision Records (ADRs)',
    ],
    evidenceIds: ['solutions-architect', 'technical-product-owner', 'eam', 'oss'],
  },
  {
    id: 'telecom-oss-itsm',
    domain: {
      es: 'Telecom OSS, ITSM y Operaciones a Escala',
      en: 'Telecom OSS, ITSM & Operations at Scale',
    },
    skills: [
      'BMC Helix ITSM & NetOps',
      'Work Order Management (WOM) & Workforce Management (WFM)',
      'Zero-Disruption Core Platform Migrations (3,500+ users)',
      'ITSM Automation & Predictive AI Workflows',
      'ITIL Foundation & PPO',
    ],
    evidenceIds: ['solutions-architect', 'technical-product-owner', 'process-analyst', 'oss'],
  },
  {
    id: 'product-delivery',
    domain: {
      es: 'Product Management Técnico & Delivery',
      en: 'Technical Product Management & Delivery',
    },
    skills: [
      'Data-Driven Discovery & KPI Ownership',
      'Technical Backlog Prioritization',
      'Cross-Functional Alignment (Business, Engineering, Ops)',
      'LeSS (Large-Scale Scrum) & Agile Delivery',
      'UX & Process Redesign (FCR / AHT optimization)',
    ],
    evidenceIds: ['technical-product-owner', 'business-analyst-po', 'cto-processes', 'cablevision'],
  },
  {
    id: 'software-ai-mcp',
    domain: {
      es: 'Ingeniería de Software, Local-First & Agentes IA (MCP)',
      en: 'Software Engineering, Local-First & AI Agents (MCP)',
    },
    skills: [
      'Model Context Protocol (MCP) Servers & Agent Harnesses',
      'TypeScript, Node.js, React 18/19, Next.js 16, Vite',
      'PostgreSQL, Supabase, Row-Level Security (RLS), RBAC',
      'Local-First Architecture (IndexedDB, Outbox Sync, Git-backed SoR)',
      'PWA & Capacitor Android Delivery',
      'Deterministic CI Quality Gates & Automated Testing',
    ],
    evidenceIds: ['gripm', 'gripm-playbook', 'dom', 'c3admin'],
  },
]
