'use client'

import Image from 'next/image'
import { useLanguage } from '@/lib/language-context'
import { useLiveStats } from '@/lib/use-live-stats'
import { profile, systems } from '@/lib/content'
import { ArrowRightIcon, ArrowUpRightIcon } from '@/components/icons'

export function Hero() {
  const { lang } = useLanguage()
  const { getStats } = useLiveStats()
  const gripm = systems[0]
  const gripmVersion = (getStats('gripm')?.version ?? '1.12.0').replace(/^v/, '')

  const scrollToSection = (e: React.MouseEvent<HTMLElement>, selector: string) => {
    e.preventDefault()
    const target = document.querySelector(selector) as HTMLElement | null
    if (target) {
      const topOffset = target.getBoundingClientRect().top + window.scrollY - 72
      window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' })
    }
  }

  const indexRows = [
    {
      num: '01',
      label: lang === 'es' ? 'Casos de Arquitectura' : 'Architecture Case Studies',
      detail:
        lang === 'es'
          ? 'Desacoplamiento EAM ↔ ERP · Orquestación orientada a eventos'
          : 'EAM ↔ ERP decoupling · Event-driven orchestration',
      target: '#work',
    },
    {
      num: '02',
      label: lang === 'es' ? 'Producto Open Source' : 'Open-Source Product',
      detail: `gripm (@gripm/board v${gripmVersion}) · MCP & local-first`,
      target: '#gripm',
    },
    {
      num: '03',
      label: lang === 'es' ? 'Modelo Operativo y Trayectoria' : 'Operating Model & Background',
      detail:
        lang === 'es'
          ? 'Límites SoR · Especificación de producto · Código en TypeScript'
          : 'SoR boundaries · Product specs · TypeScript tooling',
      target: '#approach',
    },
  ]

  return (
    <section className="relative pt-24 sm:pt-28 pb-16 sm:pb-20 border-b border-hairline bg-canvas bg-[radial-gradient(ellipse_65%_45%_at_50%_0%,rgba(110,158,255,0.08),transparent_72%)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 flex flex-col justify-between text-left">
            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-accent mb-4">
                {lang === 'es'
                  ? 'Remoto · UTC-3 (Solapamiento EE. UU. / Américas)'
                  : 'Remote · UTC-3 (US / Americas overlap)'}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-ink-primary">
                {profile.name}
              </h1>

              <p className="mt-3 pb-5 border-b border-hairline text-sm sm:text-base font-mono text-ink-secondary">
                {lang === 'es'
                  ? 'Solutions Architect & Product Builder'
                  : 'Solutions Architect & Product Builder'}
              </p>

              <p className="mt-6 text-base sm:text-[17px] text-ink-secondary leading-[1.68] max-w-2xl">
                {lang === 'es'
                  ? 'Diseño flujos API-first, límites de Sistema de Registro e integraciones orientadas a eventos para operaciones B2B complejas. En paralelo a la arquitectura enterprise, construyo herramientas open-source en TypeScript como gripm.'
                  : 'I design API-first workflows, System of Record boundaries, and event-driven integrations for complex B2B operations. Alongside enterprise architecture, I build open-source developer tools in TypeScript—including gripm.'}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                onClick={(e) => scrollToSection(e, '#work')}
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-md bg-inverse text-ink-inverse text-xs sm:text-sm font-mono font-medium hover:bg-white transition-colors cursor-pointer"
              >
                <span>{lang === 'es' ? 'Ver casos y código' : 'View selected work'}</span>
                <ArrowRightIcon size={14} />
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-md border border-hairline-strong bg-surface-1 text-ink-primary text-xs sm:text-sm font-mono font-medium hover:bg-surface-2 hover:border-accent-border transition-colors cursor-pointer"
              >
                {lang === 'es' ? 'Contacto' : 'Contact'}
              </a>

              {/* Direct gripm GitHub / npm links above the fold */}
              <div className="flex items-center gap-3 pl-1 sm:pl-2 font-mono text-xs text-ink-muted">
                {gripm.links.github && (
                  <a
                    href={gripm.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink-secondary hover:text-accent transition-colors"
                  >
                    <span>gripm GitHub</span>
                    <ArrowUpRightIcon size={12} />
                  </a>
                )}
                {gripm.links.npm && (
                  <a
                    href={gripm.links.npm}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink-secondary hover:text-accent transition-colors"
                  >
                    <span>npm</span>
                    <ArrowUpRightIcon size={12} />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Level Summary Card */}
          <div className="lg:col-span-5 flex flex-col rounded-lg border border-hairline-strong bg-surface-1 overflow-hidden">
            <div className="px-4 py-3.5 border-b border-hairline bg-canvas/60 flex items-center gap-3.5">
              <Image
                src={profile.avatar}
                alt={profile.name}
                width={42}
                height={42}
                className="w-[42px] h-[42px] object-cover object-center grayscale contrast-105 rounded-md border border-hairline-strong shrink-0"
                priority
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-ink-primary truncate">
                  {profile.name}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-ink-muted truncate">
                  {lang === 'es'
                    ? 'Integraciones B2B · Workflows · Open Source'
                    : 'B2B Integrations · Workflows · Open Source'}
                </p>
              </div>
            </div>

            <div className="divide-y divide-hairline flex-1 flex flex-col justify-center">
              {indexRows.map((row) => (
                <button
                  key={row.num}
                  type="button"
                  onClick={(e) => scrollToSection(e, row.target)}
                  className="w-full px-4 py-3.5 text-left hover:bg-surface-2 transition-colors cursor-pointer flex items-start justify-between gap-3 group"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-semibold text-accent shrink-0">
                        {row.num}
                      </span>
                      <span className="text-xs font-semibold text-ink-primary group-hover:text-accent transition-colors truncate">
                        {row.label}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-ink-secondary truncate">
                      {row.detail}
                    </p>
                  </div>
                  <ArrowRightIcon
                    size={13}
                    className="text-ink-muted group-hover:text-accent shrink-0 mt-1 transition-colors"
                  />
                </button>
              ))}
            </div>

            <div className="px-4 py-3 border-t border-hairline bg-canvas/60 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
              <div className="flex items-center gap-3">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-secondary hover:text-ink-primary transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRightIcon size={11} />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-secondary hover:text-ink-primary transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon size={11} />
                </a>
              </div>
              <span>{profile.location.timezone}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
