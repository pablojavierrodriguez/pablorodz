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
    instagram: 'https://instagram.com/pablojvrodriguez',
    x: 'https://x.com/pablitorodz',
  },
}

// ─── THESIS ──────────────────────────────────────────────────────────────────
export const thesis = {
  es: 'Diseño y construyo soluciones de software y productos digitales que funcionan. Ayudo a startups, empresas y emprendedores a transformar ideas y necesidades de negocio en sistemas sólidos, simples y listos para operar.',
  en: 'I design and build software solutions and digital products that work. I help startups, businesses, and founders turn ideas and operational needs into solid, simple, and production-ready systems.',
}

// ─── LIVING SYSTEM INDEX (own projects / repos) ───────────────────────────────
export type SystemStatus =
  | 'production'
  | 'active-oss'
  | 'incubating'
  | 'private-teaser'

export interface SystemProject {
  id: string
  index: string          // e.g. "01.01"
  name: string
  tagline: { es: string; en: string }
  domain: { es: string; en: string }
  status: SystemStatus
  visibility: 'open-source' | 'private' | 'private-upcoming-oss'
  lifecycle: { es: string; en: string }
  description: { es: string; en: string }
  topology: string       // ASCII/text architecture diagram
  stack: string[]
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
  productView: { es: string; en: string }
  archView: { es: string; en: string }
}

