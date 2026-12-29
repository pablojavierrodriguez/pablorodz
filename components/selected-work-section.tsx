'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/lib/language-context'
import { useLiveStats } from '@/lib/use-live-stats'
import { systems } from '@/lib/content'
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from '@/components/icons'

interface SchematicNode {
  id: string
  label: { es: string; en: string }
  sub: { es: string; en: string }
  owner: { es: string; en: string }
  resilience: { es: string; en: string }
}

const EAM_NODES: SchematicNode[] = [
  {
    id: 'mas',
    label: { es: 'IBM MAS', en: 'IBM MAS' },
    sub: { es: 'Campo · Activos', en: 'Field · Assets' },
    owner: {
      es: 'Dueño de los activos físicos, jerarquías y órdenes de mantenimiento diario.',
      en: 'Owns physical assets, hierarchies, and daily field maintenance.',
    },
    resilience: {
      es: 'Si finanzas cierra ventana contable, las cuadrillas siguen trabajando sin frenarse.',
      en: 'If finance hits an accounting freeze, field crews keep moving unblocked.',
    },
  },
  {
    id: 'layer',
    label: { es: 'Capa Async', en: 'Async Layer' },
    sub: { es: 'Idempotente', en: 'Idempotent' },
    owner: {
      es: 'Contratos claros entre ambos mundos para migrar sin cortar la operación.',
      en: 'Clear contracts between both worlds so migration never stops ops.',
    },
    resilience: {
      es: 'Absorbe picos de carga con reintentos controlados y rastro auditable de cada traspaso.',
      en: 'Absorbs load spikes with controlled retries and a full audit trail of every handoff.',
    },
  },
  {
    id: 'sap',
    label: { es: 'SAP S/4HANA', en: 'SAP S/4HANA' },
    sub: { es: 'Finanzas · ERP', en: 'Finance · ERP' },
    owner: {
      es: 'Dueño de presupuestos, compras, compromisos y asientos contables.',
      en: 'Owns budgets, procurement, commitments, and ledger postings.',
    },
    resilience: {
      es: 'Cada sistema escribe lo suyo: cero escrituras duplicadas ni discusiones sobre qué dato vale.',
      en: 'Each system writes its own truth: zero dual writes and no arguing over which record wins.',
    },
  },
]

const OSS_NODES: SchematicNode[] = [
  {
    id: 'itsm',
    label: { es: 'BMC Helix', en: 'BMC Helix' },
    sub: { es: 'Tickets · Core', en: 'Ticketing · Core' },
    owner: {
      es: 'Unifica alarmas y fallas en un mismo idioma para toda la operación, sin traspasos manuales.',
      en: 'Brings alarms and faults into one shared format across ops, cutting manual handoffs.',
    },
    resilience: {
      es: 'Automatización tradicional + IA predictiva: +25% automatización ITSM y -15% delivery time.',
      en: 'Traditional + predictive AI automation: +25% ITSM automation and -15% delivery time.',
    },
  },
  {
    id: 'wom',
    label: { es: 'WOM', en: 'WOM' },
    sub: { es: 'Qué resolver', en: 'What & How' },
    owner: {
      es: 'Maneja el ciclo de vida de la orden de trabajo, dependencias técnicas y SLAs.',
      en: 'Owns the work order lifecycle, technical dependencies, and SLAs.',
    },
    resilience: {
      es: 'Permite cambiar reglas de negocio sin romper ni tocar la agenda de despacho.',
      en: 'Lets business rules evolve without breaking or touching the dispatch engine.',
    },
  },
  {
    id: 'wfm',
    label: { es: 'WFM', en: 'WFM' },
    sub: { es: 'Quién y cuándo', en: 'Who & When' },
    owner: {
      es: 'Asigna cuadrillas, ruteo y ejecución en la calle con roadmap independiente.',
      en: 'Handles crew capacity, routing, and field execution on its own roadmap.',
    },
    resilience: {
      es: 'Alineado a TM Forum ODA y ~20% de reducción de FTE en tareas repetitivas de assurance.',
      en: 'Aligned to TM Forum ODA and ~20% FTE reduction in repetitive assurance work.',
    },
  },
]

