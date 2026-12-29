'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/lib/language-context'
import { useLiveStats } from '@/lib/use-live-stats'
import { systems } from '@/lib/content'
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from '@/components/icons'

interface SchematicNode {
  id: string
  label: string
  sub: string
  owner: { es: string; en: string }
  contract: { es: string; en: string }
  resilience: { es: string; en: string }
}

const EAM_NODES: SchematicNode[] = [
  {
    id: 'mas',
    label: 'IBM MAS',
    sub: 'EAM · Ops',
    owner: {
      es: 'Sistema de Registro de activos físicos, jerarquías y mantenimiento en campo.',
      en: 'System of Record for physical assets, hierarchies, and field maintenance.',
    },
    contract: {
      es: 'Emite eventos de ciclo de vida y cierre de órdenes.',
      en: 'Emits asset lifecycle and work order completion events.',
    },
    resilience: {
      es: 'Si SAP entra en cierre contable, las cuadrillas en campo siguen operando sin bloqueos.',
      en: 'If SAP enters an accounting freeze, field crews keep operating unblocked.',
    },
  },
  {
    id: 'layer',
    label: 'Async Layer',
    sub: 'Idempotent',
    owner: {
      es: 'Capa transicional de integración con trazabilidad y contratos versionados (ADD-001 / ADR-001).',
      en: 'Transitional integration layer with full auditability and versioned contracts (ADD-001 / ADR-001).',
    },
    contract: {
      es: 'Mensajes idempotentes con reintento controlado y auditoría de cada handoff.',
      en: 'Idempotent messages with controlled retries and end-to-end handoff audit trail.',
    },
    resilience: {
      es: 'Absorbe picos de carga y desacopla la migración sin cutover big-bang.',
      en: 'Absorbs traffic spikes and decouples migration without a risky big-bang cutover.',
    },
  },
  {
    id: 'sap',
    label: 'SAP S/4HANA',
    sub: 'ERP · Finance',
    owner: {
      es: 'Sistema de Registro de presupuestos, compras, compromisos y asientos contables.',
      en: 'System of Record for budgets, procurement, commitments, and ledger postings.',
    },
    contract: {
      es: 'Consume eventos validados de CAPEX/OPEX y devuelve confirmación financiera.',
      en: 'Consumes validated CAPEX/OPEX events and returns financial confirmation.',
    },
    resilience: {
      es: 'Cero escrituras duales por entidad: consistencia eventual auditable.',
      en: 'Zero dual writes per entity: auditable eventual consistency.',
    },
  },
]

const OSS_NODES: SchematicNode[] = [
  {
    id: 'itsm',
    label: 'BMC Helix',
    sub: 'ITSM · Core',
    owner: {
      es: 'Detección, normalización de alarmas y ciclo de vida del incidente bajo payload canónico.',
      en: 'Detection, alarm normalization, and incident lifecycle under a canonical payload.',
    },
    contract: {
      es: 'Open APIs alineadas a TM Forum ODA para suscripción limpia aguas abajo.',
      en: 'TM Forum ODA-aligned Open APIs for clean downstream subscription.',
    },
    resilience: {
      es: 'Automatización ITSM tradicional e IA predictiva: +25% automatización, -15% delivery time.',
      en: 'Traditional & predictive AI automation: +25% ITSM automation, -15% delivery time.',
    },
  },
  {
    id: 'wom',
    label: 'WOM Layer',
    sub: 'What & How',
    owner: {
      es: 'Orquestación de órdenes de trabajo, dependencias técnicas y cumplimiento de SLAs.',
      en: 'Work order orchestration, technical dependencies, and SLA tracking.',
    },
    contract: {
      es: 'Máquina de estados compartida separada del motor de agenda en campo.',
      en: 'Shared state machine decoupled from field scheduling logic.',
    },
    resilience: {
      es: 'Permite evolucionar reglas de negocio sin tocar el motor de despacho.',
      en: 'Business rules evolve independently without touching the dispatch engine.',
    },
  },
  {
    id: 'wfm',
    label: 'WFM Engine',
    sub: 'Who & When',
    owner: {
      es: 'Capacidad de cuadrillas, ruteo, agenda y ejecución en campo.',
      en: 'Crew capacity, routing, scheduling, and field execution.',
    },
    contract: {
      es: 'Recibe órdenes listas para despachar y reporta eventos de cierre en tiempo real.',
      en: 'Consumes dispatch-ready orders and streams completion events in real time.',
    },
    resilience: {
      es: 'Roadmaps independientes por plataforma y ~20% reducción de FTE en assurance.',
      en: 'Independent platform roadmaps and ~20% assurance FTE reduction.',
    },
  },
]

