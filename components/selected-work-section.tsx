'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/lib/language-context'
import { useLiveStats } from '@/lib/use-live-stats'
import { systems } from '@/lib/content'
import { ArrowUpRightIcon, ChevronDownIcon, ChevronUpIcon } from '@/components/icons'

interface BoundaryRow {
  domain: { es: string; en: string }
  owner: string
  contract: { es: string; en: string }
}

interface CaseStudy {
  id: string
  code: string
  title: { es: string; en: string }
  summary: { es: string; en: string }
  tags: string[]
  problem: { es: string; en: string }
  architecture: { es: string; en: string }
  tradeoffs: { es: string; en: string }[]
  boundaries: BoundaryRow[]
  outcomes: { es: string; en: string }[]
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'eam-erp-decoupling',
    code: 'CASE 01',
    title: {
      es: 'Desacoplamiento entre operaciones de campo y registros financieros (EAM ↔ ERP)',
      en: 'Decoupling Field Operations from Financial Ledgers (EAM ↔ ERP)',
    },
    summary: {
      es: 'Arquitectura transicional para sincronizar activos físicos y mantenimiento con un ERP financiero sin crear dependencias circulares ni frenar la operación diaria.',
      en: 'Transitional integration architecture syncing physical assets and daily maintenance with a core financial ERP without circular dependencies or blocking field execution.',
    },
    tags: ['EAM / ERP Boundaries', 'Async Sync', 'State Machines', 'CAPEX / OPEX'],
    problem: {
      es: 'Dos sistemas críticos —una suite de gestión de activos (IBM MAS) y un ERP central (SAP S/4HANA)— necesitaban compartir ciclo de vida de activos, proyectos de capital y mantenimiento diario sin duplicar fuentes de verdad ni acoplar fallos.',
      en: 'Two mission-critical systems—an Enterprise Asset Management suite (IBM MAS) and a core ERP (SAP S/4HANA)—needed to share lifecycle data across capital projects and daily maintenance without circular dependencies or blocking field execution.',
    },
    architecture: {
      es: 'Definición de un blueprint de integración transicional (ADD-001 / ADR-001) con límites estrictos de Sistema de Registro: los estados operativos y jerarquías de activos viven en el EAM, disparando compromisos financieros asíncronos y auditables hacia el ERP.',
      en: 'Defined a transitional integration blueprint (ADD-001 / ADR-001) establishing strict System of Record ownership—keeping operational states and asset hierarchies in the EAM while triggering asynchronous, auditable financial commitments in the ERP.',
    },
    tradeoffs: [
      {
        es: 'Consistencia eventual auditable frente a llamadas síncronas acopladas, evitando bloqueos en campo durante picos de carga o ventanas contables.',
        en: 'Auditable eventual consistency over tightly coupled synchronous calls, keeping field operations moving during peak load or accounting windows.',
      },
      {
        es: 'Capa de integración transicional acotada en el tiempo en lugar de un cutover big-bang, reduciendo riesgo en flujos CAPEX/OPEX activos.',
        en: 'Time-boxed transitional integration layer instead of a big-bang cutover, lowering delivery risk on live CAPEX/OPEX workflows.',
      },
    ],
    boundaries: [
      {
        domain: { es: 'Estados operativos y jerarquía de activos', en: 'Operational states & asset hierarchies' },
        owner: 'EAM (IBM MAS)',
        contract: { es: 'Eventos de ciclo de vida y cierre', en: 'Lifecycle & completion events' },
      },
      {
        domain: { es: 'Compromisos financieros, compras y costos', en: 'Financial commitments & ledger posting' },
        owner: 'ERP (SAP S/4HANA)',
        contract: { es: 'Validación presupuestaria y asientos', en: 'Budget validation & postings' },
      },
      {
        domain: { es: 'Handoff transicional entre sistemas', en: 'Cross-system handoff' },
        owner: 'Integration Layer',
        contract: { es: 'Contratos idempotentes y auditoría', en: 'Idempotent contracts & audit trail' },
      },
    ],
    outcomes: [
      { es: 'Cero escrituras duales por entidad', en: 'Zero dual-write ambiguity per entity' },
      { es: 'Migración sin interrupción operativa', en: 'Zero-downtime transitional path' },
    ],
  },
  {
    id: 'event-driven-dispatch',
    code: 'CASE 02',
    title: {
      es: 'Orquestación de incidentes y despacho orientada a eventos',
      en: 'Event-Driven Incident & Dispatch Orchestration',
    },
    summary: {
      es: 'Unificación del ciclo de vida de incidentes bajo un modelo canónico y separación entre orquestación de órdenes (WOM) y despacho de equipos (WFM).',
      en: 'Unifying the incident lifecycle under a canonical data model and decoupling work order orchestration (WOM) from workforce scheduling and dispatch (WFM).',
    },
    tags: ['Event Normalization', 'WFM / WOM Decoupling', 'Open API Contracts', 'BMC Helix'],
    problem: {
      es: 'Herramientas fragmentadas de monitoreo, ticketing ITSM y despacho en campo generaban puntos ciegos, traspasos manuales y estados inconsistentes entre equipos.',
      en: 'Fragmented monitoring, ITSM ticketing, and field dispatch tools created operational blind spots, manual handoffs, and inconsistent status updates across teams.',
    },
    architecture: {
      es: 'Unificación del ciclo de incidentes bajo un modelo de datos canónico y separación explícita entre Workforce Management (quién/cuándo) y Work Order Management (qué/cómo). Contratos de fallas, cortes e incidentes estandarizados con Open APIs (referencia TM Forum) para que sistemas aguas abajo y alertas se suscriban limpiamente.',
      en: 'Unified the incident lifecycle under a canonical data model and separated Workforce Management (who/when) from Work Order Management (what/how). Standardized fault, outage, and incident payloads using open API contracts (TM Forum specs as reference standards) so downstream systems and automated alerts subscribe cleanly.',
    },
    tradeoffs: [
      {
        es: 'Mayor rigor en esquemas de eventos y máquinas de estado compartidas a cambio de desacoplar roadmaps entre plataformas.',
        en: 'Stricter discipline on event schemas and shared state machines in exchange for independent platform roadmaps.',
      },
      {
        es: 'Estandarización incremental sobre flujos críticos antes que reescrituras totales de legado.',
        en: 'Incremental standardization on high-volume flows rather than risky full legacy rewrites.',
      },
    ],
    boundaries: [
      {
        domain: { es: 'Detección, normalización e incidentes', en: 'Detection, normalization & incidents' },
        owner: 'ITSM (BMC Helix)',
        contract: { es: 'Payloads canónicos · Open API specs', en: 'Canonical payloads · Open API specs' },
      },
      {
        domain: { es: 'Orquestación de órdenes de trabajo', en: 'Work order orchestration' },
        owner: 'WOM Layer',
        contract: { es: 'Estado canónico de orden y SLA', en: 'Canonical order state & SLA' },
      },
      {
        domain: { es: 'Capacidad, agenda y despacho en campo', en: 'Capacity, routing & field dispatch' },
        owner: 'WFM Engine',
        contract: { es: 'Asignación y eventos de ejecución', en: 'Dispatch & execution events' },
      },
    ],
    outcomes: [
      { es: '+30% automatización ITSM → −25% MTTR', en: '+30% ITSM automation → −25% MTTR' },
      { es: 'Escala validada: 130k+ incidentes/mes', en: 'Validated scale: 130k+ monthly incidents' },
    ],
  },
]