const GRIPM_LAYERS = [
  {
    id: 'agents',
    title: { es: 'Agentes / IDE', en: 'AI Agents / IDE' },
    sub: { es: 'Cursor · Claude Code · Antigravity', en: 'Cursor · Claude Code · Antigravity' },
    detail: {
      es: 'Sin respirarle en la nuca al LLM ni inflar AGENTS.md con micro-reglas: el agente lee tareas y criterios directo por MCP.',
      en: 'No micromanaging the LLM or bloating AGENTS.md: the agent reads tasks and acceptance criteria directly over MCP.',
    },
  },
  {
    id: 'mcp',
    title: { es: 'MCP Server', en: 'MCP Server' },
    sub: { es: 'JSON-RPC · stdio', en: 'JSON-RPC · stdio' },
    detail: {
      es: 'Bloquea el pase a ready si faltan criterios de aceptación o fallan los checks. El agente que implementa nunca certifica su propio QA.',
      en: 'Blocks transitions to ready if acceptance criteria are unchecked or checks fail. The coding agent never certifies its own QA.',
    },
  },
  {
    id: 'git',
    title: { es: 'Backlog en Git', en: 'Git Backlog' },
    sub: { es: 'Markdown · Sin cloud', en: 'Markdown · Zero cloud' },
    detail: {
      es: 'Las tareas viajan en el mismo commit y PR que el código. Cero vendor lock-in, cero base externa, 100% offline.',
      en: 'Tasks travel in the same commit and PR as the code. Zero vendor lock-in, zero cloud DB, 100% offline.',
    },
  },
  {
    id: 'ui',
    title: { es: 'Web Cockpit', en: 'Web Cockpit' },
    sub: { es: 'React 18 · Vite · Local', en: 'React 18 · Vite · Local' },
    detail: {
      es: 'Tablero visual rápido sincronizado con el disco local. Lo levantás en 60 segundos con npx @gripm/board.',
      en: 'Fast visual board synced with local files. Up and running in 60 seconds with npx @gripm/board.',
    },
  },
]

const PLAYBOOK_GATES = [
  {
    code: 'SLOP-001..005',
    desc: {
      es: 'Frena atajos típicos de agentes: casts inseguros, @ts-ignore, archivos >= 1000 líneas, .only/.skip y assertions borradas.',
      en: 'Catches common AI shortcuts: unsafe casts, @ts-ignore, >= 1000 LOC files, .only/.skip, and deleted assertions.',
    },
  },
  {
    code: 'HARNESS-001..005',
    desc: {
      es: 'Detecta bloat en archivos de instrucciones, referencias rotas, exceso de MCPs y reglas duplicadas.',
      en: 'Flags bloated instruction files, broken refs, MCP overload, and duplicate rules.',
    },
  },
  {
    code: 'DRIFT & UX-001..021',
    desc: {
      es: 'Detecta desfasajes entre docs y código, más auditoría estática de UX y accesibilidad con exit codes reales.',
      en: 'Catches doc-to-code drift plus static UX and accessibility checks enforced with real exit codes.',
    },
  },
]

