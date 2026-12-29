'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/lib/language-context'
import { getDictionary } from '@/lib/i18n'
import { profile } from '@/lib/content'
import { ArrowRightIcon, CheckIcon, CopyIcon, DownloadIcon } from '@/components/icons'

export function Hero() {
  const { lang } = useLanguage()
  const dict = getDictionary(lang).hero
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
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-hairline-strong shrink-0 group cursor-pointer">
              <Image
                src={profile.avatar}
                alt={profile.name}
                width={48}
                height={48}
                className="w-full h-full object-cover scale-[1.05] translate-y-[4%]"
                priority
              />
              <Image
                src={profile.avatarLight}
                alt=""
                aria-hidden="true"
                width={48}
                height={48}
                className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out"
              />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-ink-primary leading-tight">
                {profile.name}
              </p>
              <p className="font-mono text-[11px] text-ink-muted mt-0.5">
                {dict.roleLine}
              </p>
            </div>
          </div>

          <h1 className="font-display text-3xl sm:text-[46px] font-semibold tracking-[-0.03em] leading-[1.1] text-ink-primary">
            {dict.headline}
          </h1>

          <p className="mt-6 text-base sm:text-[17px] text-ink-secondary leading-[1.7] max-w-2xl">
            {dict.subcopy}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-2.5">
            <a
              href="#work"
              onClick={scrollToWork}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md bg-inverse text-ink-inverse text-xs font-mono font-medium hover:opacity-90 transition-opacity cursor-pointer"
            >
              <span>{dict.viewWork}</span>
              <ArrowRightIcon size={13} />
            </a>

            <a
              href={cvHref}
              download
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md border border-hairline-strong bg-surface-1 text-ink-primary text-xs font-mono hover:bg-surface-2 transition-colors"
            >
              <DownloadIcon size={13} />
              <span>{dict.downloadCv}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 h-10 px-3.5 rounded-md border border-hairline bg-transparent text-ink-secondary text-xs font-mono hover:text-ink-primary hover:border-hairline-strong transition-colors cursor-pointer"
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
        </div>
      </div>
    </section>
  )
}
