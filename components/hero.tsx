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
      label: lang === 'es' ? 'Casos de Arquitectura (ADRs)' : 'Enterprise Architecture (ADRs)',
      detail:
        lang === 'es'
          ? 'Límites SoR EAM ↔ ERP · WFM/WOM & BMC Helix (TMF)'
          : 'EAM ↔ ERP SoR boundaries · WFM/WOM & BMC Helix (TMF)',
      target: '#cases',
    },
    {
      num: '02',
      label: lang === 'es' ? 'Ingeniería Abierta' : 'Public Engineering Proof',
      detail: `gripm (@gripm/board v${gripmVersion}) · MCP · Local-first`,
      target: '#engineering',
    },
    {
      num: '03',
      label: lang === 'es' ? 'Escala Operativa Real' : 'Production Track Record',
      detail:
        lang === 'es'
          ? '18 años en Telco · 3,500+ usuarios OSS · −25% MTTR'
          : '18 yrs Telecom · 3,500+ OSS users · −25% MTTR',
      target: '#experience',
    },
  ]

  return (
    <section className="pt-24 sm:pt-28 pb-14 sm:pb-20 border-b border-hairline bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* LEFT COLUMN: Sharp Positioning */}
          <div className="lg:col-span-7 flex flex-col justify-between text-left">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-4">
                {lang === 'es'
                  ? 'Dossier de Arquitectura & Operaciones · Remoto UTC-3'
                  : 'Architecture & Operations Dossier · Remote UTC-3 (US Overlap)'}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-ink-primary">
                {profile.name}
              </h1>

              <p className="mt-3 pb-5 border-b border-hairline text-sm sm:text-[15px] font-mono text-ink-secondary">
                {lang === 'es'
                  ? 'Arquitecto de Soluciones e Integraciones · OSS, EAM & ITSM'
                  : 'Solutions & Integration Architect · OSS, EAM & ITSM'}
              </p>

              <p className="mt-6 text-base sm:text-[17px] text-ink-secondary leading-[1.65] max-w-2xl">
                {lang === 'es'
                  ? '18 años operando infraestructura telecom a gran escala, definiendo límites estrictos de Sistema de Registro e integraciones bajo estándares TM Forum — y construyendo software moderno directamente en producción.'
                  : '18 years operating large-scale telecom platforms, defining strict System-of-Record boundaries and TM Forum integrations—and shipping modern software directly to production.'}
              </p>
            </div>

            {/* CTAs aligned cleanly with bottom of right column */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#cases"
                onClick={(e) => scrollToSection(e, '#cases')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-inverse text-ink-inverse text-xs sm:text-sm font-mono font-medium hover:bg-accent transition-colors cursor-pointer"
              >
                <span>{lang === 'es' ? 'Ver casos de arquitectura' : 'Read architecture cases'}</span>
                <ArrowRightIcon size={14} />
              </a>
              <a
                href="#engineering"
                onClick={(e) => scrollToSection(e, '#engineering')}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 border border-hairline-strong bg-surface-1 text-ink-primary text-xs sm:text-sm font-mono font-medium hover:bg-surface-2 hover:border-accent-border transition-colors cursor-pointer"
              >
                {lang === 'es' ? 'Inspeccionar gripm' : 'Inspect gripm'}
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Fixed, Level Dossier Index Card */}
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
                    ? 'Operó · Arquitectó · Construyó'
                    : 'Operated it · Architected it · Built it'}
                </p>
              </div>
            </div>

            {/* 3 Scannable Proof Rows */}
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
