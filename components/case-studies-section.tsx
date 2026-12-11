'use client'

import { useState } from 'react'
import { useLanguage } from '@/lib/language-context'

interface OwnershipRow {
  domain: { es: string; en: string }
  owner: string
  contract: { es: string; en: string }
}

interface CaseStudy {
  id: string
  code: string
  title: { es: string; en: string }
  subtitle: { es: string; en: string }
  tags: string[]
  context: { es: string; en: string }
  decision: { es: string; en: string }
  tradeoffs: { es: string; en: string }[]
  matrixTitle: { es: string; en: string }
  ownershipMatrix: OwnershipRow[]
  proof: { es: string; en: string }[]
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'eam-erp-sor',
    code: 'ADR-01',
    title: {
      es: 'Límites de Sistema de Registro e integración transicional EAM ↔ ERP',
      en: 'System-of-Record Boundaries & Transitional Integration: EAM ↔ ERP',
    },
    subtitle: {
      es: 'Separación estricta de responsabilidades entre gestión de activos de red (IBM MAS) y finanzas/abastecimiento (SAP S/4HANA) para flujos CAPEX y OPEX.',
      en: 'Strict ownership boundaries between network asset operations (IBM MAS) and financial/procurement governance (SAP S/4HANA) across CAPEX and OPEX flows.',
    },
    tags: ['IBM MAS (EAM)', 'SAP S/4HANA (ERP)', 'CAPEX / OPEX', 'SoR Governance'],
    context: {
      es: 'En operaciones de infraestructura a gran escala, la duplicación de maestros y estados entre el EAM y el ERP genera inconsistencias contables, bloqueos en campo y acoplamiento punto a punto difícil de evolucionar.',
      en: 'In large-scale infrastructure operations, duplicating master data and lifecycle states across EAM and ERP causes financial reconciliation drift, field execution bottlenecks, and brittle point-to-point coupling.',
    },
    decision: {
      es: 'Definir una arquitectura transicional con contratos explícitos de integración y límites innegociables de Sistema de Registro (SoR): el EAM gobierna el ciclo técnico del activo y las órdenes de trabajo; el ERP gobierna la imputación financiera, compras y cierre contable, sin escrituras cruzadas.',
      en: 'Establish a transitional architecture with explicit integration contracts and non-negotiable System-of-Record (SoR) boundaries: EAM governs technical asset lifecycle and work execution; ERP governs financial posting, procurement, and accounting close—zero dual-write ambiguity.',
    },
    tradeoffs: [
      {
        es: 'Se priorizó consistencia eventual auditable sobre sincronización síncrona acoplada para evitar fallos en cascada durante picos operativos.',
        en: 'Prioritized auditable eventual consistency over tightly coupled synchronous calls to prevent cascading failures during peak operations.',
      },
      {
        es: 'Se aceptó una capa transicional acotada en el tiempo en lugar de un cutover big-bang, reduciendo riesgo operativo sobre flujos CAPEX/OPEX activos.',
        en: 'Accepted a time-boxed transitional layer over a big-bang cutover, minimizing operational risk across live CAPEX/OPEX workflows.',
      },
    ],
    matrixTitle: {
      es: 'Matriz de Sistema de Registro (Sanitizada)',
      en: 'System-of-Record Ownership Matrix (Sanitized)',
    },
    ownershipMatrix: [
      {
        domain: { es: 'Ciclo de vida de activos y mantenimiento', en: 'Asset lifecycle & maintenance execution' },
        owner: 'EAM (IBM MAS)',
        contract: { es: 'Estado técnico y eventos de cierre', en: 'Technical state & completion events' },
      },
      {
        domain: { es: 'Imputación CAPEX/OPEX, compras y costos', en: 'CAPEX/OPEX posting, procurement & costs' },
        owner: 'ERP (SAP S/4HANA)',
        contract: { es: 'Validación presupuestaria y asientos', en: 'Budget validation & ledger entries' },
      },
      {
        domain: { es: 'Handoff transicional entre plataformas', en: 'Cross-platform transitional handoff' },
        owner: 'Integration Layer',
        contract: { es: 'Contratos idempotentes y trazabilidad', en: 'Idempotent contracts & audit trail' },
      },
    ],
    proof: [
      { es: 'Cero ambigüedad de escritura (Single SoR por entidad)', en: 'Zero dual-write ambiguity (Single SoR per entity)' },
      { es: 'Alineado a arquitectura objetivo TM Forum ODA', en: 'Aligned with target TM Forum ODA architecture' },
    ],
  },
  {
    id: 'wfm-wom-itsm',
    code: 'ADR-02',
    title: {
      es: 'Desacoplamiento Work Management (WFM vs. WOM) y unificación ITSM',
      en: 'Decoupling Work Management (WFM vs. WOM) & ITSM Unification',
    },
    subtitle: {
      es: 'Separación de orquestación de órdenes de trabajo (WOM) respecto al despacho de cuadrillas (WFM) y convergencia de fallas/incidentes bajo estándares TM Forum.',
      en: 'Separating work order orchestration (WOM) from field dispatch/capacity (WFM) while unifying fault, incident, and outage handling under TM Forum Open APIs.',
    },
    tags: ['TM Forum ODA', 'TMF642 / TMF777 / TMF724', 'BMC Helix ITSM', 'WFM / WOM'],
    context: {
      es: 'Cuando la ticketera de incidentes, la orquestación de órdenes y la asignación de técnicos de campo conviven en flujos monolíticos, cualquier cambio en reglas de despacho frena la evolución de Assurance e ITSM.',
      en: 'When incident ticketing, work order orchestration, and field technician scheduling are entangled in monolithic workflows, every dispatch rule change stalls Assurance and ITSM evolution.',
    },
    decision: {
      es: 'Establecer fronteras funcionales claras: ITSM/Assurance gestiona detección, correlación e incidentes (TMF642 / TMF724); WOM orquesta el ciclo de la orden de trabajo; WFM resuelve capacidad, rutas y despacho (TMF777), apoyados en registros de referencia (DCIM / SAR).',
      en: 'Enforce clear functional boundaries: ITSM/Assurance owns fault detection, correlation, and incident lifecycle (TMF642 / TMF724); WOM orchestrates work order state; WFM handles capacity, routing, and field dispatch (TMF777), backed by reference registries (DCIM / SAR).',
    },
    tradeoffs: [
      {
        es: 'Mayor disciplina en contratos de API y estados compartidos a cambio de desacoplar roadmaps de plataformas y equipos.',
        en: 'Higher discipline in API contracts and shared state machines in exchange for independent platform and team roadmaps.',
      },
      {
        es: 'Adopción incremental de Open APIs sobre flujos prioritarios antes que reescrituras totales de legado.',
        en: 'Incremental Open API adoption on high-leverage flows rather than risky full legacy rewrites.',
      },
    ],
    matrixTitle: {
      es: 'Fronteras Funcionales y Estándares (Sanitizado)',
      en: 'Functional Boundaries & Standards (Sanitized)',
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
        domain: { es: 'Despacho, agenda y cuadrillas (WFM)', en: 'Field dispatch, scheduling & crews (WFM)' },
        owner: 'WFM Engine',
        contract: { es: 'TMF777 · Capacidad y ejecución en campo', en: 'TMF777 · Capacity & field execution' },
      },
    ],
    proof: [
      { es: 'Respaldo operativo: 130k+ incidentes/mes en plataforma core', en: 'Operational scale: 130k+ monthly incidents on core platform' },
      { es: '+30% automatización ITSM → −25% MTTR (etapa TPO)', en: '+30% ITSM automation → −25% MTTR (TPO track record)' },
    ],
  },
]