const GRIPM_LAYERS = [
  {
    id: 'agents',
    title: 'AI Agents / IDE',
    sub: 'Cursor · Claude Code · Antigravity',
    detail: {
      es: 'Los agentes leen tareas, criterios de aceptación y estado del sprint sin copiar y pegar prompts ni depender de un SaaS externo.',
      en: 'Agents read tasks, acceptance criteria, and sprint state directly without prompt copy-paste or external SaaS glue.',
    },
  },
  {
    id: 'mcp',
    title: 'MCP Server (stdio)',
    sub: 'JSON-RPC · TypeScript CLI',
    detail: {
      es: 'Contratos deterministas de lectura y escritura sobre el backlog, validando transiciones de estado en cada llamada.',
      en: 'Deterministic read/write backlog contracts validating state transitions on every tool call.',
    },
  },
  {
    id: 'git',
    title: 'Git Markdown Backlog',
    sub: 'Single Source of Truth',
    detail: {
      es: 'Specs y tareas versionadas junto al código: diffs claros, PRs revisables y cero lock-in cloud.',
      en: 'Specs and tasks versioned right next to code: clean diffs, reviewable PRs, zero cloud lock-in.',
    },
  },
  {
    id: 'ui',
    title: 'Local Web Cockpit',
    sub: 'React 18 · Vite · FS Watcher',
    detail: {
      es: 'Tablero visual rápido sincronizado en tiempo real con el disco local. Adopción en menos de 60 segundos vía npx.',
      en: 'Fast visual board synced in real time with local files. Ready in under 60 seconds via npx.',
    },
  },
]