export const systems: SystemProject[] = [
  {
    id: 'gripm',
    index: '01.01',
    name: 'gripm',
    tagline: {
      es: 'Verified Delivery Cockpit para Tech Leads y AI Builders. Agents ship to ready; humans ship to done.',
      en: 'The Verified Delivery Cockpit for Tech Leads & AI Builders. Agents ship to ready; humans ship to done.',
    },
    domain: {
      es: 'AI & Agentic Workflows · Verified Delivery',
      en: 'AI & Agentic Workflows · Verified Delivery',
    },
    status: 'production',
    visibility: 'open-source',
    lifecycle: { es: 'Producción · v1.16.0', en: 'Production · v1.16.0' },
    description: {
      es: 'Backlog local-first en Git, servidor MCP nativo y cockpit visual para equipos que trabajan con agentes de IA (Cursor, Claude Code, Antigravity). Con gates mecánicos de verificación antes de pasar a producción.',
      en: 'Local-first Git backlog, native MCP server, and visual cockpit for teams shipping with AI coding agents (Cursor, Claude Code, Antigravity), backed by mechanical verification gates.',
    },
    topology:
      '[AI Agent / IDE] ⇄ JSON-RPC · stdio (MCP) ⇄ [Gripm CLI Daemon]\n          ↓ FS Watcher & Sync Engine ↓\n[Local Git Repo / .md Backlog] ⇄ [React 18 Web Cockpit :4100]',
    stack: ['TypeScript', 'Model Context Protocol (MCP)', 'React 18', 'Vite', 'Tailwind CSS', 'Node.js CLI', 'npm @gripm/board'],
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
    productView: {
      es: 'Tu roadmap no debería vivir en servidores ajenos. Gripm mantiene el trabajo de producto e ingeniería junto al código: local-first, versionable con Git, y listo para agentes de IA. Adoptable en menos de 1 minuto vía npx.',
      en: "Your roadmap shouldn't live on someone else's servers. Gripm keeps product and engineering work alongside your code: local-first, versionable with Git, and ready for AI agents. Adoptable in under 1 minute via npx.",
    },
    archView: {
      es: 'Servidor MCP nativo (JSON-RPC sobre stdio) que expone herramientas de lectura/escritura del backlog a cualquier agente compatible. Motor de sincronización reactivo basado en FS watcher. UI React 18 con servidor de desarrollo Vite que persiste en localStorage. Sin base de datos externa, sin red, sin servicios cloud.',
      en: 'Native MCP server (JSON-RPC over stdio) exposing backlog read/write tools to any compatible agent. Reactive sync engine based on FS watcher. React 18 UI with Vite dev server persisting to localStorage. No external database, no network, no cloud services.',
    },
  },
  {
    id: 'gripm-playbook',
    index: '01.02',
    name: 'gripm-playbook',
    tagline: {
      es: 'Gates mecánicos anti-slop para agentes de IA y QA en contexto limpio (zero-dependency CLI + GitHub Action).',
      en: 'Deterministic anti-slop gates for AI coding agents and clean-context QA (zero-dependency CLI + GitHub Action).',
    },
    domain: {
      es: 'Delivery Governance · Deterministic Quality Gates',
      en: 'Delivery Governance · Deterministic Quality Gates',
    },
    status: 'active-oss',
    visibility: 'open-source',
    lifecycle: { es: 'Activo · v3.4.0 · OSS', en: 'Active · v3.4.0 · OSS' },
    description: {
      es: 'CLI Node.js sin dependencias externas y GitHub Action que detectan atajos de agentes de IA (test.only, assertions borradas, @ts-ignore, God-Files, doc drift y bloat de instrucciones) con exit codes deterministas.',
      en: 'Zero-dependency Node.js CLI and GitHub Action that catch AI coding shortcuts (test.only, deleted assertions, @ts-ignore, God-Files, doc drift, instruction bloat) with deterministic exit codes.',
    },
    topology:
      '[PM Orchestrator] → Handoff Contract\n          ↓\n[Principal Engineer] → Audit Gate → [Rigorous QA Auditor]\n          ↓                                    ↓\n[UX Designer Gate] ←──── Review Loop ──────────┘',
    stack: ['Agentic Workflows', 'Dynamic Role Prompting', 'Sub-Agent Lifecycle Management', 'Git Quality Gates', 'Static UX Auditing', 'npm @gripm/playbook'],
    links: {
      github: 'https://github.com/pablojavierrodriguez/gripm-playbook',
      npm: 'https://www.npmjs.com/package/@gripm/playbook',
    },
    productView: {
      es: 'Convierte cualquier IDE con IA en un equipo de ingeniería autónomo con responsabilidades claras, roles adaptativos y puertas de calidad verificables. Sin overhead burocrático, con toda la estructura que necesita un equipo de software de alto rendimiento.',
      en: 'Turns any AI-powered IDE into an autonomous engineering team with clear responsibilities, adaptive roles, and verifiable quality gates. No bureaucratic overhead, all the structure a high-performance software team needs.',
    },
    archView: {
      es: 'Conjunto de prompts de sistema versionados en Markdown que definen contratos de comportamiento para cada rol. El orquestador (PM) divide el trabajo en sub-tareas con criterios de aceptación formales. Cada subagente opera dentro de su dominio con un protocolo de handoff explícito antes de pasar al siguiente rol.',
      en: 'A set of Markdown-versioned system prompts defining behavioral contracts for each role. The PM Orchestrator decomposes work into subtasks with formal acceptance criteria. Each sub-agent operates within its domain with an explicit handoff protocol before passing to the next role.',
    },
  },
  {
    id: 'c3admin',
    index: '01.03',
    name: 'c3admin',
    tagline: {
      es: 'Plataforma SaaS multi-tenant para gestión de organizaciones y comunidades.',
      en: 'Multi-tenant SaaS platform for organizations and communities.',
    },
    domain: {
      es: 'Enterprise SaaS · Multi-Tenant Architecture · Ops Automation',
      en: 'Enterprise SaaS · Multi-Tenant Architecture · Ops Automation',
    },
    status: 'production',
    visibility: 'private',
    lifecycle: { es: 'En producción · Primer cliente activo', en: 'In production · First client live' },
    description: {
      es: 'Plataforma SaaS multi-tenant para gestionar organizaciones y comunidades, con control de acceso estricto por rol, auditoría de eventos y versión móvil en PWA y Android.',
      en: 'Multi-tenant SaaS platform for organizations and communities, with strict role-based access, event auditing, and mobile support across PWA and Android.',
    },
    topology:
      '[React + PWA / Capacitor] -> [RBAC & Tenant Isolation] -> [Supabase / Event Audit Log]',
    stack: ['React', 'TypeScript', 'Supabase', 'PWA', 'Capacitor (Android)', 'RBAC'],
    links: {},
    productView: {
      es: 'Una plataforma para centralizar operaciones de organizaciones y comunidades sin sacrificar control ni visibilidad.',
      en: 'A platform to centralize operations for organizations and communities without sacrificing control or visibility.',
    },
    archView: {
      es: 'Arquitectura multi-tenant sobre Supabase con control de acceso granular por rol, auditoría de eventos y despliegue web PWA + Android con Capacitor.',
      en: 'Multi-tenant architecture on Supabase with granular role-based access, event auditing, and PWA + Android delivery via Capacitor.',
    },
  },
  {
    id: 'dom',
    index: '01.04',
    name: 'DOM',
    tagline: {
      es: 'App de finanzas personales local-first sin suscripciones ni custodia.',
      en: 'Local-first personal finance PWA with zero paywalls and zero custody.',
    },
    domain: {
      es: 'Personal Finance · Local-First PWA · BYO-Cloud',
      en: 'Personal Finance · Local-First PWA · BYO-Cloud',
    },
    status: 'production',
    visibility: 'open-source',
    lifecycle: { es: 'Uso diario · Local-first PWA', en: 'Daily driver · Local-first PWA' },
    description: {
      es: 'App de finanzas personales offline-first con IndexedDB local, sincronización opcional BYO-Cloud en Supabase y bot de Telegram. Captura en una línea y proyección mensual real.',
      en: 'Offline-first personal finance app on local IndexedDB, with optional BYO-Cloud Supabase sync and Telegram bot. One-line expense capture and real monthly cashflow projection.',
    },
    topology:
      '[React PWA] -> [Local IndexedDB] -> [Optional BYO Supabase Sync + Telegram Bot]',
    stack: ['React', 'TypeScript', 'IndexedDB', 'PWA', 'Supabase (BYO-Cloud)', 'Telegram Bot'],
    links: {
      github: 'https://github.com/pablojavierrodriguez/dom-personalfinances',
    },
    productView: {
      es: 'Sin suscripciones ni custodia: tus datos viven en tu dispositivo y solo se sincronizan con tu propia nube si lo elegís.',
      en: 'Zero paywalls, zero custody: your data lives on your device and syncs only to your own cloud if you choose.',
    },
    archView: {
      es: 'PWA offline-first respaldada en IndexedDB local con sincronización opcional BYO-Cloud en Supabase y bot de Telegram.',
      en: 'Offline-first PWA backed by local IndexedDB with optional BYO-Cloud Supabase sync and Telegram bot.',
    },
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
  outcomes?: { es: string; en: string }[]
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
        es: 'Contratos de integración y boundaries OSS alineados a TM Forum ODA',
        en: 'OSS integration contracts and platform boundaries aligned to TM Forum ODA',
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
      { es: '+25% automatización ITSM · -15% delivery time (2026)', en: '+25% ITSM automation · -15% delivery time (2026)' },
      { es: '~20% reducción FTE en assurance (2024)', en: '~20% assurance FTE reduction (2024)' },
      { es: 'Reemplazo app OSS core 2025 sin interrupción operativa', en: '2025 core OSS app replacement with zero disruption' },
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
    'Atlassian Agile Project Management Professional Certificate',
    'Product Management Basics Certification · Pendo.io',
    'Product Manager Certification · Coderhouse',
    'Data Analytics Certification · Coderhouse',
    'ITIL® Foundation & PPO · Xelere',
    'LeSS (Large-Scale Scrum) Practitioner',
    'Tableau & Excel Data Processing · Coderhouse',
  ],
}

