'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/lib/language-context'
import { getDictionary } from '@/lib/i18n'
import { profile } from '@/lib/content'
import { ArrowRightIcon, CheckIcon, CopyIcon, DownloadIcon, TerminalIcon } from '@/components/icons'
import { openAgentConnect } from '@/components/agent-connect-modal'

export function Hero() {
  const { lang } = useLanguage()
  const dict = getDictionary(lang).hero
  const [copiedEmail, setCopiedEmail] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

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

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    sectionRef.current.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    sectionRef.current.style.setProperty('--my', `${e.clientY - rect.top}px`)
    sectionRef.current.style.setProperty('--grid-hover', '1')
  }

  const handlePointerLeave = () => {
    if (!sectionRef.current) return
    sectionRef.current.style.setProperty('--grid-hover', '0')
  }

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden min-h-[100svh] sm:min-h-0 flex flex-col justify-between pt-24 pb-6 sm:pt-36 sm:pb-24 border-b border-hairline bg-canvas"
    >
      {/* Subtle monochrome studio light */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 bg-[linear-gradient(125deg,transparent_20%,var(--hero-glow)_48%,transparent_72%)]"
      />

      {/* Base subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 65% 75% at 80% 45%, black 15%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 65% 75% at 80% 45%, black 15%, transparent 75%)',
        }}
      />

      {/* Pointer-illuminated drafting grid layer (mouse only, zero re-renders) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: 'calc(var(--grid-hover, 0) * 0.16)',
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), black 0%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), black 0%, transparent 100%)',
        }}
      />

      <div className="relative max-w-5xl mx-auto px-6 sm:px-8 w-full my-auto">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3.5 mb-7">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-hairline-strong shrink-0 group">
              <Image
                src={profile.avatar}
                alt={profile.name}
                width={48}
                height={48}
                className="portrait-dark w-full h-full object-cover scale-[1.05] translate-y-[4%] transition-opacity duration-300 ease-out"
                priority
              />
              <Image
                src={profile.avatarLight}
                alt=""
                aria-hidden="true"
                width={48}
                height={48}
                className="portrait-light absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ease-out"
                priority
              />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-ink-primary leading-tight">
                {profile.name}
              </p>
              <p className="font-mono text-xs sm:text-[11px] text-ink-muted mt-0.5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-1.5 leading-snug">
                {(() => {
                  const [roleTitle, ...metaParts] = dict.roleLine.split(' · ')
                  const metaLine = metaParts.join(' · ')
                  return (
                    <>
                      <span className="whitespace-nowrap">{roleTitle}</span>
                      {metaLine && (
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                          <span aria-hidden="true" className="hidden sm:inline">
                            ·
                          </span>
                          <span>{metaLine}</span>
                        </span>
                      )}
                    </>
                  )
                })()}
              </p>
            </div>
          </div>

          <h1 className="font-display text-[34px] sm:text-[46px] font-semibold tracking-[-0.03em] leading-[1.08] sm:leading-[1.1] text-ink-primary">
            {dict.headline}
          </h1>

          <p className="mt-6 text-base sm:text-[17px] text-ink-secondary leading-[1.68] sm:leading-[1.7] max-w-3xl">
            {dict.subcopy}
          </p>

          <div className="mt-9 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5">
            <a
              href="#work"
              onClick={scrollToWork}
              className="inline-flex items-center justify-center gap-2 h-11 sm:h-10 px-4 rounded-md bg-inverse text-ink-inverse text-xs font-mono font-medium hover:opacity-90 transition-opacity cursor-pointer"
            >
              <span>{dict.viewWork}</span>
              <ArrowRightIcon size={13} />
            </a>

            <a
              href={cvHref}
              download
              className="inline-flex items-center justify-center gap-2 h-11 sm:h-10 px-4 rounded-md border border-hairline-strong bg-surface-1 text-ink-primary text-xs font-mono hover:bg-surface-2 transition-colors cursor-pointer"
            >
              <DownloadIcon size={13} />
              <span>{dict.downloadCv}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 h-11 sm:h-10 px-3.5 rounded-md border border-hairline bg-transparent text-ink-secondary text-xs font-mono hover:text-ink-primary hover:border-hairline-strong transition-colors cursor-copy"
            >
              {copiedEmail ? (
                <>
                  <CheckIcon size={13} className="text-positive" />
                  <span className="text-positive">{dict.emailCopied}</span>
                </>
              ) : (
                <>
                  <CopyIcon size={13} />
                  <span>{profile.email}</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2 font-mono text-xs sm:text-[11px] text-ink-muted">
            <TerminalIcon size={12} className="text-positive shrink-0" />
            <span>{dict.agentHintPrefix}</span>
            <button
              type="button"
              onClick={openAgentConnect}
              className="text-ink-secondary hover:text-ink-primary underline decoration-hairline-strong underline-offset-4 transition-colors cursor-pointer"
            >
              {dict.agentHintAction}
            </button>
          </div>
        </div>
      </div>

      {/* Subtle bottom anchor on mobile full-viewport cover */}
      <div className="relative sm:hidden max-w-5xl mx-auto px-6 w-full pt-4 flex justify-center">
        <a
          href="#work"
          onClick={scrollToWork}
          className="inline-flex items-center gap-2 min-h-[44px] px-3 font-mono text-xs text-ink-muted hover:text-ink-primary transition-colors cursor-pointer"
        >
          <span>{dict.scrollCue}</span>
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  )
}
