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
    es: 'Arquitecto de Soluciones y Creador de Productos Digitales',
    en: 'Solutions Architect & Digital Products Builder',
  },
  location: {
    country: 'Argentina',
    timezone: 'ART (UTC-3)',
    remote: true,
  },
  email: 'pabjrodriguez@gmail.com',
  avatar: '/images/pablo-portrait.jpg',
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
      es: 'Espacio de trabajo ágil y soberano para desarrolladores y agentes de IA.',
      en: 'Sovereign agile workspace for developers and AI agents.',
    },
    domain: {
      es: 'AI & Agentic Workflows · Agile Tooling',
      en: 'AI & Agentic Workflows · Agile Tooling',
    },
    status: 'production',
    visibility: 'open-source',
    lifecycle: { es: 'Producción · v1.12.0', en: 'Production · v1.12.0' },
    description: {
      es: 'Workspace local-first para gestionar backlogs de ingeniería y producto, iteraciones y releases directamente en Git. Da a los agentes de IA (Cursor, Claude Code, Antigravity) especificaciones estructuradas y criterios de aceptación verificables sin mover el roadmap a servicios cloud de terceros.',
      en: 'A local-first workspace for managing engineering and product backlogs, iterations, and releases alongside your code in Git. Gives AI agents (Cursor, Claude Code, Antigravity) structured specifications and verifiable acceptance criteria without moving your roadmap to third-party cloud services.',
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
      es: 'Framework de ingeniería autónoma multi-agente con roles especializados.',
      en: 'Autonomous multi-agent engineering framework with specialized roles.',
    },
    domain: {
      es: 'Agile Methodology · AI Orchestration · Prompt Engineering',
      en: 'Agile Methodology · AI Orchestration · Prompt Engineering',
    },
    status: 'active-oss',
    visibility: 'open-source',
    lifecycle: { es: 'Activo · v3.0.0 · OSS', en: 'Active · v3.0.0 · OSS' },
    description: {
      es: 'Marco de trabajo con roles adaptativos (PM Orchestrator, Principal Engineer, Rigorous QA Auditor, World-class UX Designer) y contratos de handoff verificables para orquestación de subagentes en ciclos de desarrollo acelerados por IA.',
      en: 'An agile framework with adaptive roles (PM Orchestrator, Principal Engineer, Rigorous QA Auditor, World-class UX Designer) and verifiable handoff contracts for orchestrating sub-agents in AI-accelerated development cycles.',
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
      es: 'Plataforma operacional empresarial multi-tenant con auditoría de eventos.',
      en: 'Multi-tenant enterprise operations platform with event auditing.',
    },
    domain: {
      es: 'Enterprise SaaS · Multi-Tenant Architecture · Ops Automation',
      en: 'Enterprise SaaS · Multi-Tenant Architecture · Ops Automation',
    },
    status: 'private-teaser',
    visibility: 'private',
    lifecycle: { es: 'En producción · Propietario', en: 'In production · Proprietary' },
    description: {
      es: 'Panel de control administrativo integral con analítica en tiempo real, control de acceso basado en roles (RBAC estricto con aislamiento de tenant), automatización de flujos operativos y registro de auditoría de eventos.',
      en: 'Comprehensive administrative control panel with real-time analytics, strict role-based access control (RBAC with tenant isolation), operational workflow automation, and event audit logging.',
    },
    topology:
      '[Next.js App Router Edge] → [RBAC Middleware / Tenant Isolation Layer]\n          ↓                                    ↓\n[Business Logic API Routes] → [Event Stream / Audit Log]\n          ↓\n[PostgreSQL · Multi-Schema Tenant Model]',
    stack: ['Next.js App Router', 'TypeScript', 'PostgreSQL', 'Tailwind CSS', 'Strict RBAC', 'Event Audit Webhooks'],
    links: {},
    productView: {
      es: 'Una plataforma para centralizar operaciones empresariales sin sacrificar control ni visibilidad. Cada acción queda registrada, cada rol está estrictamente delimitado y los flujos de trabajo se automatizan sin código adicional.',
      en: 'A platform to centralize business operations without sacrificing control or visibility. Every action is logged, every role is strictly scoped, and workflows are automated without extra code.',
    },
    archView: {
      es: 'Modelo de multi-tenancy basado en esquemas de PostgreSQL con middleware de aislamiento en el edge. Control de acceso con RBAC granular a nivel de recurso. Log de auditoría implementado como event stream inmutable con webhooks de salida. Sin ORM, queries con tipado estricto para operaciones críticas.',
      en: 'Multi-tenancy model based on PostgreSQL schemas with edge-layer isolation middleware. Granular resource-level RBAC. Audit log implemented as an immutable event stream with outbound webhooks. No ORM, strictly typed queries for critical operations.',
    },
  },
  {
    id: 'dom',
    index: '01.04',
    name: 'DOM',
    tagline: {
      es: 'Motor de finanzas personales zero-knowledge con contabilidad de partida doble.',
      en: 'Zero-knowledge personal finance engine with double-entry bookkeeping.',
    },
    domain: {
      es: 'Fintech · Privacy-First · Local-First Systems',
      en: 'Fintech · Privacy-First · Local-First Systems',
    },
    status: 'incubating',
    visibility: 'private-upcoming-oss',
    lifecycle: { es: 'Incubación · Alfa privada', en: 'Incubating · Private alpha' },
    description: {
      es: 'Sistema autónomo de finanzas personales con privacidad absoluta: toda la encriptación ocurre en el cliente (AES-GCM), el servidor nunca ve datos sin cifrar. Motor contable de partida doble con soporte multi-moneda y almacenamiento local-first.',
      en: 'Autonomous personal finance system with absolute privacy: all encryption happens client-side (AES-GCM), the server never sees unencrypted data. Double-entry accounting engine with multi-currency support and local-first storage.',
    },
    topology:
      '[Browser UI] → [Client-Side AES-GCM Crypto Layer] → [Encrypted Payload]\n          ↓                      ↓\n[Local IndexedDB / SQLite]   [Optional Encrypted Cloud Sync]\n          ↓\n[Double-Entry Ledger Engine · Multi-Currency]',
    stack: ['TypeScript', 'Zero-Knowledge Cryptography (AES-GCM)', 'Double-Entry Bookkeeping Engine', 'Local-First DB (IndexedDB)', 'Multi-Currency Support'],
    links: {},
    productView: {
      es: 'Tu situación financiera personal no le pertenece a ninguna app ni servidor en la nube. DOM te devuelve ese control: todo lo que sabés sobre tu patrimonio vive en tu dispositivo, encriptado, sin que ningún tercero pueda acceder.',
      en: 'Your personal financial situation belongs to no app or cloud server. DOM gives that control back to you: everything you know about your finances lives on your device, encrypted, with no third party able to access it.',
    },
    archView: {
      es: 'Motor criptográfico client-side basado en AES-GCM con derivación de clave PBKDF2. Modelo contable de partida doble con validación de integridad de transacciones (suma cero por asiento). Persistencia en IndexedDB con snapshots encriptados opcionales. En fase de auditoría del motor antes de la liberación pública.',
      en: 'Client-side cryptographic engine based on AES-GCM with PBKDF2 key derivation. Double-entry accounting model with transaction integrity validation (zero-sum per entry). IndexedDB persistence with optional encrypted snapshots. Currently in engine audit phase before public release.',
    },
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
  outcomes?: { es: string; en: string }[]
}

