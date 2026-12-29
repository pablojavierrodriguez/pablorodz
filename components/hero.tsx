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
      {/* Subtle monochrome studio light + architectural schematic echoing LinkedIn identity */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 bg-[linear-gradient(125deg,transparent_20%,var(--hero-glow)_48%,transparent_72%)]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 640 340"
        fill="none"
        className="pointer-events-none select-none hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-[540px] lg:w-[640px] h-auto text-ink-primary opacity-[0.075]"
      >
        {/* UX wireframe frame */}
        <rect x="44" y="76" width="84" height="58" rx="4" stroke="currentColor" strokeWidth="1" />
        <line x1="44" y1="90" x2="128" y2="90" stroke="currentColor" strokeWidth="1" />
        <rect x="54" y="100" width="28" height="22" rx="2" stroke="currentColor" strokeWidth="0.9" />
        <line x1="90" y1="104" x2="118" y2="104" stroke="currentColor" strokeWidth="0.9" />
        <line x1="90" y1="112" x2="112" y2="112" stroke="currentColor" strokeWidth="0.9" />

        {/* Process & workflow connectors */}
        <path d="M128 105 H192 V156 H244" stroke="currentColor" strokeWidth="1" />
        <path d="M192 105 H276" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="192" cy="105" r="3" fill="currentColor" />
        <circle cx="244" cy="156" r="3" stroke="currentColor" strokeWidth="1" />

        {/* Process nodes */}
        <rect x="276" y="88" width="68" height="34" rx="4" stroke="currentColor" strokeWidth="1" />
        <line x1="288" y1="105" x2="332" y2="105" stroke="currentColor" strokeWidth="0.9" />

        <rect x="244" y="139" width="76" height="34" rx="4" stroke="currentColor" strokeWidth="1" />
        <line x1="256" y1="156" x2="308" y2="156" stroke="currentColor" strokeWidth="0.9" />

        {/* Routing lines to isometric system blocks */}
        <path d="M344 105 H412 V144 H452" stroke="currentColor" strokeWidth="1" />
        <path d="M320 156 H386 V218 H452" stroke="currentColor" strokeWidth="1" />
        <circle cx="412" cy="144" r="2.5" fill="currentColor" />
        <circle cx="386" cy="218" r="2.5" fill="currentColor" />

        {/* Isometric cube 1 (system core) */}
        <path d="M492 108 L532 130 L492 152 L452 130 Z" stroke="currentColor" strokeWidth="1" />
        <path d="M452 130 V174 L492 196 V152" stroke="currentColor" strokeWidth="1" />
        <path d="M532 130 V174 L492 196" stroke="currentColor" strokeWidth="1" />

        {/* Isometric cube 2 (integration / data block) */}
        <path d="M558 184 L594 204 L558 224 L522 204 Z" stroke="currentColor" strokeWidth="1" />
        <path d="M522 204 V244 L558 264 V224" stroke="currentColor" strokeWidth="1" />
        <path d="M594 204 V244 L558 264" stroke="currentColor" strokeWidth="1" />

        {/* Connecting baseline */}
        <path d="M492 196 V224 H522" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
      </svg>

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 w-full">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-7">
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={44}
              height={44}
              className="w-11 h-11 rounded-full object-cover border border-hairline-strong shrink-0"
              priority
            />
            <div className="min-w-0">
              <p className="text-sm font-medium text-ink-primary leading-tight">
                {profile.name}
              </p>
              <p className="font-mono text-[11px] text-ink-muted mt-0.5">
                Product Thinking · Solution Architecture · Digital Transformation
              </p>
            </div>
          </div>

          <h1 className="font-display text-4xl sm:text-[52px] font-semibold tracking-[-0.035em] leading-[1.06] text-ink-primary">
            {lang === 'es' ? (
              <>
                Agregar valor real.
                <br />
                Sistemas sólidos y productos que operan.
              </>
            ) : (
              <>
                Add real value.
                <br />
                Systems that hold up, products built to ship.
              </>
            )}
          </h1>

          <p className="mt-6 text-base sm:text-lg text-ink-secondary leading-[1.68] max-w-2xl">
            {lang === 'es' ? (
              <>
                De día diseño cómo sistemas grandes y complejos se integran sin romper la operación. De noche,{' '}
                <span className="text-ink-primary font-medium">
                  convierto especificaciones en software real
                </span>
                .
              </>
            ) : (
              <>
                I spend my days figuring out how large, messy systems should talk to each other without breaking the operation. At night,{' '}
                <span className="text-ink-primary font-medium">
                  I turn specs into working software
                </span>
                .
              </>
            )}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-2.5">
            <a
              href="#work"
              onClick={scrollToWork}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md bg-inverse text-ink-inverse text-xs font-mono font-medium hover:opacity-90 transition-opacity cursor-pointer"
            >
              <span>{lang === 'es' ? 'Ver trabajo' : 'Selected work'}</span>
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
