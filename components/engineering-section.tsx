'use client'

import Image from 'next/image'
import { useLanguage } from '@/lib/language-context'
import { useLiveStats } from '@/lib/use-live-stats'
import { systems } from '@/lib/content'
import { ArrowUpRightIcon } from '@/components/icons'

export function EngineeringSection() {
  const { lang } = useLanguage()
  const { getStats } = useLiveStats()

  const gripm = systems[0]
  const playbook = systems[1]
  const gripmStats = getStats('gripm')
  const playbookStats = getStats('gripm-playbook')

  const gripmVersion = (gripmStats?.version ?? '1.12.0').replace(/^v/, '')
  const playbookVersion = (playbookStats?.version ?? '3.0.0').replace(/^v/, '')

  const flowSteps = [
    {
      node: 'AI Agents / IDEs',
      detail: 'Cursor · Claude Code · Antigravity · Windsurf · OpenCode',
    },
    {
      node: 'gripm MCP Server',
      detail: 'JSON-RPC over stdio · Deterministic tool contracts',
    },
    {
      node: 'Git Markdown SoR',
      detail: 'Versioned specs & acceptance criteria alongside code',
    },
    {
      node: 'Local Web Cockpit',
      detail: 'React 18 + Vite · FS watcher · Zero cloud lock-in',
    },
  ]

  return (
    <section id="engineering" className="py-16 sm:py-20 border-b border-hairline scroll-mt-16 bg-surface-1/40">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-2">
              {lang === 'es' ? '02 / Ingeniería Abierta en Producción' : '02 / Public Engineering Proof'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight">
              {lang === 'es'
                ? 'No solo dibujo diagramas: shippeo software moderno'
                : "I don't just draw boxes: I ship production software"}
            </h2>
          </div>
          <p className="text-xs font-mono text-ink-muted max-w-sm leading-relaxed">
            {lang === 'es'
              ? 'Un solo activo público activo para demostrar rigor de arquitectura, TypeScript y gobernanza de agentes.'
              : 'One focused public flagship demonstrating architectural rigor, TypeScript execution, and AI workflow governance.'}
          </p>
        </div>

        {/* Main Flagship Card: gripm */}
        <div className="border border-hairline-strong bg-canvas">
          {/* Spec Bar */}
          <div className="px-5 sm:px-6 py-3.5 border-b border-hairline bg-surface-1 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-sm font-semibold text-ink-primary">gripm</span>
              <span className="font-mono text-[11px] px-2 py-0.5 border border-hairline-strong bg-canvas text-ink-secondary tabular-nums">
                @gripm/board v{gripmVersion}
              </span>
              <span className="font-mono text-[11px] px-2 py-0.5 border border-hairline-strong bg-canvas text-ink-secondary tabular-nums">
                @gripm/playbook v{playbookVersion}
              </span>
              <span className="font-mono text-[11px] text-lens-product">
                {lang === 'es' ? '● Open Source · npm' : '● Open Source · npm'}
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
                  <span>{lang === 'es' ? 'Demo en vivo' : 'Live Demo'}</span>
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

          {/* 2-Column Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-hairline">
            {/* Left: Real Production Screenshot */}
            <div className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between gap-4 bg-surface-1/30">
              <div className="border border-hairline-strong overflow-hidden bg-[#0c0e14]">
                <Image
                  src="/images/projects/gripm-board.png"
                  alt={gripm.previewImage?.alt[lang] ?? 'gripm board'}
                  width={1200}
                  height={750}
                  className="w-full h-auto block"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
                <span>npx @gripm/board</span>
                <span>{lang === 'es' ? 'Local-first · Sin base cloud' : 'Local-first · Zero cloud DB'}</span>
              </div>
            </div>

            {/* Right: Architecture & Why It Matters */}
            <div className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between gap-6">
              <div>
                <p className="text-sm sm:text-[15px] text-ink-primary font-medium leading-relaxed">
                  {gripm.tagline[lang]}
                </p>
                <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
                  {gripm.description[lang]}
                </p>

                {/* Clean Vertical Boundary Flow */}
                <div className="mt-6 border border-hairline-strong divide-y divide-hairline bg-surface-1/50">
                  {flowSteps.map((step, idx) => (
                    <div key={step.node} className="px-3.5 py-2.5 flex items-baseline gap-3">
                      <span className="font-mono text-[10px] text-accent shrink-0">
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <span className="font-mono text-xs font-medium text-ink-primary">
                          {step.node}
                        </span>
                        <p className="font-mono text-[11px] text-ink-muted mt-0.5">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Companion package + Stack */}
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
                      <span>Repo</span>
                      <ArrowUpRightIcon size={12} />
                    </a>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['TypeScript', 'MCP (stdio)', 'React 18', 'Vite', 'Tailwind CSS', 'Node.js CLI'].map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] px-2 py-0.5 border border-hairline bg-surface-1 text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disciplined Scope Note */}
        <p className="mt-4 font-mono text-[11px] text-ink-muted">
          {lang === 'es'
            ? 'Otros desarrollos propios (c3admin SaaS multi-tenant, DOM finanzas local-first) están en pausa estratégica para concentrar la ejecución pública en gripm.'
            : 'Other private builds (c3admin multi-tenant SaaS, DOM local-first finance) are intentionally paused to keep public engineering focus on gripm.'}
        </p>
      </div>
    </section>
  )
}