export const experience: ExperienceEntry[] = [
  {
    id: 'solutions-architect',
    title: { es: 'Arquitecto de Soluciones', en: 'Solutions Architect' },
    company: 'Personal',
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
    company: 'Personal',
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
    title: { es: 'Sr. Business Analyst & Product Owner', en: 'Sr. Business Analyst & Product Owner' },
    company: 'Personal',
    period: { es: 'Feb 2022 - Feb 2023', en: 'Feb 2022 - Feb 2023' },
    summary: {
      es: 'Discovery basado en datos y priorización del backlog técnico y funcional entre negocio, ingeniería y operaciones.',
      en: 'Data-driven discovery and technical/functional backlog prioritization across business, engineering, and operations.',
    },
    outcomes: [
      { es: '+25% KPI de usabilidad', en: '+25% usability KPI' },
      { es: '+30% eficiencia de sprints', en: '+30% sprint efficiency' },
    ],
  },
  {
    id: 'process-analyst',
    title: { es: 'Analista Sr. de Procesos y Mejora Continua', en: 'Sr. Continuous Improvement & Process Analyst' },
    company: 'Personal',
    period: { es: 'Jun 2019 - Ene 2022', en: 'Jun 2019 - Jan 2022' },
    summary: {
      es: 'Convergencia post-fusión Telecom + Cablevisión: un único sistema de tickets para la operación combinada.',
      en: 'Post-merger Telecom + Cablevisión convergence: a single ticketing system for the combined operation.',
    },
    outcomes: [
      {
        es: '3.500+ usuarios migrados sin interrupciones',
        en: '3,500+ users migrated with zero disruption',
      },
    ],
  },
  {
    id: 'mediavint',
    title: { es: 'Co-fundador', en: 'Co-founder' },
    company: 'Mediavint',
    period: { es: 'Abr 2020 - Abr 2021', en: 'Apr 2020 - Apr 2021' },
    summary: {
      es: 'En paralelo: consultoría en comunicación y estrategia digital para emprendedores en etapa temprana.',
      en: 'In parallel: digital strategy and communication consulting for early-stage founders.',
    },
  },
  {
    id: 'cablevision',
    title: { es: 'Mejora continua, scripting y atención técnica', en: 'Continuous improvement, scripting & technical support' },
    company: 'Cablevisión · Fibertel',
    period: { es: '2008 - 2019', en: '2008 - 2019' },
    summary: {
      es: 'Tres roles en once años: procesos y mejora continua, scripting y atención técnica B2C.',
      en: 'Three roles across eleven years: process improvement, scripting, and B2C technical support.',
    },
    outcomes: [
      {
        es: 'Rediseño de atención técnica: mejora de FCR y AHT',
        en: 'Technical support redesign: better FCR and AHT',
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
