export interface ArchitectureNode {
  id: string
  stage: string
  stageLabel: { es: string; en: string }
  title: string
  subtitle: { es: string; en: string }
  category: 'client' | 'gate' | 'engine' | 'storage'
  tag: string
  contractToNext?: {
    label: string
    protocol: string
    bidirectional?: boolean
  }
  productBadge?: { es: string; en: string }
  archBadge?: { es: string; en: string }
  resilienceFallback?: { es: string; en: string }
}

export interface TraceStepDefinition {
  step: number
  nodeId: string | string[]
  timeOffset: string
  category: ArchitectureNode['category']
  action: { es: string; en: string }
  detail: { es: string; en: string }
}

export interface SystemArchitecture {
  systemId: string
  title: { es: string; en: string }
  description: { es: string; en: string }
  pattern: { es: string; en: string }
  boundary: { es: string; en: string }
  latency: { es: string; en: string }
  layout: 'pipeline' | 'bifurcated'
  nodes: ArchitectureNode[]
  bifurcation?: {
    hubNodeId: string
    branches: {
      contract: string
      bidirectional?: boolean
      node: ArchitectureNode
    }[]
  }
  traceSteps?: TraceStepDefinition[]
}

export const CATEGORY_STYLES: Record<
  ArchitectureNode['category'],
  {
    badge: string
    dot: string
    borderHover: string
    activeRing: string
    activeBg: string
  }
> = {
  client: {
    badge: 'bg-lens-arch-subtle text-lens-arch border-hairline-strong',
    dot: 'bg-lens-arch',
    borderHover: 'hover:border-hairline-strong',
    activeRing: 'border-accent bg-surface-2',
    activeBg: 'bg-surface-2',
  },
  gate: {
    badge: 'bg-status-warn-subtle text-status-warn border-hairline-strong',
    dot: 'bg-status-warn',
    borderHover: 'hover:border-hairline-strong',
    activeRing: 'border-status-warn bg-surface-2',
    activeBg: 'bg-surface-2',
  },
  engine: {
    badge: 'bg-accent-subtle text-accent border-accent-border',
    dot: 'bg-accent',
    borderHover: 'hover:border-accent-border',
    activeRing: 'border-accent bg-surface-2',
    activeBg: 'bg-surface-2',
  },
  storage: {
    badge: 'bg-lens-product-subtle text-lens-product border-hairline-strong',
    dot: 'bg-lens-product',
    borderHover: 'hover:border-hairline-strong',
    activeRing: 'border-lens-product bg-surface-2',
    activeBg: 'bg-surface-2',
  },
}

