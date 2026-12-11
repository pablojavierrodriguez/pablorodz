'use client'

import { useState } from 'react'
import { useLanguage } from '@/lib/language-context'
import { ChevronDownIcon, ChevronUpIcon } from '@/components/icons'

interface OwnershipRow {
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
  context: { es: string; en: string }
  decision: { es: string; en: string }
  tradeoffs: { es: string; en: string }[]
  matrixTitle: { es: string; en: string }
  ownershipMatrix: OwnershipRow[]
  outcomes: { es: string; en: string }[]
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'eam-erp-sor',
    code: 'ADR-01',
    title: {
      es: 'Integración transicional y límites de responsabilidad entre EAM y ERP',
      en: 'Transitional integration and ownership boundaries between EAM and ERP',
    },
    summary: {
      es: 'Definición de responsabilidades claras entre la gestión de activos de red (IBM MAS) y los flujos financieros/contables (SAP S/4HANA) para CAPEX y OPEX.',
      en: 'Defining clear ownership between network asset operations (IBM MAS) and financial/procurement flows (SAP S/4HANA) across CAPEX and OPEX.',
    },
    tags: ['IBM MAS', 'SAP S/4HANA', 'CAPEX / OPEX', 'Integration'],
    context: {
      es: 'Cuando los maestros de activos y estados operativos se duplican entre el EAM y el ERP, aparecen desvíos contables, fricción en campo y dependencias punto a punto difíciles de mantener.',
      en: 'When asset master data and operational states are duplicated across EAM and ERP, teams end up with reconciliation drift, field bottlenecks, and brittle point-to-point dependencies.',
    },
    decision: {
      es: 'Establecer una arquitectura transicional con contratos explícitos: el EAM es dueño del ciclo técnico del activo y las órdenes de trabajo; el ERP gobierna compras, imputación presupuestaria y cierre contable, evitando escrituras cruzadas.',
      en: 'Establish a transitional architecture with explicit integration contracts: EAM owns technical asset lifecycle and work execution, while ERP governs procurement, budget validation, and accounting close—eliminating dual-write ambiguity.',
    },
    tradeoffs: [
      {
        es: 'Consistencia eventual auditable sobre sincronización síncrona acoplada, para evitar fallos en cascada durante picos operativos.',
        en: 'Auditable eventual consistency over tightly coupled synchronous calls, preventing cascading failures during peak load.',
      },
      {
        es: 'Capa transicional acotada en el tiempo en lugar de un reemplazo big-bang, reduciendo el riesgo sobre flujos CAPEX/OPEX en operación.',
        en: 'A time-boxed transitional layer instead of a big-bang cutover, reducing risk on active CAPEX/OPEX workflows.',
      },
    ],
    matrixTitle: {
      es: 'Límites por plataforma',
      en: 'Platform boundaries',
    },
    ownershipMatrix: [
      {
        domain: { es: 'Ciclo de vida de activos y mantenimiento', en: 'Asset lifecycle & maintenance' },
        owner: 'IBM MAS (EAM)',
        contract: { es: 'Estado técnico y eventos de cierre', en: 'Technical state & completion events' },
      },
      {
        domain: { es: 'Imputación CAPEX/OPEX, compras y costos', en: 'CAPEX/OPEX posting & procurement' },
        owner: 'SAP S/4HANA',
        contract: { es: 'Validación presupuestaria y asientos', en: 'Budget validation & ledger entries' },
      },
      {
        domain: { es: 'Intercambio transicional entre sistemas', en: 'Cross-platform handoff' },
        owner: 'Integration Layer',
        contract: { es: 'Contratos idempotentes y trazabilidad', en: 'Idempotent contracts & audit trail' },
      },
    ],
    outcomes: [
      { es: 'Un único Sistema de Registro por entidad', en: 'Single System of Record per entity' },
      { es: 'Alineado a arquitectura objetivo TM Forum ODA', en: 'Aligned with target TM Forum ODA roadmap' },
    ],
  },
  {
    id: 'wfm-wom-itsm',
    code: 'ADR-02',
    title: {
      es: 'Desacoplamiento de Work Management (WFM vs. WOM) y unificación ITSM',
      en: 'Decoupling Work Management (WFM vs. WOM) and ITSM unification',
    },
    summary: {
      es: 'Separación de la orquestación de órdenes de trabajo (WOM) respecto al despacho de cuadrillas (WFM), alineando incidentes y fallas bajo estándares TM Forum.',
      en: 'Separating work order orchestration (WOM) from field dispatch (WFM) while aligning incident and fault flows to TM Forum Open APIs.',
    },
    tags: ['TM Forum ODA', 'TMF642 / TMF777 / TMF724', 'BMC Helix', 'WFM / WOM'],
    context: {
      es: 'Si la ticketera de incidentes, la orquestación de órdenes y el despacho de técnicos conviven en flujos monolíticos, cada ajuste de reglas de campo frena la evolución de Assurance e ITSM.',
      en: 'When incident ticketing, work order orchestration, and field scheduling live in tightly coupled workflows, every change in dispatch rules slows down Assurance and ITSM evolution.',
    },
    decision: {
      es: 'Separar responsabilidades por dominio: ITSM/Assurance gestiona detección, correlación e incidentes (TMF642 / TMF724); WOM orquesta el ciclo de la orden de trabajo; WFM resuelve capacidad, rutas y despacho (TMF777), apoyados en registros de referencia (DCIM / SAR).',
      en: 'Separate responsibilities by domain: ITSM/Assurance handles detection, correlation, and incidents (TMF642 / TMF724); WOM orchestrates the work order lifecycle; WFM manages capacity, routing, and field dispatch (TMF777), backed by reference registries (DCIM / SAR).',
    },
    tradeoffs: [
      {
        es: 'Mayor disciplina en contratos de API y estados compartidos a cambio de desacoplar roadmaps entre plataformas.',
        en: 'Stricter discipline around API contracts and shared state machines in exchange for independent platform roadmaps.',
      },
      {
        es: 'Adopción incremental de Open APIs sobre flujos prioritarios antes que reescrituras totales de legado.',
        en: 'Incremental Open API adoption on priority flows rather than risky full legacy rewrites.',
      },
    ],
    matrixTitle: {
      es: 'Fronteras funcionales y estándares',
      en: 'Functional boundaries & standards',
    },
    ownershipMatrix: [
      {
        domain: { es: 'Fallas, alarmas, incidentes y cortes', en: 'Faults, alarms, incidents & outages' },
        owner: 'ITSM / Assurance',
        contract: { es: 'BMC Helix · TMF642 / TMF724', en: 'BMC Helix · TMF642 / TMF724' },
      },
      {
        domain: { es: 'Orquestación y ciclo de órdenes (WOM)', en: 'Work order orchestration (WOM)' },
        owner: 'WOM Layer',
        contract: { es: 'Estado canónico de orden y SLA', en: 'Canonical order state & SLA' },
      },
      {
        domain: { es: 'Despacho, agenda y cuadrillas (WFM)', en: 'Field dispatch & scheduling (WFM)' },
        owner: 'WFM Engine',
        contract: { es: 'TMF777 · Capacidad y ejecución en campo', en: 'TMF777 · Capacity & field execution' },
      },
    ],
    outcomes: [
      { es: 'Contexto operativo: 130k+ incidentes/mes en plataforma core', en: 'Operating scale: 130k+ monthly incidents on core platform' },
      { es: '+30% automatización ITSM → −25% MTTR (etapa TPO)', en: '+30% ITSM automation → −25% MTTR (TPO track record)' },
    ],
  },
]