export function SelectedWorkSection() {
  const { lang } = useLanguage()
  const { getStats } = useLiveStats()

  const [gripmTab, setGripmTab] = useState<'product' | 'arch'>('product')
  const [gripmLayerIdx, setGripmLayerIdx] = useState(0)
  const [copiedCli, setCopiedCli] = useState(false)

  const [eamNodeIdx, setEamNodeIdx] = useState(1)
  const [ossNodeIdx, setOssNodeIdx] = useState(0)

  const gripm = systems[0]
  const gripmVersion = (getStats('gripm')?.version ?? '1.12.0').replace(/^v/, '')

  const handleCopyCli = async () => {
    try {
      await navigator.clipboard.writeText('npx @gripm/board')
      setCopiedCli(true)
      setTimeout(() => setCopiedCli(false), 1800)
    } catch {
      // Ignore clipboard failures
    }
  }

  const activeEam = EAM_NODES[eamNodeIdx]
  const activeOss = OSS_NODES[ossNodeIdx]
  const activeGripmLayer = GRIPM_LAYERS[gripmLayerIdx]

  return (
    <section id="work" className="py-16 sm:py-20 border-b border-hairline scroll-mt-16 bg-canvas">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-2">
              {lang === 'es' ? '01 / Trabajo seleccionado' : '01 / Selected work'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight">
              {lang === 'es'
                ? 'Un producto en producción, dos arquitecturas enterprise'
                : 'One shipped product, two enterprise architectures'}
            </h2>
          </div>
          <p className="font-mono text-[11px] text-ink-muted">
            {lang === 'es'
              ? 'Tocá cualquier nodo para inspeccionar contratos'
              : 'Click any node to inspect boundaries'}
          </p>
        </div>

        {/* Asymmetric 12-col Craft Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* LEFT (7 cols): gripm */}
          <article
            id="gripm"
            className="lg:col-span-7 scroll-mt-20 rounded-xl border border-hairline-strong bg-surface-1 flex flex-col justify-between overflow-hidden"
          >
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <span className="text-accent font-medium">
                    {lang === 'es' ? 'Producto Open Source' : 'Open-Source Product'}
                  </span>
                  <span className="text-ink-muted">·</span>
                  <span className="text-ink-muted tabular-nums">v{gripmVersion}</span>
                </div>

                {/* Clean View Toggle */}
                <div className="inline-flex rounded-md border border-hairline bg-canvas p-0.5 font-mono text-[11px]">
                  <button
                    type="button"
                    onClick={() => setGripmTab('product')}
                    className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                      gripmTab === 'product'
                        ? 'bg-surface-2 text-ink-primary font-medium'
                        : 'text-ink-muted hover:text-ink-primary'
                    }`}
                  >
                    {lang === 'es' ? 'Producto' : 'Product'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setGripmTab('arch')}
                    className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                      gripmTab === 'arch'
                        ? 'bg-surface-2 text-ink-primary font-medium'
                        : 'text-ink-muted hover:text-ink-primary'
                    }`}
                  >
                    {lang === 'es' ? 'Arquitectura MCP' : 'MCP Architecture'}
                  </button>
                </div>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink-primary">
                gripm -{' '}
                {lang === 'es'
                  ? 'Backlog local-first en Git para humanos y agentes de IA'
                  : 'Local-first Git backlog for developers and AI agents'}
              </h3>

              <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">
                {lang === 'es'
                  ? 'Especificaciones y criterios de aceptación versionados junto al código, sincronizados con un tablero local en React y expuestos de forma nativa vía Model Context Protocol (MCP).'
                  : 'Specs and acceptance criteria versioned alongside code, synced locally to a React cockpit and exposed natively through Model Context Protocol (MCP).'}
              </p>

              {gripmTab === 'product' ? (
                <div className="mt-5 rounded-lg border border-hairline-strong overflow-hidden bg-[#0c0e14]">
                  <Image
                    src="/images/projects/gripm-board.png"
                    alt={gripm.previewImage?.alt[lang] ?? 'gripm workspace'}
                    width={1200}
                    height={750}
                    className="w-full h-auto block"
                  />
                </div>
              ) : (
                <div className="mt-5 space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    {GRIPM_LAYERS.map((layer, idx) => {
                      const active = idx === gripmLayerIdx
                      return (
                        <button
                          key={layer.id}
                          type="button"
                          onClick={() => setGripmLayerIdx(idx)}
                          className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-accent-border bg-accent-subtle'
                              : 'border-hairline bg-canvas hover:border-hairline-strong'
                          }`}
                        >
                          <div className="font-mono text-xs font-medium text-ink-primary">
                            0{idx + 1} · {layer.title}
                          </div>
                          <div className="font-mono text-[11px] text-ink-muted mt-0.5 truncate">
                            {layer.sub}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                  <div className="p-3.5 rounded-lg border border-hairline bg-canvas">
                    <p className="font-mono text-[11px] text-accent mb-1">
                      {activeGripmLayer.title} · {activeGripmLayer.sub}
                    </p>
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {activeGripmLayer.detail[lang]}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="px-5 sm:px-6 py-3.5 border-t border-hairline bg-canvas/60 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
              <button
                type="button"
                onClick={handleCopyCli}
                className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md border border-hairline bg-surface-1 text-ink-primary hover:border-hairline-strong transition-colors cursor-pointer"
                title={lang === 'es' ? 'Copiar comando' : 'Copy command'}
              >
                <span className="text-ink-muted">$</span>
                <span>npx @gripm/board</span>
                {copiedCli ? (
                  <CheckIcon size={12} className="text-positive" />
                ) : (
                  <CopyIcon size={12} className="text-ink-muted" />
                )}
              </button>

              <div className="flex items-center gap-4 text-[11px]">
                {gripm.links.demo && (
                  <a
                    href={gripm.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink-primary hover:text-accent transition-colors"
                  >
                    <span>Demo</span>
                    <ArrowUpRightIcon size={12} />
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
                    <ArrowUpRightIcon size={12} />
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
                    <ArrowUpRightIcon size={12} />
                  </a>
                )}
              </div>
            </div>
          </article>

          {/* RIGHT (5 cols): Two Interactive Enterprise Cases */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Case 1: EAM <-> ERP */}
            <article className="flex-1 rounded-xl border border-hairline-strong bg-surface-1 p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] mb-2">
                  <span className="text-ink-muted">
                    {lang === 'es' ? 'Fronteras SoR' : 'SoR Boundaries'}
                  </span>
                  <span className="text-ink-muted">ADD-001 · ADR-001</span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-ink-primary tracking-tight">
                  {lang === 'es'
                    ? 'Desacoplamiento EAM <-> ERP'
                    : 'EAM <-> ERP Decoupling'}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {lang === 'es'
                    ? 'Arquitectura transicional para sincronizar activos y mantenimiento con finanzas sin escrituras duales ni bloqueos.'
                    : 'Transitional architecture syncing field maintenance with financial ledgers with zero dual writes and zero blocking.'}
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="grid grid-cols-3 gap-1.5">
                  {EAM_NODES.map((node, idx) => {
                    const active = idx === eamNodeIdx
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setEamNodeIdx(idx)}
                        className={`px-2 py-2 rounded-md border text-center transition-colors cursor-pointer ${
                          active
                            ? 'border-accent-border bg-accent-subtle text-ink-primary'
                            : 'border-hairline bg-canvas text-ink-secondary hover:border-hairline-strong'
                        }`}
                      >
                        <div className="font-mono text-[11px] font-medium truncate">
                          {node.label}
                        </div>
                        <div className="font-mono text-[10px] text-ink-muted truncate mt-0.5">
                          {node.sub}
                        </div>
                      </button>
                    )
                  })}
                </div>

                <div className="p-3 rounded-lg border border-hairline bg-canvas space-y-1.5 text-xs">
                  <p className="text-ink-primary leading-snug">{activeEam.owner[lang]}</p>
                  <p className="font-mono text-[11px] text-ink-muted leading-snug">
                    {activeEam.resilience[lang]}
                  </p>
                </div>
              </div>
            </article>

            {/* Case 2: OSS Incident & Dispatch */}
            <article className="flex-1 rounded-xl border border-hairline-strong bg-surface-1 p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] mb-2">
                  <span className="text-ink-muted">OSS Core</span>
                  <span className="text-ink-muted">TM Forum ODA</span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-ink-primary tracking-tight">
                  {lang === 'es'
                    ? 'Orquestación de incidentes y despacho'
                    : 'Incident & Dispatch Orchestration'}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {lang === 'es'
                    ? 'Modelo canónico separando órdenes (WOM) de despacho (WFM) y automatización ITSM con IA.'
                    : 'Canonical model separating work orders (WOM) from field dispatch (WFM), paired with AI automation.'}
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="grid grid-cols-3 gap-1.5">
                  {OSS_NODES.map((node, idx) => {
                    const active = idx === ossNodeIdx
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setOssNodeIdx(idx)}
                        className={`px-2 py-2 rounded-md border text-center transition-colors cursor-pointer ${
                          active
                            ? 'border-accent-border bg-accent-subtle text-ink-primary'
                            : 'border-hairline bg-canvas text-ink-secondary hover:border-hairline-strong'
                        }`}
                      >
                        <div className="font-mono text-[11px] font-medium truncate">
                          {node.label}
                        </div>
                        <div className="font-mono text-[10px] text-ink-muted truncate mt-0.5">
                          {node.sub}
                        </div>
                      </button>
                    )
                  })}
                </div>

                <div className="p-3 rounded-lg border border-hairline bg-canvas space-y-1.5 text-xs">
                  <p className="text-ink-primary leading-snug">{activeOss.owner[lang]}</p>
                  <p className="font-mono text-[11px] text-positive leading-snug">
                    {activeOss.resilience[lang]}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
