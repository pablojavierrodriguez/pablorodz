'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/lib/language-context'
import { t } from '@/lib/translations'
import { profile, thesis } from '@/lib/content'
import { ArrowRightIcon, ChevronDownIcon, ChevronUpIcon } from '@/components/icons'
import { HeroSplitLens } from '@/components/hero-split-lens'

export function Hero() {
  const { lang } = useLanguage()
  const [dossierOpen, setDossierOpen] = useState(false)
  const dossierTriggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!dossierOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDossierOpen(false)
        dossierTriggerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [dossierOpen])

  const scrollToSection = (e: React.MouseEvent<HTMLElement>, selector: string) => {
    e.preventDefault()
    const target = document.querySelector(selector) as HTMLElement | null
    if (target) {
      const heading = target.querySelector('h2') || target
      const topOffset = heading.getBoundingClientRect().top + window.scrollY - 96
      window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' })
    }
  }

  const dossierMetrics = [
    {
      value: '3,500+',
      label: lang === 'es' ? 'Usuarios OSS migrados' : 'OSS Users Migrated',
      tone: 'text-ink-primary',
    },
    {
      value: '+30%',
      label: lang === 'es' ? 'Automatización ITSM' : 'ITSM Automation',
      tone: 'text-ink-primary',
    },
    {
      value: '-25%',
      label: 'MTTR ITSM',
      tone: 'text-lens-product',
    },
  ]

  const dossierRows = [
    {
      tag: lang === 'es' ? 'Actual' : 'Current',
      title: lang === 'es' ? 'Arquitecto de Soluciones · Personal' : 'Solutions Architect · Personal',
      detail:
        lang === 'es'
          ? 'OSS (tickets, órdenes y workflows) · TM Forum ODA'
          : 'OSS (tickets, orders & workflows) · TM Forum ODA',
      target: '#experience',
      highlight: true,
    },
    {
      tag: lang === 'es' ? 'Previo' : 'Previous',
      title: 'Technical Product Owner · Personal',
      detail:
        lang === 'es'
          ? 'BMC Helix ITSM + NetOps · +30% automatización · -25% MTTR'
          : 'BMC Helix ITSM + NetOps · +30% automation · -25% MTTR',
      target: '#experience',
      highlight: false,
    },
    {
      tag: lang === 'es' ? 'Propios' : 'Own',
      title: lang === 'es' ? 'Productos & Sistemas Propios' : 'Own Products & Systems',
      detail: 'gripm (MCP) · gripm-playbook · c3admin · DOM',
      target: '#systems',
      highlight: false,
    },
  ]

  return (
    <section className="pt-24 sm:pt-28 pb-14 sm:pb-20 border-b border-hairline bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT COLUMN: Editorial Identity */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-ink-primary">
              {profile.name}
            </h1>

            <p className="w-full mt-4 pb-5 border-b border-hairline text-xs sm:text-[13px] font-mono text-ink-secondary">
              {t(lang, 'hero.role')}
            </p>

            <p className="mt-6 text-base text-ink-secondary leading-[1.65] font-normal">
              {thesis[lang]}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 w-full sm:w-auto">
              <a
                href="#systems"
                onClick={(e) => scrollToSection(e, '#systems')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[2px] bg-inverse text-ink-inverse text-xs sm:text-sm font-mono font-medium hover:bg-accent hover:text-ink-inverse transition-colors cursor-pointer sm:min-w-[10.5rem]"
              >
                <span>{t(lang, 'hero.cta_systems')}</span>
                <ArrowRightIcon size={14} />
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-[2px] border border-hairline-strong bg-surface-1 text-ink-primary text-xs sm:text-sm font-mono font-medium hover:bg-surface-2 hover:border-accent-border transition-colors cursor-pointer sm:min-w-[9rem]"
              >
                {t(lang, 'hero.cta_contact')}
              </a>
            </div>

            {/* Metadata Links */}
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-ink-muted">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer"
              >
                GitHub
              </a>
              <span className="text-hairline-strong">/</span>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer"
              >
                LinkedIn
              </a>
              <span className="text-hairline-strong">/</span>
              <span className="text-ink-muted">{profile.location.timezone}</span>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Split-Lens Viewer */}
          <div className="lg:col-span-7 w-full">
            <HeroSplitLens />
          </div>
        </div>

        {/* Full-Width Aligned Trajectory Dossier */}
        <div className="mt-8 w-full rounded-none border border-hairline bg-surface-1">
          <button
            ref={dossierTriggerRef}
            type="button"
            onClick={() => setDossierOpen((prev) => !prev)}
            aria-expanded={dossierOpen}
            aria-controls="hero-trajectory-dossier"
            className="min-h-[64px] w-full px-4 py-2.5 flex items-center justify-between gap-4 text-left hover:bg-surface-2 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <Image
                src={profile.avatar}
                alt={profile.name}
                width={44}
                height={44}
                className="w-[44px] h-[44px] object-cover object-center grayscale contrast-105 rounded-[2px] border border-hairline-strong shrink-0"
                priority
              />
              <div className="min-w-0 flex flex-col sm:flex-row sm:items-center sm:gap-3">
                <p className="text-xs font-medium text-ink-primary truncate">
                  {lang === 'es'
                    ? 'Arquitecto de Soluciones · Personal'
                    : 'Solutions Architect · Personal'}
                </p>
                <span className="hidden sm:inline text-hairline-strong">/</span>
                <p className="font-mono text-[11px] text-ink-muted tabular-nums truncate">
                  {lang === 'es'
                    ? 'TM Forum ODA · 3,500+ usuarios OSS · -25% MTTR'
                    : 'TM Forum ODA · 3,500+ OSS users · -25% MTTR'}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-accent shrink-0">
              <span>
                {dossierOpen ? (lang === 'es' ? 'Cerrar' : 'Close') : 'Dossier'}
              </span>
              {dossierOpen ? <ChevronUpIcon size={13} /> : <ChevronDownIcon size={13} />}
            </span>
          </button>

          {dossierOpen && (
            <div id="hero-trajectory-dossier" className="border-t border-hairline">
              {/* 3-Figure Ledger */}
              <div className="grid grid-cols-3 divide-x divide-hairline border-b border-hairline bg-canvas">
                {dossierMetrics.map((metric) => (
                  <div key={metric.label} className="px-4 py-3">
                    <div className={`font-mono text-sm font-semibold tabular-nums ${metric.tone}`}>
                      {metric.value}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-ink-muted truncate">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* 3 Navigable Rows */}
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-hairline">
                {dossierRows.map((row) => (
                  <button
                    key={row.title}
                    type="button"
                    onClick={(e) => {
                      setDossierOpen(false)
                      scrollToSection(e, row.target)
                    }}
                    className="w-full min-h-[44px] px-4 py-3 text-left hover:bg-surface-2 transition-colors cursor-pointer flex items-start justify-between gap-3 group"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-mono text-[10px] uppercase tracking-wider shrink-0 ${
                            row.highlight ? 'text-accent' : 'text-ink-muted'
                          }`}
                        >
                          {row.tag}
                        </span>
                        <span className="text-xs font-medium text-ink-primary group-hover:text-accent transition-colors truncate">
                          {row.title}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-ink-muted truncate">
                        {row.detail}
                      </p>
                    </div>
                    <ArrowRightIcon
                      size={13}
                      className="text-ink-muted group-hover:text-ink-primary shrink-0 mt-1"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