export function SelectedWorkSection() {
  const { lang } = useLanguage()
  const { getStats } = useLiveStats()
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const gripm = systems[0]
  const playbook = systems[1]
  const gripmVersion = (getStats('gripm')?.version ?? '1.12.0').replace(/^v/, '')
  const playbookVersion = (getStats('gripm-playbook')?.version ?? '3.0.0').replace(/^v/, '')

  const gripmLayers = [
    {
      node: 'AI Agents / IDEs',
      detail: 'Cursor · Claude Code · Antigravity · Windsurf · OpenCode',
    },
    {
      node: 'MCP Server (stdio)',
      detail: 'JSON-RPC tool contracts for structured backlog workflows',
    },
    {
      node: 'Git Markdown Backlog',
      detail: 'Versioned specs and acceptance criteria next to code',
    },
    {
      node: 'Local Web Cockpit',
      detail: 'React 18 + Vite synced via FS watcher, zero cloud lock-in',
    },
  ]

  return (
    <section id="work" className="py-16 sm:py-20 border-b border-hairline scroll-mt-16 bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-2">
              {lang === 'es' ? '01 / Trabajo Seleccionado' : '01 / Selected Work'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight">
              {lang === 'es'
                ? 'Arquitectura de sistemas y producto open source'
                : 'Systems architecture & open-source product'}
            </h2>
          </div>
          <p className="text-xs font-mono text-ink-muted max-w-sm leading-relaxed">
            {lang === 'es'
              ? 'Dos casos de arquitectura resumidos (expandibles para ver detalle técnico) y mi proyecto open source activo.'
              : 'Two concise architecture case studies—expandable for full technical detail—alongside my active open-source product.'}
          </p>
        </div>

        {/* 2 Collapsible Case Studies */}
        <div className="space-y-4 mb-8">
          {CASE_STUDIES.map((cs) => {
            const isOpen = expandedId === cs.id
            return (
              <article
                key={cs.id}
                className="rounded-lg border border-hairline-strong bg-surface-1 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId((cur) => (cur === cs.id ? null : cs.id))}
                  aria-expanded={isOpen}
                  aria-controls={`case-${cs.id}`}
                  className="w-full px-5 sm:px-6 py-5 text-left hover:bg-surface-2/70 transition-colors cursor-pointer flex flex-col md:flex-row md:items-start justify-between gap-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="font-mono text-[11px] font-semibold text-accent shrink-0">
                        {cs.code}
                      </span>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-ink-primary tracking-tight">
                        {cs.title[lang]}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm text-ink-secondary leading-relaxed max-w-3xl">
                      {cs.summary[lang]}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {cs.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] px-2 py-0.5 rounded border border-hairline bg-canvas text-ink-secondary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent shrink-0 md:mt-0.5">
                    <span>
                      {isOpen
                        ? lang === 'es'
                          ? 'Ocultar detalle'
                          : 'Hide details'
                        : lang === 'es'
                          ? 'Ver arquitectura'
                          : 'Read details'}
                    </span>
                    {isOpen ? <ChevronUpIcon size={14} /> : <ChevronDownIcon size={14} />}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`case-${cs.id}`}
                    className="border-t border-hairline grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-hairline bg-canvas/50"
                  >
                    <div className="lg:col-span-6 p-5 sm:p-6 space-y-5">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                          {lang === 'es' ? 'El problema' : 'The problem'}
                        </p>
                        <p className="text-sm text-ink-secondary leading-relaxed">
                          {cs.problem[lang]}
                        </p>
                      </div>

                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-1">
                          {lang === 'es' ? 'La arquitectura' : 'The architecture'}
                        </p>
                        <p className="text-sm text-ink-primary leading-relaxed">
                          {cs.architecture[lang]}
                        </p>
                      </div>

                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-2">
                          {lang === 'es' ? 'Trade-offs' : 'Trade-offs'}
                        </p>
                        <ul className="space-y-2">
                          {cs.tradeoffs.map((item) => (
                            <li
                              key={item.en}
                              className="flex gap-2 text-xs sm:text-sm text-ink-secondary leading-relaxed"
                            >
                              <span className="font-mono text-accent shrink-0">→</span>
                              <span>{item[lang]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between gap-5">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-3">
                          {lang === 'es' ? 'Límites y contratos' : 'Boundaries & contracts'}
                        </p>
                        <div className="rounded-md border border-hairline-strong divide-y divide-hairline bg-surface-1 overflow-hidden">
                          <div className="grid grid-cols-12 px-3 py-2 bg-canvas/80 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                            <span className="col-span-5">{lang === 'es' ? 'Dominio' : 'Domain'}</span>
                            <span className="col-span-3">Owner</span>
                            <span className="col-span-4">{lang === 'es' ? 'Contrato' : 'Contract'}</span>
                          </div>
                          {cs.boundaries.map((row) => (
                            <div
                              key={row.owner}
                              className="grid grid-cols-12 px-3 py-2.5 text-xs items-start gap-2"
                            >
                              <span className="col-span-5 text-ink-primary font-medium leading-snug">
                                {row.domain[lang]}
                              </span>
                              <span className="col-span-3 font-mono text-[11px] text-accent font-medium">
                                {row.owner}
                              </span>
                              <span className="col-span-4 font-mono text-[11px] text-ink-secondary leading-snug">
                                {row.contract[lang]}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-hairline flex flex-wrap gap-2">
                        {cs.outcomes.map((o) => (
                          <span
                            key={o.en}
                            className="font-mono text-[11px] px-2.5 py-1 rounded bg-positive-subtle text-positive border border-hairline"
                          >
                            {o[lang]}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </article>
            )
          })}
        </div>

        {/* Third Equal Pillar: Open-Source Product & AI Tooling (gripm) */}
        <article
          id="gripm"
          className="scroll-mt-20 rounded-lg border border-hairline-strong bg-surface-1 overflow-hidden"
        >
          <div className="px-5 sm:px-6 py-3.5 border-b border-hairline bg-canvas/60 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[11px] font-semibold text-accent">
                {lang === 'es' ? 'OPEN SOURCE' : 'OPEN-SOURCE PRODUCT & AI TOOLING'}
              </span>
              <span className="text-hairline-strong">/</span>
              <span className="font-mono text-sm font-semibold text-ink-primary">gripm</span>
              <span className="font-mono text-[11px] px-2 py-0.5 rounded border border-hairline bg-surface-2 text-ink-secondary tabular-nums">
                @gripm/board v{gripmVersion}
              </span>
              <span className="font-mono text-[11px] px-2 py-0.5 rounded border border-hairline bg-surface-2 text-ink-secondary tabular-nums">
                @gripm/playbook v{playbookVersion}
              </span>
            </div>

            <div className="flex items-center gap-4 font-mono text-xs">
              {gripm.links.demo && (
                <a
                  href={gripm.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-accent hover:text-accent-hover transition-colors font-medium"
                >
                  <span>{lang === 'es' ? 'Demo' : 'Live Demo'}</span>
                  <ArrowUpRightIcon size={13} />
                </a>
              )}
              {gripm.links.github && (
                <a
                  href={gripm.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-secondary hover:text-ink-primary transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRightIcon size={13} />
                </a>
              )}
              {gripm.links.npm && (
                <a
                  href={gripm.links.npm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-secondary hover:text-ink-primary transition-colors"
                >
                  <span>npm</span>
                  <ArrowUpRightIcon size={13} />
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-hairline">
            <div className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between gap-4 bg-canvas/40">
              <div className="rounded-md border border-hairline-strong overflow-hidden bg-[#0c0e14]">
                <Image
                  src="/images/projects/gripm-board.png"
                  alt={gripm.previewImage?.alt[lang] ?? 'gripm workspace'}
                  width={1200}
                  height={750}
                  className="w-full h-auto block"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
                <span>npx @gripm/board</span>
                <span>{lang === 'es' ? 'Local-first · Sin base cloud' : 'Local-first · No cloud DB'}</span>
              </div>
            </div>

            <div className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between gap-6">
              <div>
                <p className="text-sm sm:text-[15px] text-ink-primary font-medium leading-relaxed">
                  {gripm.tagline[lang]}
                </p>
                <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
                  {gripm.description[lang]}
                </p>

                <div className="mt-5 rounded-md border border-hairline divide-y divide-hairline bg-canvas/60 overflow-hidden">
                  {gripmLayers.map((layer, idx) => (
                    <div key={layer.node} className="px-3.5 py-2.5 flex items-baseline gap-3">
                      <span className="font-mono text-[10px] text-accent shrink-0">
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <span className="font-mono text-xs font-medium text-ink-primary">
                          {layer.node}
                        </span>
                        <p className="font-mono text-[11px] text-ink-muted mt-0.5">
                          {layer.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-hairline space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-ink-secondary">
                    <strong className="font-mono text-ink-primary">{playbook.name}</strong> — {playbook.tagline[lang]}
                  </span>
                  {playbook.links.github && (
                    <a
                      href={playbook.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-accent hover:text-accent-hover shrink-0"
                    >
                      <span>GitHub</span>
                      <ArrowUpRightIcon size={12} />
                    </a>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['TypeScript', 'MCP (stdio)', 'React 18', 'Vite', 'Tailwind CSS', 'Node.js CLI'].map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] px-2 py-0.5 rounded border border-hairline bg-canvas text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