export function SelectedWorkSection() {
  const { lang } = useLanguage()
  const { getStats } = useLiveStats()

  const [gripmTab, setGripmTab] = useState<'product' | 'arch' | 'playbook'>('product')
  const [gripmLayerIdx, setGripmLayerIdx] = useState(0)
  const [copiedCli, setCopiedCli] = useState(false)

  const [eamNodeIdx, setEamNodeIdx] = useState(1)
  const [ossNodeIdx, setOssNodeIdx] = useState(0)

  const gripm = systems[0]
  const playbook = systems[1]
  const gripmVersion = (getStats('gripm')?.version ?? '1.16.0').replace(/^v/, '')
  const playbookVersion = (getStats('gripm-playbook')?.version ?? '3.4.0').replace(/^v/, '')

  const activeCli = gripmTab === 'playbook' ? 'npx -y @gripm/playbook verify' : 'npx @gripm/board'

  const handleCopyCli = async () => {
    try {
      await navigator.clipboard.writeText(activeCli)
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
              {lang === 'es' ? '01 / Trabajo' : '01 / Work'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight">
              {lang === 'es'
                ? 'Productos y arquitectura en producción'
                : 'Products & architecture in production'}
            </h2>
          </div>
          <p className="font-mono text-[11px] text-ink-muted">
            {lang === 'es'
              ? 'Tocá los nodos para ver responsabilidades y contratos'
              : 'Select any node to inspect ownership and contracts'}
          </p>
        </div>

        {/* Asymmetric 12-col Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* LEFT (7 cols): gripm */}
          <article
            id="gripm"
            className="lg:col-span-7 scroll-mt-20 rounded-xl border border-hairline-strong bg-surface-1 flex flex-col justify-between overflow-hidden"
          >
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <span className="text-ink-primary font-medium">
                    {gripmTab === 'playbook' ? '@gripm/playbook' : '@gripm/board'}
                  </span>
                  <span className="text-ink-muted">·</span>
                  <span className="text-ink-muted tabular-nums">
                    v{gripmTab === 'playbook' ? playbookVersion : gripmVersion}
                  </span>
                  <span className="text-ink-muted">·</span>
                  <span className="text-ink-muted">
                    {gripmTab === 'playbook' ? '0 deps · MIT' : 'MIT'}
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label={lang === 'es' ? 'Vistas de gripm' : 'gripm views'}
                  className="inline-flex rounded-md border border-hairline bg-canvas p-0.5 font-mono text-[11px]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={gripmTab === 'product'}
                    onClick={() => setGripmTab('product')}
                    className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                      gripmTab === 'product'
                        ? 'bg-surface-2 text-ink-primary font-medium'
                        : 'text-ink-muted hover:text-ink-primary'
                    }`}
                  >
                    Board
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={gripmTab === 'arch'}
                    onClick={() => setGripmTab('arch')}
                    className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                      gripmTab === 'arch'
                        ? 'bg-surface-2 text-ink-primary font-medium'
                        : 'text-ink-muted hover:text-ink-primary'
                    }`}
                  >
                    MCP
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={gripmTab === 'playbook'}
                    onClick={() => setGripmTab('playbook')}
                    className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                      gripmTab === 'playbook'
                        ? 'bg-surface-2 text-ink-primary font-medium'
                        : 'text-ink-muted hover:text-ink-primary'
                    }`}
                  >
                    Playbook
                  </button>
                </div>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink-primary">
                {gripmTab === 'playbook'
                  ? lang === 'es'
                    ? 'gripm-playbook - Controles deterministas de calidad en CLI y CI'
                    : 'gripm-playbook - Deterministic quality gates for CLI and CI'
                  : lang === 'es'
                    ? 'gripm - Motor de backlog en Git y servidor MCP para equipos con IA'
                    : 'gripm - Git-backed workflow engine and MCP server for AI teams'}
              </h3>

              <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">
                {gripmTab === 'playbook'
                  ? lang === 'es'
                    ? 'CLI Node.js sin dependencias y GitHub Action que validan diffs, modularidad, tests y auditoría estática de UX con exit codes deterministas.'
                    : 'Zero-dependency Node.js CLI and GitHub Action enforcing diff checks, modularity, test integrity, and static UX audits with deterministic exit codes.'
                  : lang === 'es'
                    ? 'Workspace local-first que mantiene especificaciones, backlog y criterios de aceptación junto al código en Git, conectado por MCP a agentes de IA y respaldado por gates mecánicos.'
                    : 'Local-first workspace keeping specs, backlog, and acceptance criteria alongside code in Git, wired over native MCP to AI coding agents with mechanical verification gates.'}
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
              ) : gripmTab === 'arch' ? (
                <div className="mt-5 space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    {GRIPM_LAYERS.map((layer, idx) => {
                      const active = idx === gripmLayerIdx
                      return (
                        <button
                          key={layer.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setGripmLayerIdx(idx)}
                          className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-accent-border bg-accent-subtle'
                              : 'border-hairline bg-canvas hover:border-hairline-strong'
                          }`}
                        >
                          <div className="font-mono text-xs font-medium text-ink-primary">
                            0{idx + 1} · {layer.title[lang]}
                          </div>
                          <div className="font-mono text-[11px] text-ink-muted mt-0.5 truncate">
                            {layer.sub[lang]}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                  <div className="p-3.5 rounded-lg border border-hairline bg-canvas">
                    <p className="font-mono text-[11px] text-ink-primary mb-1">
                      {activeGripmLayer.title[lang]} · {activeGripmLayer.sub[lang]}
                    </p>
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {activeGripmLayer.detail[lang]}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-5 space-y-2.5">
                  {PLAYBOOK_GATES.map((gate) => (
                    <div
                      key={gate.code}
                      className="p-3.5 rounded-lg border border-hairline bg-canvas flex flex-col gap-1"
                    >
                      <span className="font-mono text-xs font-medium text-ink-primary">
                        {gate.code}
                      </span>
                      <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                        {gate.desc[lang]}
                      </p>
                    </div>
                  ))}
                  <p className="font-mono text-[11px] text-ink-muted pt-1">
                    {lang === 'es'
                      ? '0 dependencias · MIT · GitHub Actions (SARIF), Claude Code, Cursor y Antigravity'
                      : '0 dependencies · MIT · GitHub Actions (SARIF), Claude Code, Cursor, and Antigravity'}
                  </p>
                </div>
              )}
            </div>

            <div className="px-5 sm:px-6 py-3.5 border-t border-hairline bg-canvas/60 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
              <button
                type="button"
                onClick={handleCopyCli}
                aria-label={
                  copiedCli
                    ? lang === 'es'
                      ? 'Comando copiado'
                      : 'Command copied'
                    : lang === 'es'
                      ? `Copiar comando ${activeCli}`
                      : `Copy command ${activeCli}`
                }
                className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md border border-hairline bg-surface-1 text-ink-primary hover:border-hairline-strong transition-colors cursor-pointer"
                title={lang === 'es' ? 'Copiar comando' : 'Copy command'}
              >
                <span className="text-ink-muted">$</span>
                <span>{activeCli}</span>
                {copiedCli ? (
                  <CheckIcon size={12} className="text-positive" />
                ) : (
                  <CopyIcon size={12} className="text-ink-muted" />
                )}
                <span className="sr-only" aria-live="polite">
                  {copiedCli ? (lang === 'es' ? 'Copiado' : 'Copied') : ''}
                </span>
              </button>

              <div className="flex items-center gap-4 text-[11px]">
                {gripmTab !== 'playbook' && gripm.links.demo && (
                  <a
                    href={gripm.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink-primary hover:opacity-80 transition-opacity"
                  >
                    <span>Demo</span>
                    <ArrowUpRightIcon size={12} />
                  </a>
                )}
                {(gripmTab === 'playbook' ? playbook.links.github : gripm.links.github) && (
                  <a
                    href={gripmTab === 'playbook' ? playbook.links.github : gripm.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink-secondary hover:text-ink-primary transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRightIcon size={12} />
                  </a>
                )}
                {(gripmTab === 'playbook' ? playbook.links.npm : gripm.links.npm) && (
                  <a
                    href={gripmTab === 'playbook' ? playbook.links.npm : gripm.links.npm}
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
            {/* Case 1: System of Record & Integration Design */}
            <article className="flex-1 rounded-xl border border-hairline-strong bg-surface-1 p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] mb-2 text-ink-muted">
                  <span>{lang === 'es' ? 'Integración y SoR' : 'Integration & SoR'}</span>
                  <span>{lang === 'es' ? 'Caso aplicado' : 'Applied case'}</span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-ink-primary tracking-tight">
                  {lang === 'es'
                    ? 'Diseño de Integraciones y Sistemas de Registro'
                    : 'System of Record & Integration Design'}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {lang === 'es'
                    ? 'Fronteras claras entre plataformas para operar sin escrituras duales ni bloqueos. Caso aplicado: desacoplar activos y mantenimiento (IBM MAS) de finanzas (SAP S/4HANA).'
                    : 'Clear platform boundaries to operate without dual writes or blocking dependencies. Applied case: decoupling field maintenance (IBM MAS) from finance (SAP S/4HANA).'}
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
                        aria-pressed={active}
                        title={`${node.label[lang]} - ${node.sub[lang]}`}
                        onClick={() => setEamNodeIdx(idx)}
                        className={`px-2 py-2 rounded-md border text-center transition-colors cursor-pointer ${
                          active
                            ? 'border-accent-border bg-accent-subtle text-ink-primary'
                            : 'border-hairline bg-canvas text-ink-secondary hover:border-hairline-strong'
                        }`}
                      >
                        <div className="font-mono text-[11px] font-medium truncate">
                          {node.label[lang]}
                        </div>
                        <div className="font-mono text-[10px] text-ink-muted truncate mt-0.5">
                          {node.sub[lang]}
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
                <div className="flex items-center justify-between font-mono text-[11px] mb-2 text-ink-muted">
                  <span>OSS Core</span>
                  <span>TM Forum ODA</span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-ink-primary tracking-tight">
                  {lang === 'es'
                    ? 'Ordenar incidentes y despacho a escala'
                    : 'Untangling incidents and field dispatch'}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {lang === 'es'
                    ? 'Si monitoreo, tickets y despacho hablan idiomas distintos, todo cae en traspasos manuales. Unificamos el flujo y separamos qué resolver de quién sale a la calle.'
                    : 'When monitoring, ticketing, and dispatch speak different languages, everything turns into manual handoffs. We unified the flow and split what from who.'}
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
                        aria-pressed={active}
                        title={`${node.label[lang]} - ${node.sub[lang]}`}
                        onClick={() => setOssNodeIdx(idx)}
                        className={`px-2 py-2 rounded-md border text-center transition-colors cursor-pointer ${
                          active
                            ? 'border-accent-border bg-accent-subtle text-ink-primary'
                            : 'border-hairline bg-canvas text-ink-secondary hover:border-hairline-strong'
                        }`}
                      >
                        <div className="font-mono text-[11px] font-medium truncate">
                          {node.label[lang]}
                        </div>
                        <div className="font-mono text-[10px] text-ink-muted truncate mt-0.5">
                          {node.sub[lang]}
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

        {/* Other 2 shipped products in production (DOM & c3admin) */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
          <article className="rounded-xl border border-hairline bg-surface-1/60 p-5 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted mb-1.5">
                <span className="text-ink-primary font-medium">DOM</span>
                <span>{lang === 'es' ? 'Uso diario · Local-first PWA' : 'Daily driver · Local-first PWA'}</span>
              </div>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                {lang === 'es'
                  ? 'App de finanzas personales sin suscripciones ni custodia: tus datos viven en tu dispositivo (con sync opcional a Supabase y bot de Telegram). Cargás gastos en una línea ("café 2500 mp") y ves tu proyección mensual antes de gastar.'
                  : 'Personal finance app with zero paywalls and zero custody: data stays on your device (optional BYO Supabase sync and Telegram bot). Log expenses in one line and see your real monthly projection before spending.'}
              </p>
            </div>
            <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted pt-2 border-t border-hairline">
              <span>React · TypeScript · IndexedDB · BYO-Cloud</span>
              <a
                href="https://github.com/pablojavierrodriguez/dom-personalfinances"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-secondary hover:text-ink-primary transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon size={11} />
              </a>
            </div>
          </article>

          <article className="rounded-xl border border-hairline bg-surface-1/60 p-5 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted mb-1.5">
                <span className="text-ink-primary font-medium">c3admin</span>
                <span>{lang === 'es' ? 'En producción · Primer cliente activo' : 'In production · First client live'}</span>
              </div>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                {lang === 'es'
                  ? 'Plataforma SaaS multi-tenant para gestionar organizaciones y comunidades, con control de acceso estricto por rol, auditoría de eventos y versión móvil en PWA y Android.'
                  : 'Multi-tenant SaaS platform for organizations and communities, with strict role-based access, event auditing, and mobile support across PWA and Android.'}
              </p>
            </div>
            <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted pt-2 border-t border-hairline">
              <span>React · TypeScript · Supabase · Capacitor</span>
              <span className="text-positive">{lang === 'es' ? 'Producción' : 'Live'}</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
