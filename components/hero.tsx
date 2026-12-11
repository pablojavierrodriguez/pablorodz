'use client'

import Image from 'next/image'
import { useLanguage } from '@/lib/language-context'
import { useLiveStats } from '@/lib/use-live-stats'
import { profile } from '@/lib/content'
import { ArrowRightIcon, ArrowUpRightIcon } from '@/components/icons'

export function Hero() {
  const { lang } = useLanguage()
  const { getStats } = useLiveStats()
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
      label: lang === 'es' ? 'Casos de Estudio' : 'Case Studies',
      detail:
        lang === 'es'
          ? 'Integración EAM ↔ ERP · Work Management e ITSM'
          : 'EAM ↔ ERP integration · Work Management & ITSM',
      target: '#cases',
    },
    {
      num: '02',
      label: lang === 'es' ? 'Open Source' : 'Open Source',
      detail: `gripm (@gripm/board v${gripmVersion}) · MCP & local-first`,
      target: '#engineering',
    },
    {
      num: '03',
      label: lang === 'es' ? 'Experiencia' : 'Experience',
      detail:
        lang === 'es'
          ? 'Operaciones telecom, Product Ownership y Arquitectura'
          : 'Telecom operations, Product Ownership & Architecture',
      target: '#experience',
    },
  ]

  return (
    <section className="pt-24 sm:pt-28 pb-14 sm:pb-20 border-b border-hairline bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* LEFT COLUMN: Grounded, human positioning */}
          <div className="lg:col-span-7 flex flex-col justify-between text-left">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-4">
                {lang === 'es'
                  ? 'Arquitecto de Soluciones · Remoto (UTC-3)'
                  : 'Solutions Architect · Remote (UTC-3)'}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-ink-primary">
                {profile.name}
              </h1>

              <p className="mt-3 pb-5 border-b border-hairline text-sm sm:text-[15px] font-mono text-ink-secondary">
                {lang === 'es'
                  ? 'Arquitectura de Soluciones OSS · Producto Técnico · Software Propio'
                  : 'OSS Solutions Architecture · Technical Product · Independent Software'}
              </p>

              <p className="mt-6 text-base sm:text-[17px] text-ink-secondary leading-[1.65] max-w-2xl">
                {lang === 'es'
                  ? 'Arquitecto de Soluciones en operaciones telecom (OSS), con un recorrido que pasó por soporte técnico, mejora de procesos y product ownership. En paralelo, diseño y construyo herramientas para desarrolladores y productos web — como gripm, un espacio de trabajo local-first para equipos y agentes de IA.'
                  : 'Solutions Architect in telecom operations (OSS), with a background spanning technical support, process improvement, and product ownership. Outside my corporate role, I design and build developer tools and web software—most recently gripm, a local-first workspace for developers and AI agents.'}
              </p>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#cases"
                onClick={(e) => scrollToSection(e, '#cases')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-inverse text-ink-inverse text-xs sm:text-sm font-mono font-medium hover:bg-accent transition-colors cursor-pointer"
              >
                <span>{lang === 'es' ? 'Ver casos de estudio' : 'View case studies'}</span>
                <ArrowRightIcon size={14} />
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 border border-hairline-strong bg-surface-1 text-ink-primary text-xs sm:text-sm font-mono font-medium hover:bg-surface-2 hover:border-accent-border transition-colors cursor-pointer"
              >
                {lang === 'es' ? 'Contacto' : 'Contact'}
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Clean Summary Index Card */}
          <div className="lg:col-span-5 flex flex-col border border-hairline-strong bg-surface-1">
            {/* Identity Header */}
            <div className="px-4 py-3.5 border-b border-hairline bg-canvas flex items-center gap-3.5">
              <Image
                src={profile.avatar}
                alt={profile.name}
                width={44}
                height={44}
                className="w-[44px] h-[44px] object-cover object-center grayscale contrast-105 border border-hairline-strong shrink-0"
                priority
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-ink-primary truncate">
                  {lang === 'es'
                    ? 'Arquitecto de Soluciones · Personal'
                    : 'Solutions Architect · Personal'}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-ink-muted truncate">
                  {lang === 'es'
                    ? 'Telecom Argentina · Dominio OSS'
                    : 'Telecom Argentina · OSS Domain'}
                </p>
              </div>
            </div>

            {/* 3 Navigation Rows */}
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

            {/* Direct Links Footer */}
            <div className="px-4 py-3 border-t border-hairline bg-canvas flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
              <div className="flex items-center gap-3">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-secondary hover:text-accent transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRightIcon size={11} />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-secondary hover:text-accent transition-colors"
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