// ─── BUSINESS STAGES (Scenarios & Decisions) ─────────────────────────────────
export interface BusinessStage {
  id: string
  number: string
  badge: { es: string; en: string }
  title: { es: string; en: string }
  decision: { es: string; en: string }
  tradeoff: { es: string; en: string }
  metric: { es: string; en: string }
}

export const stages: BusinessStage[] = [
  {
    id: 'startup-01',
    number: '01',
    badge: { es: 'Fase 0→1 · Startups', en: '0→1 Phase · Startups' },
    title: { es: 'Velocidad de validación', en: 'Validation speed' },
    decision: {
      es: 'Monolito modular sobre infraestructura simple: validar la propuesta antes de escalar.',
      en: 'A modular monolith on simple infrastructure: validate the proposal before scaling.',
    },
    tradeoff: {
      es: 'La escala masiva se posterga; los límites entre módulos se mantienen limpios.',
      en: 'Massive scale waits; module boundaries stay clean.',
    },
    metric: { es: 'Time-to-value < 3 semanas', en: 'Time-to-value < 3 weeks' },
  },
  {
    id: 'enterprise-noc',
    number: '02',
    badge: { es: 'Escala Enterprise · Operación crítica', en: 'Enterprise Scale · Critical Ops' },
    title: { es: 'Continuidad operativa', en: 'Operational continuity' },
    decision: {
      es: 'Integración event-driven con una fuente única de registro y contratos claros entre sistemas.',
      en: 'Event-driven integration with a single source of record and clear contracts between systems.',
    },
    tradeoff: {
      es: 'Más validación y observabilidad antes de cada salida a producción.',
      en: 'More validation and observability before every production release.',
    },
    metric: { es: '−25% MTTR · 130k+ incidentes/mes', en: '−25% MTTR · 130k+ incidents/mo' },
  },
  {
    id: 'local-first-ai',
    number: '03',
    badge: { es: 'Privacidad & IA · Local-first', en: 'Privacy & AI · Local-first' },
    title: { es: 'Datos bajo control del usuario', en: 'Data under user control' },
    decision: {
      es: 'Arquitectura local-first conectada a agentes vía MCP; la nube queda como respaldo cifrado opcional.',
      en: 'A local-first architecture wired to agents via MCP; the cloud stays as an optional encrypted backup.',
    },
    tradeoff: {
      es: 'Sincronizar entre dispositivos exige cifrar en el cliente (AES-GCM).',
      en: 'Cross-device sync requires client-side encryption (AES-GCM).',
    },
    metric: { es: 'Adopción < 60s vía npx', en: 'Adoption < 60s via npx' },
  },
]

