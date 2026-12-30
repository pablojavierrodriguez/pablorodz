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
  role: {
    es: 'Arquitecto de Soluciones y Productos',
    en: 'Solutions & Product Architect',
  },
  location: {
    country: 'Argentina',
    timezone: 'ART (UTC-3)',
    remote: true,
  },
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
    src: string
    alt: { es: string; en: string }
    caption: { es: string; en: string }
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
      src: '/images/projects/gripm-board.png',
      alt: {
        es: 'Captura real del tablero Kanban local-first de gripm en producción',
        en: 'Live screenshot of the gripm local-first Kanban workspace in production',
      },
      caption: {
        es: 'gripm.vercel.app · Interfaz web local-first sincronizada con backlog Markdown en Git',
        en: 'gripm.vercel.app · Local-first web workspace synced with Git Markdown backlog',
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
  companyUrl?: string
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
    companyUrl: 'https://www.linkedin.com/company/personalargentina/',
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
    companyUrl: 'https://www.linkedin.com/company/personalargentina/',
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
    companyUrl: 'https://www.linkedin.com/company/personalargentina/',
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
    companyUrl: 'https://www.linkedin.com/company/personalargentina/',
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
      status: { es: 'Completado', en: 'Completed' },
    },
  ],
  certifications: [
    'Introduction to Model Context Protocol (MCP) · Anthropic',
    'ITIL® Foundation & PPO · Xelere',
    'LeSS (Large-Scale Scrum) Practitioner',
    'Atlassian Agile Project Management Professional Certificate',
    'Product Manager Certification · Coderhouse',
    'Data Analytics Certification · Coderhouse',
  ],
}