export function CaseStudiesSection() {
  const { lang } = useLanguage()
  const [activeTab, setActiveTab] = useState<Record<string, 'decision' | 'tradeoffs'>>({
    'eam-erp-sor': 'decision',
    'wfm-wom-itsm': 'decision',
  })

  return (
    <section id="cases" className="py-16 sm:py-20 border-b border-hairline scroll-mt-16 bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-2">
              {lang === 'es' ? '01 / Casos de Arquitectura (Sanitizados)' : '01 / Sanitized Architecture Decisions'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight">
              {lang === 'es'
                ? 'Cómo resuelvo límites de sistema y operaciones críticas'
                : 'How I architect system boundaries in live operations'}
            </h2>
          </div>
          <p className="text-xs font-mono text-ink-muted max-w-sm leading-relaxed">
            {lang === 'es'
              ? 'Formato mini-ADR: contexto operativo, límite de Sistema de Registro (SoR) y trade-offs asumidos.'
              : 'Mini-ADR format: operational constraint, System-of-Record (SoR) boundary, and explicit trade-offs.'}
          </p>
        </div>

        <div className="space-y-8">
          {CASE_STUDIES.map((cs) => {
            const tab = activeTab[cs.id] ?? 'decision'
            return (
              <article
                key={cs.id}
                className="border border-hairline-strong bg-surface-1/60"
              >
                {/* ADR Header */}
                <div className="px-5 sm:px-6 py-4 border-b border-hairline bg-surface-1 flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="font-mono text-xs font-semibold text-accent shrink-0">
                      {cs.code}
                    </span>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-ink-primary tracking-tight">
                      {cs.title[lang]}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5 shrink-0">
                    {cs.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-2 py-0.5 border border-hairline-strong bg-canvas text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* ADR Body: 2 Columns */}
                <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-hairline">
                  {/* Left: Rationale & Trade-offs */}
                  <div className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between gap-5">
                    <div>
                      <p className="text-sm text-ink-secondary leading-relaxed mb-5">
                        {cs.subtitle[lang]}
                      </p>

                      {/* Focused local view switch inside the ADR */}
                      <div className="inline-flex border border-hairline-strong bg-canvas mb-4">
                        <button
                          type="button"
                          onClick={() => setActiveTab((prev) => ({ ...prev, [cs.id]: 'decision' }))}
                          className={`px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                            tab === 'decision'
                              ? 'bg-inverse text-ink-inverse font-medium'
                              : 'text-ink-secondary hover:text-ink-primary'
                          }`}
                        >
                          {lang === 'es' ? 'Contexto y Decisión' : 'Context & Decision'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveTab((prev) => ({ ...prev, [cs.id]: 'tradeoffs' }))}
                          className={`px-3 py-1.5 font-mono text-[11px] border-l border-hairline-strong transition-colors cursor-pointer ${
                            tab === 'tradeoffs'
                              ? 'bg-inverse text-ink-inverse font-medium'
                              : 'text-ink-secondary hover:text-ink-primary'
                          }`}
                        >
                          {lang === 'es' ? 'Trade-offs' : 'Trade-offs'}
                        </button>
                      </div>

                      {tab === 'decision' ? (
                        <div className="space-y-4">
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                              {lang === 'es' ? 'Restricción operativa' : 'Operational constraint'}
                            </p>
                            <p className="text-sm text-ink-secondary leading-relaxed">
                              {cs.context[lang]}
                            </p>
                          </div>
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-1">
                              {lang === 'es' ? 'Decisión arquitectónica' : 'Architectural decision'}
                            </p>
                            <p className="text-sm text-ink-primary leading-relaxed">
                              {cs.decision[lang]}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <ul className="space-y-3">
                          {cs.tradeoffs.map((item) => (
                            <li key={item.en} className="flex gap-2.5 text-sm text-ink-secondary leading-relaxed">
                              <span className="font-mono text-accent shrink-0">→</span>
                              <span>{item[lang]}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Proof strip */}
                    <div className="pt-4 border-t border-hairline flex flex-wrap gap-2">
                      {cs.proof.map((p) => (
                        <span
                          key={p.en}
                          className="font-mono text-[11px] px-2.5 py-1 bg-lens-product-subtle text-lens-product border border-hairline"
                        >
                          {p[lang]}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: System-of-Record Boundary Matrix */}
                  <div className="lg:col-span-6 p-5 sm:p-6 bg-canvas/70 flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-4">
                        {cs.matrixTitle[lang]}
                      </p>

                      <div className="border border-hairline-strong divide-y divide-hairline bg-canvas">
                        <div className="grid grid-cols-12 px-3 py-2 bg-surface-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                          <span className="col-span-5">{lang === 'es' ? 'Dominio' : 'Domain'}</span>
                          <span className="col-span-3">{lang === 'es' ? 'SoR Owner' : 'SoR Owner'}</span>
                          <span className="col-span-4">{lang === 'es' ? 'Contrato' : 'Contract'}</span>
                        </div>
                        {cs.ownershipMatrix.map((row) => (
                          <div
                            key={row.owner}
                            className="grid grid-cols-12 px-3 py-3 text-xs items-start gap-2"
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

                    <p className="mt-5 font-mono text-[11px] text-ink-muted">
                      {lang === 'es'
                        ? '* Detalles internos de infraestructura sanitizados. Disponible para profundizar en entrevista técnica.'
                        : '* Internal infrastructure details sanitized. Full architectural walkthrough available in technical interviews.'}
                    </p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
