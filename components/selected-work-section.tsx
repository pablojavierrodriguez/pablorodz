'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/lib/language-context'
import { getDictionary } from '@/lib/i18n'
import { useLiveStats } from '@/lib/use-live-stats'
import { getFallbackVersion } from '@/lib/live-stats'
import { systems } from '@/lib/content'
import { ArrowUpRightIcon, CheckIcon, CopyIcon, ScanIcon } from '@/components/icons'
import { openProductXRay } from '@/components/product-xray-modal'

export function SelectedWorkSection() {
  const { lang } = useLanguage()
  const fullDict = getDictionary(lang)
  const dict = fullDict.work
  const xrayDict = fullDict.xray
  const { getStats } = useLiveStats()

  const [gripmTab, setGripmTab] = useState<'product' | 'arch' | 'playbook'>('product')
  const [gripmLayerIdx, setGripmLayerIdx] = useState(0)
  const [copiedCli, setCopiedCli] = useState(false)

  const [eamNodeIdx, setEamNodeIdx] = useState(1)
  const [ossNodeIdx, setOssNodeIdx] = useState(0)

  const gripm = systems[0]
  const playbook = systems[1]
  const gripmVersion = (getStats('gripm')?.version ?? getFallbackVersion('gripm')).replace(/^v/, '')
  const playbookVersion = (getStats('gripm-playbook')?.version ?? getFallbackVersion('gripm-playbook')).replace(/^v/, '')
  const domVersion = (getStats('dom')?.version ?? getFallbackVersion('dom')).replace(/^v/, '')
  const c3adminVersion = (getStats('c3admin')?.version ?? getFallbackVersion('c3admin')).replace(/^v/, '')

  const gripmTabs: Array<'product' | 'arch' | 'playbook'> = ['product', 'arch', 'playbook']
  const handleGripmTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const nextIdx =
      e.key === 'ArrowRight'
        ? (currentIdx + 1) % gripmTabs.length
        : (currentIdx - 1 + gripmTabs.length) % gripmTabs.length
    const nextTab = gripmTabs[nextIdx]
    setGripmTab(nextTab)
    document.getElementById(`gripm-tab-${nextTab}`)?.focus()
  }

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

  const activeEam = dict.eam.nodes[eamNodeIdx]
  const activeOss = dict.oss.nodes[ossNodeIdx]
  const activeGripmLayer = dict.gripm.layers[gripmLayerIdx]

  return (
    <section id="work" className="py-16 sm:py-20 border-b border-hairline scroll-mt-14 sm:scroll-mt-16 bg-canvas">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs sm:text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-2">
              {dict.kicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight">
              {dict.title}
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-[11px] text-ink-muted">{dict.hint}</p>
        </div>

        {/* Asymmetric 12-col Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* LEFT (7 cols): gripm */}
          <article
            id="gripm"
            className="lg:col-span-7 scroll-mt-20 rounded-xl border border-hairline-strong bg-surface-1 flex flex-col justify-between overflow-hidden"
          >
            <div className="p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 mb-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-mono text-xs sm:text-[11px] min-w-0">
                    <span className="text-ink-primary font-medium">
                      {gripmTab === 'playbook' ? '@gripm/playbook' : '@gripm/board'}
                    </span>
                    <span className="text-ink-muted">·</span>
                    <span className="text-ink-muted tabular-nums">
                      v{gripmTab === 'playbook' ? playbookVersion : gripmVersion}
                    </span>
                    <span className="hidden sm:inline text-ink-muted">·</span>
                    <span className="hidden sm:inline text-ink-muted">
                      {gripmTab === 'playbook' ? '0 deps · MIT' : 'MIT'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => openProductXRay('gripm')}
                    title={xrayDict.triggerTitle}
                    aria-label={`${xrayDict.triggerAria} gripm`}
                    className="sm:hidden inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2.5 rounded-md border border-hairline bg-canvas font-mono text-xs text-ink-muted hover:text-ink-primary hover:border-hairline-strong hover:bg-surface-2 transition-colors cursor-pointer shrink-0"
                  >
                    <ScanIcon size={13} />
                    <span>X-Ray</span>
                  </button>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto">
                  <div
                    role="tablist"
                    aria-label={dict.viewsLabel}
                    className="grid grid-cols-3 sm:inline-flex items-center gap-2 sm:gap-0 w-full sm:w-auto sm:rounded-md sm:border sm:border-hairline sm:bg-canvas sm:p-0.5 font-mono text-xs sm:text-[11px]"
                  >
                    <button
                      id="gripm-tab-product"
                      type="button"
                      role="tab"
                      aria-selected={gripmTab === 'product'}
                      aria-controls="gripm-tabpanel"
                      tabIndex={gripmTab === 'product' ? 0 : -1}
                      onClick={() => setGripmTab('product')}
                      onKeyDown={(e) => handleGripmTabKeyDown(e, 0)}
                      className={`min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 px-3 sm:px-2.5 sm:py-1 rounded-md sm:rounded border sm:border-0 transition-colors cursor-pointer text-center ${
                        gripmTab === 'product'
                          ? 'border-hairline-strong bg-surface-2 text-ink-primary font-medium'
                          : 'border-hairline bg-canvas sm:bg-transparent text-ink-muted hover:text-ink-primary'
                      }`}
                    >
                      Board
                    </button>
                    <button
                      id="gripm-tab-arch"
                      type="button"
                      role="tab"
                      aria-selected={gripmTab === 'arch'}
                      aria-controls="gripm-tabpanel"
                      tabIndex={gripmTab === 'arch' ? 0 : -1}
                      onClick={() => setGripmTab('arch')}
                      onKeyDown={(e) => handleGripmTabKeyDown(e, 1)}
                      className={`min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 px-3 sm:px-2.5 sm:py-1 rounded-md sm:rounded border sm:border-0 transition-colors cursor-pointer text-center ${
                        gripmTab === 'arch'
                          ? 'border-hairline-strong bg-surface-2 text-ink-primary font-medium'
                          : 'border-hairline bg-canvas sm:bg-transparent text-ink-muted hover:text-ink-primary'
                      }`}
                    >
                      MCP
                    </button>
                    <button
                      id="gripm-tab-playbook"
                      type="button"
                      role="tab"
                      aria-selected={gripmTab === 'playbook'}
                      aria-controls="gripm-tabpanel"
                      tabIndex={gripmTab === 'playbook' ? 0 : -1}
                      onClick={() => setGripmTab('playbook')}
                      onKeyDown={(e) => handleGripmTabKeyDown(e, 2)}
                      className={`min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 px-3 sm:px-2.5 sm:py-1 rounded-md sm:rounded border sm:border-0 transition-colors cursor-pointer text-center ${
                        gripmTab === 'playbook'
                          ? 'border-hairline-strong bg-surface-2 text-ink-primary font-medium'
                          : 'border-hairline bg-canvas sm:bg-transparent text-ink-muted hover:text-ink-primary'
                      }`}
                    >
                      Playbook
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => openProductXRay('gripm')}
                    title={xrayDict.triggerTitle}
                    aria-label={`${xrayDict.triggerAria} gripm`}
                    className="hidden sm:inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md border border-hairline bg-canvas font-mono text-[11px] text-ink-muted hover:text-ink-primary hover:border-hairline-strong hover:bg-surface-2 transition-colors cursor-pointer"
                  >
                    <ScanIcon size={13} />
                    <span>X-Ray</span>
                  </button>
                </div>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink-primary">
                {gripmTab === 'playbook' ? dict.gripm.playbookTitle : dict.gripm.boardTitle}
              </h3>

              <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">
                {gripmTab === 'playbook' ? dict.gripm.playbookDesc : dict.gripm.boardDesc}
              </p>

              <div id="gripm-tabpanel" role="tabpanel" aria-labelledby={`gripm-tab-${gripmTab}`}>
              {gripmTab === 'product' ? (
                <div className="mt-5 rounded-lg border border-hairline-strong overflow-hidden bg-[#0c0e14]">
                  <Image
                    src={lang === 'en' ? '/images/projects/gripm-board-en.png' : '/images/projects/gripm-board.png'}
                    alt={gripm.previewImage?.alt[lang] ?? 'gripm workspace'}
                    width={1200}
                    height={750}
                    className="w-full h-auto block"
                  />
                </div>
              ) : gripmTab === 'arch' ? (
                <div className="mt-5 space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    {dict.gripm.layers.map((layer, idx) => {
                      const active = idx === gripmLayerIdx
                      return (
                        <button
                          key={layer.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setGripmLayerIdx(idx)}
                          className={`min-h-[44px] p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-accent-border bg-accent-subtle'
                              : 'border-hairline bg-canvas hover:border-hairline-strong'
                          }`}
                        >
                          <div className="font-mono text-xs font-medium text-ink-primary">
                            0{idx + 1} · {layer.title}
                          </div>
                          <div className="font-mono text-xs sm:text-[11px] text-ink-muted mt-0.5 truncate">
                            {layer.sub}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                  <div className="p-3.5 rounded-lg border border-hairline bg-canvas">
                    <p className="font-mono text-xs sm:text-[11px] text-ink-primary mb-1">
                      {activeGripmLayer.title} · {activeGripmLayer.sub}
                    </p>
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {activeGripmLayer.detail}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-5 space-y-2.5">
                  {dict.gripm.gates.map((gate) => (
                    <div
                      key={gate.code}
                      className="p-3.5 rounded-lg border border-hairline bg-canvas flex flex-col gap-1"
                    >
                      <span className="font-mono text-xs font-medium text-ink-primary">
                        {gate.code}
                      </span>
                      <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                        {gate.desc}
                      </p>
                    </div>
                  ))}
                  <p className="font-mono text-xs sm:text-[11px] text-ink-muted pt-1">
                    {dict.gripm.playbookMeta}
                  </p>
                </div>
              )}
              </div>
            </div>

            <div className="px-5 sm:px-6 py-3.5 border-t border-hairline bg-canvas/60 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
              <button
                type="button"
                onClick={handleCopyCli}
                aria-label={copiedCli ? dict.gripm.commandCopied : `${dict.gripm.copyCommand} ${activeCli}`}
                className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-0 px-3.5 sm:px-2.5 sm:py-1.5 rounded-md border border-hairline bg-surface-1 text-ink-primary hover:border-hairline-strong transition-colors cursor-copy"
                title={dict.gripm.copyCommand}
              >
                <span className="text-ink-muted">$</span>
                <span>{activeCli}</span>
                {copiedCli ? (
                  <CheckIcon size={12} className="text-positive" />
                ) : (
                  <CopyIcon size={12} className="text-ink-muted" />
                )}
                <span className="sr-only" aria-live="polite">
                  {copiedCli ? dict.gripm.copied : ''}
                </span>
              </button>

              <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-[11px]">
                {gripmTab !== 'playbook' && gripm.links.demo && (
                  <a
                    href={gripm.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 px-2 sm:px-0 text-ink-primary hover:opacity-80 transition-opacity"
                  >
                    <span>{dict.gripm.demo}</span>
                    <ArrowUpRightIcon size={12} />
                  </a>
                )}
                {(gripmTab === 'playbook' ? playbook.links.github : gripm.links.github) && (
                  <a
                    href={gripmTab === 'playbook' ? playbook.links.github : gripm.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 px-2 sm:px-0 text-ink-secondary hover:text-ink-primary transition-colors"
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
                    className="inline-flex items-center justify-center gap-1 min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 px-2 sm:px-0 text-ink-secondary hover:text-ink-primary transition-colors"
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
                <div className="flex items-center justify-between font-mono text-xs sm:text-[11px] mb-2 text-ink-muted">
                  <span>{dict.eam.kicker}</span>
                  <span>{dict.eam.badge}</span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-ink-primary tracking-tight">
                  {dict.eam.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {dict.eam.desc}
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="grid grid-cols-3 gap-2 sm:gap-1.5">
                  {dict.eam.nodes.map((node, idx) => {
                    const active = idx === eamNodeIdx
                    return (
                      <button
                        key={node.id}
                        type="button"
                        aria-pressed={active}
                        title={`${node.label} - ${node.sub}`}
                        onClick={() => setEamNodeIdx(idx)}
                        className={`min-h-[44px] sm:min-h-0 flex flex-col items-center justify-center px-1.5 py-2 sm:px-2 sm:py-2 rounded-md border text-center transition-colors cursor-pointer ${
                          active
                            ? 'border-accent-border bg-accent-subtle text-ink-primary'
                            : 'border-hairline bg-canvas text-ink-secondary hover:border-hairline-strong'
                        }`}
                      >
                        <div className="font-mono text-xs sm:text-[11px] font-medium leading-tight">
                          {node.label}
                        </div>
                        <div className="hidden sm:block font-mono text-[10px] text-ink-muted truncate mt-0.5">
                          {node.sub}
                        </div>
                      </button>
                    )
                  })}
                </div>

                <div className="p-3 rounded-lg border border-hairline bg-canvas space-y-1.5 text-xs">
                  <p className="sm:hidden font-mono text-xs uppercase tracking-wider text-ink-muted">
                    {activeEam.label} · {activeEam.sub}
                  </p>
                  <p className="text-ink-primary leading-snug">{activeEam.owner}</p>
                  <p className="font-mono text-xs sm:text-[11px] text-ink-muted leading-snug">
                    {activeEam.resilience}
                  </p>
                </div>
              </div>
            </article>

            {/* Case 2: OSS Incident & Dispatch */}
            <article className="flex-1 rounded-xl border border-hairline-strong bg-surface-1 p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between font-mono text-xs sm:text-[11px] mb-2 text-ink-muted">
                  <span>{dict.oss.kicker}</span>
                  <span>{dict.oss.badge}</span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-ink-primary tracking-tight">
                  {dict.oss.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {dict.oss.desc}
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="grid grid-cols-3 gap-2 sm:gap-1.5">
                  {dict.oss.nodes.map((node, idx) => {
                    const active = idx === ossNodeIdx
                    return (
                      <button
                        key={node.id}
                        type="button"
                        aria-pressed={active}
                        title={`${node.label} - ${node.sub}`}
                        onClick={() => setOssNodeIdx(idx)}
                        className={`min-h-[44px] sm:min-h-0 flex flex-col items-center justify-center px-1.5 py-2 sm:px-2 sm:py-2 rounded-md border text-center transition-colors cursor-pointer ${
                          active
                            ? 'border-accent-border bg-accent-subtle text-ink-primary'
                            : 'border-hairline bg-canvas text-ink-secondary hover:border-hairline-strong'
                        }`}
                      >
                        <div className="font-mono text-xs sm:text-[11px] font-medium leading-tight">
                          {node.label}
                        </div>
                        <div className="hidden sm:block font-mono text-[10px] text-ink-muted truncate mt-0.5">
                          {node.sub}
                        </div>
                      </button>
                    )
                  })}
                </div>

                <div className="p-3 rounded-lg border border-hairline bg-canvas space-y-1.5 text-xs">
                  <p className="sm:hidden font-mono text-xs uppercase tracking-wider text-ink-muted">
                    {activeOss.label} · {activeOss.sub}
                  </p>
                  <p className="text-ink-primary leading-snug">{activeOss.owner}</p>
                  <p className="font-mono text-xs sm:text-[11px] text-positive leading-snug">
                    {activeOss.resilience}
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
              <div className="flex items-center justify-between gap-2 font-mono text-xs sm:text-[11px] text-ink-muted mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-ink-primary font-medium text-xs">DOM</span>
                  <span>·</span>
                  <span className="tabular-nums">v{domVersion}</span>
                </div>
                <button
                  type="button"
                  onClick={() => openProductXRay('dom')}
                  title={xrayDict.triggerTitle}
                  aria-label={`${xrayDict.triggerAria} DOM`}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 px-3 sm:px-2.5 sm:py-1.5 rounded-md border border-hairline bg-canvas text-ink-muted hover:text-ink-primary hover:border-hairline-strong hover:bg-surface-2 transition-colors cursor-pointer shrink-0"
                >
                  <ScanIcon size={12} />
                  <span>X-Ray</span>
                </button>
              </div>
              <p className="font-mono text-xs sm:text-[11px] text-ink-muted mb-2.5">{dict.dom.badge}</p>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                {dict.dom.desc}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs sm:text-[11px] text-ink-muted pt-2.5 border-t border-hairline">
              <span>React · TypeScript · IndexedDB · BYO-Cloud</span>
              <span className="text-ink-secondary shrink-0">{dict.dom.status}</span>
            </div>
          </article>

          <article className="rounded-xl border border-hairline bg-surface-1/60 p-5 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-xs sm:text-[11px] text-ink-muted mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-ink-primary font-medium text-xs">c3admin</span>
                  <span>·</span>
                  <span className="tabular-nums">v{c3adminVersion}</span>
                </div>
                <button
                  type="button"
                  onClick={() => openProductXRay('c3admin')}
                  title={xrayDict.triggerTitle}
                  aria-label={`${xrayDict.triggerAria} c3admin`}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 px-3 sm:px-2.5 sm:py-1.5 rounded-md border border-hairline bg-canvas text-ink-muted hover:text-ink-primary hover:border-hairline-strong hover:bg-surface-2 transition-colors cursor-pointer shrink-0"
                >
                  <ScanIcon size={12} />
                  <span>X-Ray</span>
                </button>
              </div>
              <p className="font-mono text-xs sm:text-[11px] text-ink-muted mb-2.5">{dict.c3admin.badge}</p>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                {dict.c3admin.desc}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs sm:text-[11px] text-ink-muted pt-2.5 border-t border-hairline">
              <span>React · TypeScript · Supabase · Capacitor</span>
              <span className="text-positive shrink-0">{dict.c3admin.live}</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