export const TOPOLOGIES: Record<string, SystemArchitecture> = {
  gripm: {
    systemId: 'gripm',
    title: {
      es: 'Arquitectura de Orquestación Local-First & Protocolo MCP',
      en: 'Local-First Orchestration Architecture & MCP Protocol',
    },
    description: {
      es: 'Protocolo de comunicación bidireccional entre agentes de IA y el backlog local en disco, sin intermediarios ni exposición en la nube.',
      en: 'Bi-directional communication protocol between AI agents and local disk backlog, zero cloud exposure.',
    },
    pattern: {
      es: 'Local-First · MCP JSON-RPC',
      en: 'Local-First · MCP JSON-RPC',
    },
    boundary: {
      es: '100% Localhost · Zero Cloud',
      en: '100% Localhost · Zero Cloud',
    },
    latency: {
      es: '< 1ms IPC stdio / WebSocket',
      en: '< 1ms stdio / WebSocket IPC',
    },
    layout: 'bifurcated',
    nodes: [
      {
        id: 'agent-host',
        stage: '01',
        stageLabel: { es: 'Host Consumidor', en: 'Consumer Host' },
        title: 'AI Agent / IDE Host',
        subtitle: {
          es: 'Cursor, Claude Code, Antigravity o agentes headless invocando herramientas nativas.',
          en: 'Cursor, Claude Code, Antigravity, or headless agents invoking native tooling.',
        },
        category: 'client',
        tag: 'IDE Client Surface',
        productBadge: { es: 'Cero Costo de Nube', en: 'Zero Cloud Cost' },
        archBadge: { es: 'stdio JSON-RPC IPC', en: 'stdio JSON-RPC IPC' },
        resilienceFallback: {
          es: 'Host IDE desconectado ➔ Gripm CLI Daemon conserva estado en memoria. Reintentos automáticos con sincronización de diff al reconectar.',
          en: 'IDE Host disconnected ➔ Gripm CLI Daemon preserves in-memory queue. Reconnecting sessions receive zero-loss state diff.',
        },
        contractToNext: {
          label: 'Model Context Protocol (MCP)',
          protocol: 'JSON-RPC over stdio',
          bidirectional: true,
        },
      },
      {
        id: 'core-daemon',
        stage: '02',
        stageLabel: { es: 'Gateway Central', en: 'Core Gateway' },
        title: 'Gripm CLI Daemon',
        subtitle: {
          es: 'Servidor MCP local, reconciliador de estados y despachador de eventos atómicos en memoria.',
          en: 'Local MCP server, state reconciler, and atomic in-memory event dispatcher.',
        },
        category: 'engine',
        tag: 'IPC Router & Daemon',
        productBadge: { es: 'Soberanía en Localhost', en: 'Local Sovereignty' },
        archBadge: { es: 'Atomic In-Memory Router', en: 'Atomic In-Memory Router' },
        resilienceFallback: {
          es: 'Conexión MCP stdio interrumpida ➔ Fallback limpio al backlog Markdown local en disco (.md). Cero pérdida de datos.',
          en: 'MCP stdio connection severed ➔ Graceful fallback to local Markdown backlog on disk (.md). Zero data loss.',
        },
      },
    ],
    bifurcation: {
      hubNodeId: 'core-daemon',
      branches: [
        {
          contract: 'Local Filesystem Events (fs.watch)',
          bidirectional: true,
          node: {
            id: 'git-backlog',
            stage: '03A',
            stageLabel: { es: 'Persistencia Soberana', en: 'Sovereign Storage' },
            title: 'Local Git Repo (.md)',
            subtitle: {
              es: 'Tareas y backlog en Markdown versionados junto al código fuente del proyecto.',
              en: 'Markdown tasks and backlog versioned directly alongside application code in Git.',
            },
            category: 'storage',
            tag: 'Zero-Cloud Backlog',
            productBadge: { es: 'Control Soberano en Git', en: '100% Git Control' },
            archBadge: { es: 'fs.watch + Markdown AST', en: 'fs.watch + Markdown AST' },
            resilienceFallback: {
              es: 'Bloqueo de I/O en sistema de archivos ➔ Buffer volátil en RAM encola mutaciones con flush determinístico al liberar el lock.',
              en: 'Filesystem I/O lock detected ➔ In-memory RAM buffer enqueues mutations, flushing deterministically once lock is released.',
            },
          },
        },
        {
          contract: 'WebSocket / Local HTTP :4100',
          bidirectional: true,
          node: {
            id: 'web-cockpit',
            stage: '03B',
            stageLabel: { es: 'Superficie Visual', en: 'UI Surface' },
            title: 'React 18 Web Cockpit',
            subtitle: {
              es: 'Tablero Kanban local servido en localhost con sincronización instantánea y cero tracking.',
              en: 'Local Kanban board served on localhost with instant synchronization and zero tracking.',
            },
            category: 'client',
            tag: 'Local Vite UI',
            productBadge: { es: 'Cero Telemetría Externa', en: 'Zero Tracking Telemetry' },
            archBadge: { es: 'WebSocket Local :4100', en: 'Local WebSocket :4100' },
            resilienceFallback: {
              es: 'Desconexión de UI Localhost ➔ El Daemon CLI y los agentes de IA continúan operando al 100% de capacidad vía terminal.',
              en: 'Localhost UI disconnected ➔ CLI Daemon and AI agents continue at 100% capacity independently of web surface.',
            },
          },
        },
      ],
    },
    traceSteps: [
      {
        step: 0,
        nodeId: 'agent-host',
        timeOffset: '+0ms',
        category: 'client',
        action: {
          es: 'Acción de Cliente despachada vía Evento de UI / Agente',
          en: 'Client Action dispatched via UI Event / Agent',
        },
        detail: {
          es: 'IDE Host despacha tool call `gripm_list_tasks` hacia canal IPC local',
          en: 'IDE Host dispatches tool call `gripm_list_tasks` to local IPC channel',
        },
      },
      {
        step: 1,
        nodeId: 'core-daemon',
        timeOffset: '+3ms',
        category: 'engine',
        action: {
          es: 'Handshake verificado vía stdio JSON-RPC',
          en: 'Handshake verified via stdio JSON-RPC',
        },
        detail: {
          es: 'Core Daemon reconcilia estado en memoria y despacha mutación atómica',
          en: 'Core Daemon reconciles in-memory state and routes atomic mutation',
        },
      },
      {
        step: 2,
        nodeId: 'git-backlog',
        timeOffset: '+9ms',
        category: 'storage',
        action: {
          es: 'Local FS Watcher & Sync Engine sincronizado',
          en: 'Local FS Watcher & Sync Engine synchronized',
        },
        detail: {
          es: 'Escritura atómica en `.md` local + evento fs.watch propagado sin nube',
          en: 'Atomic write to local `.md` + fs.watch event propagated with zero cloud exposure',
        },
      },
      {
        step: 3,
        nodeId: 'web-cockpit',
        timeOffset: '+14ms',
        category: 'client',
        action: {
          es: 'Estado comprometido a Disco Local & WebSocket Cockpit',
          en: 'State committed to Local Disk / Ledger & WebSocket Cockpit',
        },
        detail: {
          es: 'Tablero Kanban local sincronizado en localhost:4100 en sub-milisegundo',
          en: 'Local Kanban board synchronized on localhost:4100 in sub-millisecond range',
        },
      },
    ],
  },
  'gripm-playbook': {
    systemId: 'gripm-playbook',
    title: {
      es: 'Pipeline Determinístico de Gobernanza y Handoff Multi-Agente',
      en: 'Deterministic Multi-Agent Governance & Continuous Handoff',
    },
    description: {
      es: 'Cadena formal de roles especializados con contratos de entrega tipados, compuertas de auditoría estricta y bucles de revisión.',
      en: 'Formal chain of specialized roles with typed delivery contracts, strict audit gates, and review loops.',
    },
    pattern: {
      es: 'Deterministic Multi-Agent Delivery Pipeline',
      en: 'Deterministic Multi-Agent Delivery Pipeline',
    },
    boundary: {
      es: 'Contratos de Handoff Formales + Quality Gates',
      en: 'Formal Handoff Contracts + Quality Gates',
    },
    latency: {
      es: 'Pre-Merge Gate Automatizado (< 5s)',
      en: 'Automated Pre-Merge Gate (< 5s)',
    },
    layout: 'pipeline',
    nodes: [
      {
        id: 'pm-orchestrator',
        stage: '01',
        stageLabel: { es: 'Estrategia Funcional', en: 'Functional Strategy' },
        title: '01. PM Orchestrator',
        subtitle: {
          es: 'Desglose de épicas, historias y criterios de aceptación Gherkin ejecutables.',
          en: 'Decomposition of epics, stories, and executable Gherkin acceptance criteria.',
        },
        category: 'client',
        tag: 'Spec & AC Authoring',
        productBadge: { es: 'Alineación de Negocio 100%', en: '100% Business Alignment' },
        archBadge: { es: 'Executable Gherkin Specs', en: 'Executable Gherkin Specs' },
        resilienceFallback: {
          es: 'Especificación ambigua o incompleta ➔ El pipeline se detiene antes de consumir recursos de desarrollo. Notificación automática de criterios faltantes.',
          en: 'Incomplete or ambiguous spec ➔ Delivery pipeline halts before engineering hours are spent. Missing criteria flagged automatically.',
        },
        contractToNext: {
          label: 'Handoff Formal de Especificación',
          protocol: 'Markdown Frontmatter + AC Checklist',
          bidirectional: false,
        },
      },
      {
        id: 'principal-engineer',
        stage: '02',
        stageLabel: { es: 'Construcción Central', en: 'Core Architecture' },
        title: '02. Principal Engineer',
        subtitle: {
          es: 'Diseño técnico, tipado estricto, implementación modular y suite de tests unitarios.',
          en: 'Technical design, strict types, modular implementation, and unit test suite.',
        },
        category: 'engine',
        tag: 'Code & Types Implementation',
        productBadge: { es: 'Entrega Predecible y Ágil', en: 'Predictable Swift Delivery' },
        archBadge: { es: 'Strict TypeScript Contracts', en: 'Strict TypeScript Contracts' },
        resilienceFallback: {
          es: 'Fallo de compilación o tipo "any" detectado ➔ Compuerta pre-merge bloqueada de inmediato. Cero código con advertencias llega a QA.',
          en: 'Compilation error or "any" type detected ➔ Pre-merge gate blocks commit immediately. Zero warning code reaches QA.',
        },
        contractToNext: {
          label: 'Compuerta de Entrega a Calidad',
          protocol: 'Pre-merge Zero-Warning Gate',
          bidirectional: false,
        },
      },
      {
        id: 'qa-auditor',
        stage: '03',
        stageLabel: { es: 'Compuerta de Calidad', en: 'Quality Gate' },
        title: '03. Rigorous QA Auditor',
        subtitle: {
          es: 'Auditoría de regresión estática, límites LOC, cobertura de invariantes y edge cases.',
          en: 'Static regression audit, LOC budgets, invariant coverage, and security checks.',
        },
        category: 'gate',
        tag: 'Static Analysis & Regressions',
        productBadge: { es: 'Cero Regresiones a Producción', en: 'Zero Production Regressions' },
        archBadge: { es: 'Static Analysis & LOC Budget', en: 'Static Analysis & LOC Budget' },
        resilienceFallback: {
          es: 'Compuerta QA detecta regresión o límite LOC excedido ➔ Bucle de feedback activado: rechazo formal con reporte de diagnóstico exacto.',
          en: 'QA gate detects regression or LOC budget breach ➔ Feedback loop triggered: formal rejection with precise diagnostic report.',
        },
        contractToNext: {
          label: 'Bucle de Revisión / Aprobación',
          protocol: 'Review Feedback Loop (Rejection / Sign-off)',
          bidirectional: true,
        },
      },
      {
        id: 'ux-designer',
        stage: '04',
        stageLabel: { es: 'Auditoría de Usabilidad', en: 'Usability Audit' },
        title: '04. UX Designer Gate',
        subtitle: {
          es: 'Validación heurística de interfaces, jerarquía visual, accesibilidad y diseño no frustrante.',
          en: 'Heuristic evaluation, visual hierarchy, accessibility, and non-frustrating UX design.',
        },
        category: 'gate',
        tag: 'Heuristics & Design Tokens',
        productBadge: { es: 'Experiencia Sin Fricción', en: 'Frictionless Experience' },
        archBadge: { es: 'Design Token Invariants', en: 'Design Token Invariants' },
        resilienceFallback: {
          es: 'Auditoría UX detecta fallo de contraste o inconsistencia de tokens ➔ Handoff bloqueado hasta subsanar regla heurística violada.',
          en: 'UX audit flags contrast or token inconsistency ➔ Handoff blocked until heuristic invariant is satisfied.',
        },
      },
    ],
    traceSteps: [
      {
        step: 0,
        nodeId: 'pm-orchestrator',
        timeOffset: '+0ms',
        category: 'client',
        action: {
          es: 'Desglose de Requerimientos & Criterios Gherkin',
          en: 'Requirement Breakdown & Gherkin Criteria',
        },
        detail: {
          es: 'Criterios de aceptación estructurados en Markdown frontmatter ejecutable',
          en: 'Executable acceptance criteria authored in structured Markdown frontmatter',
        },
      },
      {
        step: 1,
        nodeId: 'principal-engineer',
        timeOffset: '+5ms',
        category: 'engine',
        action: {
          es: 'Implementación Modular & Tipado Estricto',
          en: 'Modular Implementation & Strict Typing',
        },
        detail: {
          es: 'Construcción técnica modular sin tipos any y suite de tests unitarios',
          en: 'Modular engineering without any types and unit test suite verification',
        },
      },
      {
        step: 2,
        nodeId: 'qa-auditor',
        timeOffset: '+10ms',
        category: 'gate',
        action: {
          es: 'Auditoría Estática de Calidad & Cobertura',
          en: 'Static Quality Audit & Coverage Check',
        },
        detail: {
          es: 'Compuerta pre-merge: límites LOC respetados, cero warnings en compilador',
          en: 'Pre-merge gate: LOC budget limits verified, zero compiler warnings',
        },
      },
      {
        step: 3,
        nodeId: 'ux-designer',
        timeOffset: '+16ms',
        category: 'gate',
        action: {
          es: 'Validación Heurística & Tokens de Diseño',
          en: 'Heuristic Validation & Design Token Sign-off',
        },
        detail: {
          es: 'Aprobación de contraste WCAG AAA, jerarquía visual y accesibilidad',
          en: 'WCAG AAA contrast, visual hierarchy, and accessibility sign-off complete',
        },
      },
    ],
  },
  c3admin: {
    systemId: 'c3admin',
    title: {
      es: 'Topología Multi-Tenant Empresarial con Aislamiento Criptográfico',
      en: 'Enterprise Multi-Tenant Topology with Cryptographic Isolation',
    },
    description: {
      es: 'Aislamiento estricto de clientes desde el Edge Ingress hasta esquemas dedicados en base de datos, con registro inmutable de auditoría.',
      en: 'Strict tenant isolation from Edge Ingress down to dedicated database schemas with immutable event auditing.',
    },
    pattern: {
      es: 'Multi-Tenant · Edge RBAC',
      en: 'Multi-Tenant · Edge RBAC',
    },
    boundary: {
      es: 'Aislamiento por Esquema SQL',
      en: 'SQL Schema Isolation',
    },
    latency: {
      es: 'Sub-45ms Edge App Router',
      en: 'Sub-45ms Edge App Router',
    },
    layout: 'pipeline',
    nodes: [
      {
        id: 'edge-ingress',
        stage: '01',
        stageLabel: { es: 'Ingreso en el Edge', en: 'Edge Ingress' },
        title: 'Next.js App Router Edge',
        subtitle: {
          es: 'Resolución de subdominios, enrutamiento dinámico de organización y normalización de headers.',
          en: 'Subdomain resolution, dynamic tenant routing, and header normalization at edge.',
        },
        category: 'client',
        tag: 'Edge Routing & Ingress',
        productBadge: { es: 'Sub-45ms de Respuesta', en: 'Sub-45ms Response' },
        archBadge: { es: 'Next.js Edge Middleware', en: 'Next.js Edge Middleware' },
        resilienceFallback: {
          es: 'Aislamiento en el Edge activado ➔ Se sirve vista de organización en caché de solo lectura. Escrituras encoladas en cliente.',
          en: 'Edge isolation engaged ➔ Read-only cached tenant view served. Write operations queued in client buffer.',
        },
        contractToNext: {
          label: 'Resolución de Tenant & Claims',
          protocol: 'JWT Claims + Tenant Scope Check',
          bidirectional: false,
        },
      },
      {
        id: 'rbac-middleware',
        stage: '02',
        stageLabel: { es: 'Barrera de Seguridad', en: 'Security Boundary' },
        title: 'RBAC & Isolation Middleware',
        subtitle: {
          es: 'Validación criptográfica de sesión y confinamiento de alcance por organización.',
          en: 'Cryptographic session validation and strict per-organization scope confinement.',
        },
        category: 'gate',
        tag: 'Cryptographic Guard',
        productBadge: { es: 'Aislamiento Estricto de Clientes', en: 'Strict Client Isolation' },
        archBadge: { es: 'JWT Scope Confinement', en: 'JWT Scope Confinement' },
        resilienceFallback: {
          es: 'Fallo en barrera de seguridad ➔ Protocolo Fail-Closed: denegación inmediata 401/403. Cero riesgo de fuga entre inquilinos.',
          en: 'Security boundary fault ➔ Fail-Closed protocol: immediate 401/403 denial. Zero risk of cross-tenant data leakage.',
        },
        contractToNext: {
          label: 'Contexto de Ejecución Aislado',
          protocol: 'Strict Tenant Execution Context',
          bidirectional: false,
        },
      },
      {
        id: 'domain-services',
        stage: '03',
        stageLabel: { es: 'Servicios de Dominio', en: 'Core Services' },
        title: 'Business Logic Routes',
        subtitle: {
          es: 'Operaciones de dominio fuertemente tipadas sin capas ORM innecesarias, optimizadas para baja latencia.',
          en: 'Strongly-typed domain operations without ORM bloat, optimized for ultra-low latency.',
        },
        category: 'engine',
        tag: 'Typed Domain Engine',
        productBadge: { es: 'Alto Rendimiento Operativo', en: 'High-Throughput Services' },
        archBadge: { es: 'Typed Route Handlers', en: 'Typed Route Handlers' },
        resilienceFallback: {
          es: 'Sobrecarga de servicios de dominio ➔ Circuit breaker accionado. Tráfico redirigido a réplicas en standby con idempotencia.',
          en: 'Domain service overload ➔ Circuit breaker tripped. Traffic routed to standby replicas with idempotent execution keys.',
        },
        contractToNext: {
          label: 'Ruta de Búsqueda & Stream de Auditoría',
          protocol: 'Postgres Search Path + Immutable Audit Stream',
          bidirectional: true,
        },
      },
      {
        id: 'db-storage',
        stage: '04',
        stageLabel: { es: 'Persistencia Aislada', en: 'Isolated Data Layer' },
        title: 'PostgreSQL Multi-Schema & Audit Log',
        subtitle: {
          es: 'Aislamiento físico por esquema en base de datos con registro inmutable de mutaciones para cumplimiento.',
          en: 'Physical schema isolation per organization with immutable audit log for compliance.',
        },
        category: 'storage',
        tag: 'Multi-Schema Database',
        productBadge: { es: 'Auditoría Inmutable de Cumplimiento', en: 'Audit-Ready Compliance' },
        archBadge: { es: 'Postgres Schema Isolation', en: 'Postgres Schema Isolation' },
        resilienceFallback: {
          es: 'Pool de PostgreSQL saturado ➔ Degeneración graceful a réplica de lectura. Registro de auditoría persiste en buffer WAL de emergencia.',
          en: 'PostgreSQL connection pool exhausted ➔ Graceful degradation to read replica. Audit stream buffered to emergency WAL.',
        },
      },
    ],
    traceSteps: [
      {
        step: 0,
        nodeId: 'edge-ingress',
        timeOffset: '+0ms',
        category: 'client',
        action: {
          es: 'Ingress Request en Edge con Hostname de Organización',
          en: 'Edge Ingress Request with Organization Hostname',
        },
        detail: {
          es: 'Next.js App Router resuelve tenant.c3admin.com y normaliza headers',
          en: 'Next.js App Router resolves tenant.c3admin.com and normalizes headers',
        },
      },
      {
        step: 1,
        nodeId: 'rbac-middleware',
        timeOffset: '+4ms',
        category: 'gate',
        action: {
          es: 'Validación Criptográfica & Confinamiento de Scope',
          en: 'Cryptographic Validation & Scope Confinement',
        },
        detail: {
          es: 'Claims JWT verificados · Contexto confinado estrictamente a org_id',
          en: 'JWT claims verified · Context strictly confined to org_id boundary',
        },
      },
      {
        step: 2,
        nodeId: 'domain-services',
        timeOffset: '+11ms',
        category: 'engine',
        action: {
          es: 'Ejecución de Dominio Fuertemente Tipada',
          en: 'Strongly Typed Domain Execution',
        },
        detail: {
          es: 'Mutación ejecutada en sandbox de inquilino sin ORM bloat',
          en: 'Mutation executed in tenant sandbox without ORM bloat',
        },
      },
      {
        step: 3,
        nodeId: 'db-storage',
        timeOffset: '+24ms',
        category: 'storage',
        action: {
          es: 'Commit en Esquema PostgreSQL Aislado + Audit Stream',
          en: 'PostgreSQL Schema Isolation Commit + Audit Stream',
        },
        detail: {
          es: 'Postgres search_path fijado al esquema del inquilino + registro append-only',
          en: 'Postgres search_path pinned to tenant schema + append-only audit trail',
        },
      },
    ],
  },
  dom: {
    systemId: 'dom',
    title: {
      es: 'Motor Zero-Knowledge de Partida Doble en el Navegador',
      en: 'Client-Side Zero-Knowledge Double-Entry Engine',
    },
    description: {
      es: 'Toda la criptografía y las reglas contables se ejecutan en el navegador. El servidor nunca recibe datos en claro.',
      en: 'All cryptography and ledger invariants execute in-browser. Zero plaintext exposure to servers.',
    },
    pattern: {
      es: 'Zero-Knowledge Ledger',
      en: 'Zero-Knowledge Ledger',
    },
    boundary: {
      es: 'Cifrado Client-Side (AES-GCM)',
      en: 'Client-Side Crypto (AES-GCM)',
    },
    latency: {
      es: 'Instantáneo en Cliente',
      en: 'Instant Client In-Memory',
    },
    layout: 'pipeline',
    nodes: [
      {
        id: 'browser-ui',
        stage: '01',
        stageLabel: { es: 'Cliente Local', en: 'Local Surface' },
        title: 'Browser Client UI',
        subtitle: {
          es: 'Interfaz reactiva de captura contable, conciliación de cuentas y visualización patrimonial.',
          en: 'Reactive interface for transaction capture, account reconciliation, and balance visualization.',
        },
        category: 'client',
        tag: 'Local React Surface',
        productBadge: { es: 'Privacidad Absoluta de Datos', en: 'Absolute User Privacy' },
        archBadge: { es: 'In-Memory React 19 State', en: 'In-Memory React 19 State' },
        resilienceFallback: {
          es: 'Fallo de renderizado de UI ➔ El estado contable en memoria permanece inalterado. Recuperación limpia de sesión sin pérdida.',
          en: 'UI render crash ➔ In-memory ledger state remains intact. Session recovery executes cleanly without data corruption.',
        },
        contractToNext: {
          label: 'API Criptográfica Web Nativa',
          protocol: 'SubtleCrypto Web API (AES-256-GCM / PBKDF2)',
          bidirectional: false,
        },
      },
      {
        id: 'crypto-layer',
        stage: '02',
        stageLabel: { es: 'Sandpit Criptográfico', en: 'ZK Security Layer' },
        title: 'In-Memory Crypto Layer',
        subtitle: {
          es: 'Derivación de claves PBKDF2 y cifrado simétrico en memoria volátil del navegador.',
          en: 'Client-side PBKDF2 key derivation and symmetric encryption in volatile browser memory.',
        },
        category: 'gate',
        tag: 'Volatile In-Memory Sandbox',
        productBadge: { es: 'Cero Datos en Servidores', en: 'Zero Plaintext Server' },
        archBadge: { es: 'AES-256-GCM / PBKDF2', en: 'AES-256-GCM / PBKDF2' },
        resilienceFallback: {
          es: 'Fallo en WebCrypto SubtleCrypto ➔ Bloqueo inmediato de memoria. La transacción se cancela antes de exponer datos sin cifrar.',
          en: 'WebCrypto SubtleCrypto fault ➔ Immediate memory seal. Operation aborted before any plaintext can be exposed.',
        },
        contractToNext: {
          label: 'Payloads Validados Criptográficamente',
          protocol: 'Decrypted In-Memory Transaction Streams',
          bidirectional: false,
        },
      },
      {
        id: 'ledger-engine',
        stage: '03',
        stageLabel: { es: 'Motor Contable', en: 'Accounting Engine' },
        title: 'Double-Entry Ledger Engine',
        subtitle: {
          es: 'Validación determinística de partida doble: verificación estricta de suma cero (débitos = créditos).',
          en: 'Deterministic double-entry enforcement: strict zero-sum balancing (debits = credits).',
        },
        category: 'engine',
        tag: 'Balanced Invariant Validator',
        productBadge: { es: 'Cuadre Contable Garantizado', en: 'Guaranteed Ledger Balance' },
        archBadge: { es: 'Deterministic Σ(D)=Σ(C)', en: 'Deterministic Σ(D)=Σ(C)' },
        resilienceFallback: {
          es: 'Invariante de partida doble violada (Débitos ≠ Créditos) ➔ Rollback atómico instantáneo. Asientos desbalanceados son estrictamente rechazados.',
          en: 'Double-entry invariant violated (Debits ≠ Credits) ➔ Instant atomic rollback. Unbalanced entries are strictly rejected.',
        },
        contractToNext: {
          label: 'Transacciones Locales & Blobs Cifrados',
          protocol: 'IndexedDB Transactions + Encrypted Blob Sync',
          bidirectional: true,
        },
      },
      {
        id: 'idb-storage',
        stage: '04',
        stageLabel: { es: 'Persistencia Soberana', en: 'Sovereign Persistence' },
        title: 'IndexedDB / Encrypted Sync',
        subtitle: {
          es: 'Persistencia offline-first soberana en disco local con respaldo opcional de snapshots cifrados.',
          en: 'Sovereign offline-first local storage with optional zero-knowledge encrypted cloud backups.',
        },
        category: 'storage',
        tag: 'Client-Side Sovereign DB',
        productBadge: { es: '100% Offline Soberano', en: '100% Sovereign Offline' },
        archBadge: { es: 'Encrypted IndexedDB Blobs', en: 'Encrypted IndexedDB Blobs' },
        resilienceFallback: {
          es: 'Partición de red detectada ➔ El motor local-first IndexedDB con AES-GCM conserva el 100% de la integridad contable de partida doble.',
          en: 'Network partition ➔ AES-GCM local-first IndexedDB engine retains full double-entry ledger integrity.',
        },
      },
    ],
    traceSteps: [
      {
        step: 0,
        nodeId: 'browser-ui',
        timeOffset: '+0ms',
        category: 'client',
        action: {
          es: 'Captura Reactiva de Asiento Contable',
          en: 'Reactive Ledger Entry Capture',
        },
        detail: {
          es: 'Captura reactiva en memoria del cliente con validación instantánea de formulario',
          en: 'Reactive client in-memory capture with instant form type validation',
        },
      },
      {
        step: 1,
        nodeId: 'crypto-layer',
        timeOffset: '+2ms',
        category: 'gate',
        action: {
          es: 'Sandpit Criptográfico & Cifrado AES-256-GCM',
          en: 'Cryptographic Sandpit & AES-256-GCM Cipher',
        },
        detail: {
          es: 'Derivación de clave PBKDF2 y cifrado en memoria volátil del navegador',
          en: 'PBKDF2 key derivation and symmetric encryption in volatile browser memory',
        },
      },
      {
        step: 2,
        nodeId: 'ledger-engine',
        timeOffset: '+6ms',
        category: 'engine',
        action: {
          es: 'Verificación Estricta de Partida Doble',
          en: 'Strict Double-Entry Invariant Verification',
        },
        detail: {
          es: 'Verificación determinística de suma cero: Σ(Débitos) === Σ(Créditos)',
          en: 'Deterministic zero-sum balance: Σ(Debits) === Σ(Credits) enforced',
        },
      },
      {
        step: 3,
        nodeId: 'idb-storage',
        timeOffset: '+11ms',
        category: 'storage',
        action: {
          es: 'Persistencia Offline Soberana en IndexedDB',
          en: 'Sovereign Offline Persistence in IndexedDB',
        },
        detail: {
          es: 'Blob cifrado guardado en disco local con cero transmisión de texto plano',
          en: 'Encrypted blob committed to local disk with zero plaintext transmission',
        },
      },
    ],
  },
}