// ─── PRINCIPLES (How I work) ─────────────────────────────────────────────────
export interface Principle {
  id: string
  number: string
  title: { es: string; en: string }
  line: { es: string; en: string }
}

export const principles: Principle[] = [
  {
    id: 'open-standards',
    number: '01',
    title: { es: 'Interoperabilidad y estándares abiertos', en: 'Open standards & interoperability' },
    line: {
      es: 'Interfaces limpias y formatos abiertos (Markdown, SQLite, OpenAPI) antes de acoplar un proveedor.',
      en: 'Clean interfaces and open formats (Markdown, SQLite, OpenAPI) before coupling to a vendor.',
    },
  },
  {
    id: 'humans-and-agents',
    number: '02',
    title: { es: 'Diseño para personas y agentes', en: 'Design for humans & agents' },
    line: {
      es: 'Una misma lógica de dominio, expuesta a personas por la UI y a agentes por contratos tipados (MCP, REST).',
      en: 'One domain logic, exposed to people through the UI and to agents through typed contracts (MCP, REST).',
    },
  },
  {
    id: 'purposeful-simplicity',
    number: '03',
    title: { es: 'Simplicidad con propósito', en: 'Purposeful simplicity' },
    line: {
      es: 'La solución más simple que resuelve el problema con solidez; escalar solo cuando la demanda real lo justifique.',
      en: 'The simplest solution that reliably solves the problem; scale only when real demand justifies it.',
    },
  },
  {
    id: 'end-to-end',
    number: '04',
    title: { es: 'Alineación entre negocio, UX y operación', en: 'Business, UX & operations alignment' },
    line: {
      es: 'Diseñar el flujo de punta a punta, no el componente aislado: el impacto se mide donde opera el sistema.',
      en: 'Design the end-to-end flow, not the isolated component: impact is measured where the system operates.',
    },
  },
]