export function CaseStudiesSection() {
  const { lang } = useLanguage()
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const toggleCase = (id: string) => {
    setExpandedId((current) => (current === id ? null : id))
  }

  return (
    <section id="cases" className="py-16 sm:py-20 border-b border-hairline scroll-mt-16 bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-2">
              {lang === 'es' ? '01 / Decisiones de Arquitectura' : '01 / Architecture Decisions'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight">
              {lang === 'es' ? 'Casos seleccionados' : 'Selected case studies'}
            </h2>
          </div>
          <p className="text-xs font-mono text-ink-muted max-w-sm leading-relaxed">
            {lang === 'es'
              ? 'Resumen ejecutivo a simple vista. Abrí cada caso para ver contexto, límites y trade-offs.'
              : 'Executive summary at a glance. Expand any case to inspect context, boundaries, and trade-offs.'}
          </p>
        </div>

        <div className="divide-y divide-hairline-strong border border-hairline-strong bg-surface-1/40">
          {CASE_STUDIES.map((cs) => {
            const isOpen = expandedId === cs.id
            return (
              <article key={cs.id} className="bg-canvas">
                {/* Compact Scannable Header Row */}
                <button
                  type="button"
                  onClick={() => toggleCase(cs.id)}
                  aria-expanded={isOpen}
                  aria-controls={`case-body-${cs.id}`}
                  className="w-full px-5 sm:px-6 py-5 text-left hover:bg-surface-1/70 transition-colors cursor-pointer flex flex-col md:flex-row md:items-start justify-between gap-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="font-mono text-xs font-semibold text-accent shrink-0">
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
                          className="font-mono text-[10px] px-2 py-0.5 border border-hairline bg-surface-1 text-ink-secondary"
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
                          ? 'Ver decisión'
                          : 'Read details'}
                    </span>
                    {isOpen ? <ChevronUpIcon size={14} /> : <ChevronDownIcon size={14} />}
                  </span>
                </button>

                {/* Expandable Technical Detail */}
                {isOpen && (
                  <div
                    id={`case-body-${cs.id}`}
                    className="border-t border-hairline grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-hairline bg-surface-1/35"
                  >
                    {/* Left: Context, Decision, Trade-offs */}
                    <div className="lg:col-span-6 p-5 sm:p-6 space-y-5">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                          {lang === 'es' ? 'Contexto' : 'Context'}
                        </p>
                        <p className="text-sm text-ink-secondary leading-relaxed">
                          {cs.context[lang]}
                        </p>
                      </div>

                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-1">
                          {lang === 'es' ? 'Decisión' : 'Decision'}
                        </p>
                        <p className="text-sm text-ink-primary leading-relaxed">
                          {cs.decision[lang]}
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

                    {/* Right: Platform Boundaries & Outcomes */}
                    <div className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between gap-5">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-3">
                          {cs.matrixTitle[lang]}
                        </p>

                        <div className="border border-hairline-strong divide-y divide-hairline bg-canvas">
                          <div className="grid grid-cols-12 px-3 py-2 bg-surface-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                            <span className="col-span-5">{lang === 'es' ? 'Dominio' : 'Domain'}</span>
                            <span className="col-span-3">{lang === 'es' ? 'Owner' : 'Owner'}</span>
                            <span className="col-span-4">{lang === 'es' ? 'Contrato' : 'Contract'}</span>
                          </div>
                          {cs.ownershipMatrix.map((row) => (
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
                            className="font-mono text-[11px] px-2.5 py-1 bg-lens-product-subtle text-lens-product border border-hairline"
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
      </div>
    </section>
  )
}
