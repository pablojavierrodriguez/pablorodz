'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/lib/language-context'
import { profile } from '@/lib/content'
import { ArrowRightIcon, CheckIcon, CopyIcon, DownloadIcon } from '@/components/icons'

export function Hero() {
  const { lang } = useLanguage()
  const [copiedEmail, setCopiedEmail] = useState(false)

  const cvHref = profile.cv[lang]

  const scrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const target = document.querySelector('#work') as HTMLElement | null
    if (target) {
      const topOffset = target.getBoundingClientRect().top + window.scrollY - 72
      window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' })
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36 pb-16 sm:pb-24 border-b border-hairline bg-canvas">
      {/* Subtle monochrome studio light + masked architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 bg-[linear-gradient(125deg,transparent_20%,var(--hero-glow)_48%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 65% 75% at 80% 45%, black 15%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 65% 75% at 80% 45%, black 15%, transparent 75%)',
        }}
      />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 w-full">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3.5 mb-7">
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={48}
              height={48}
              className="w-12 h-12 rounded-full object-cover border border-hairline-strong shrink-0"
              priority
            />
            <div className="min-w-0">
              <p className="text-sm font-medium text-ink-primary leading-tight">
                {profile.name}
              </p>
              <p className="font-mono text-[11px] text-ink-muted mt-0.5">
                {lang === 'es'
                  ? 'Arquitecto de Soluciones y Productos · Remoto (UTC-3)'
                  : 'Solutions & Product Architect · Remote (UTC-3)'}
              </p>
            </div>
          </div>

          <h1 className="font-display text-3xl sm:text-[46px] font-semibold tracking-[-0.03em] leading-[1.1] text-ink-primary">
            {lang === 'es'
              ? 'Diseño arquitecturas de soluciones y productos digitales listos para operar.'
              : 'I design solution architectures and production-ready digital products.'}
          </h1>

          <p className="mt-6 text-base sm:text-[17px] text-ink-secondary leading-[1.7] max-w-2xl">
            {lang === 'es'
              ? 'Convierto problemas operativos complejos en flujos claros, contratos de integración sólidos y software en producción - uniendo criterio de producto, UX y arquitectura escalable.'
              : 'I turn messy operational problems into clear workflows, solid integration contracts, and working software - bridging product judgment, UX, and scalable architecture.'}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-2.5">
            <a
              href="#work"
              onClick={scrollToWork}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md bg-inverse text-ink-inverse text-xs font-mono font-medium hover:opacity-90 transition-opacity cursor-pointer"
            >
              <span>{lang === 'es' ? 'Ver trabajo' : 'View work'}</span>
              <ArrowRightIcon size={13} />
            </a>

            <a
              href={cvHref}
              download
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md border border-hairline-strong bg-surface-1 text-ink-primary text-xs font-mono hover:bg-surface-2 transition-colors"
            >
              <DownloadIcon size={13} />
              <span>{lang === 'es' ? 'Descargar CV (PDF)' : 'Resume (PDF)'}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 h-10 px-3.5 rounded-md border border-hairline bg-transparent text-ink-secondary text-xs font-mono hover:text-ink-primary hover:border-hairline-strong transition-colors cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <CheckIcon size={13} className="text-positive" />
                  <span className="text-positive">{lang === 'es' ? 'Email copiado' : 'Email copied'}</span>
                </>
              ) : (
                <>
                  <CopyIcon size={13} />
                  <span>{profile.email}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
