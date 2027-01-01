'use client'

import { useState } from 'react'
import { useLanguage } from '@/lib/language-context'
import { getDictionary } from '@/lib/i18n'
import { profile } from '@/lib/content'
import {
  ArrowUpRightIcon,
  CheckIcon,
  ClockIcon,
  CopyIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  TerminalIcon,
} from '@/components/icons'
import { openAgentConnect } from '@/components/agent-connect-modal'

export function ContactSection() {
  const { lang } = useLanguage()
  const dict = getDictionary(lang).contact
  const [copiedEmail, setCopiedEmail] = useState(false)

  const linkedinPath = profile.links.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com/, '')
  const githubPath = profile.links.github.replace(/^https?:\/\/(www\.)?github\.com/, '')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2500)
    } catch {
      // Fallback: mailto link is right next to it
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-20 scroll-mt-14 sm:scroll-mt-16 bg-canvas">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs sm:text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-2">
              {dict.kicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight">
              {dict.title}
            </h2>
            <p className="text-sm text-ink-secondary mt-2 max-w-xl leading-relaxed">
              {dict.subtitle}
            </p>
          </div>

          <div className="w-full sm:w-auto grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-2 font-mono text-xs shrink-0">
            <button
              type="button"
              onClick={openAgentConnect}
              className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 px-3 sm:py-1.5 rounded-md border border-hairline-strong bg-surface-2 text-ink-primary hover:border-accent transition-colors cursor-pointer"
            >
              <TerminalIcon size={12} className="text-positive" />
              <span>{dict.connectAgent}</span>
            </button>
            <a
              href={profile.cv.en}
              download
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 px-3 sm:py-1.5 rounded-md border border-hairline bg-surface-1 text-ink-secondary hover:text-ink-primary hover:border-hairline-strong transition-colors"
            >
              <DownloadIcon size={12} />
              <span>CV (EN · PDF)</span>
            </a>
            <a
              href={profile.cv.es}
              download
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 px-3 sm:py-1.5 rounded-md border border-hairline bg-surface-1 text-ink-secondary hover:text-ink-primary hover:border-hairline-strong transition-colors"
            >
              <DownloadIcon size={12} />
              <span>CV (ES · PDF)</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Direct Channels (4 equal rows) */}
          <div className="lg:col-span-5 rounded-xl border border-hairline-strong bg-surface-1 divide-y divide-hairline overflow-hidden flex flex-col">
            <div className="flex-1 flex flex-col justify-center px-5 py-4">
              <p className="font-mono text-xs sm:text-[10px] uppercase tracking-wider text-ink-muted mb-1.5">
                {dict.emailLabel}
              </p>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 font-mono text-xs sm:text-sm text-ink-primary hover:text-accent transition-colors whitespace-nowrap min-w-0 truncate"
                >
                  <MailIcon size={14} className="text-ink-muted shrink-0" />
                  <span className="truncate">{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copiedEmail ? dict.copied : `${dict.copy} ${profile.email}`}
                  className="inline-flex items-center justify-center gap-1.5 w-11 h-11 sm:w-auto sm:h-auto sm:px-2.5 sm:py-1 rounded-md border border-hairline bg-canvas font-mono text-xs sm:text-[11px] text-ink-secondary hover:text-ink-primary hover:border-hairline-strong transition-colors cursor-copy shrink-0"
                >
                  {copiedEmail ? (
                    <CheckIcon size={14} className="text-positive" />
                  ) : (
                    <CopyIcon size={14} />
                  )}
                  <span className="hidden sm:inline">{copiedEmail ? dict.copied : dict.copy}</span>
                </button>
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-center px-5 py-4">
              <p className="font-mono text-xs sm:text-[10px] uppercase tracking-wider text-ink-muted mb-1.5">
                {dict.timezoneLabel}
              </p>
              <p className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary">
                <ClockIcon size={14} className="text-ink-muted shrink-0" />
                <span>{dict.timezoneValue}</span>
              </p>
            </div>

            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-between gap-3 px-5 py-4 hover:bg-surface-2/60 transition-colors group"
            >
              <div className="min-w-0">
                <p className="font-mono text-xs sm:text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                  LinkedIn
                </p>
                <p className="inline-flex items-center gap-2 font-mono text-xs text-ink-primary group-hover:text-accent transition-colors max-w-full">
                  <LinkedInIcon
                    size={14}
                    className="text-ink-muted group-hover:text-accent transition-colors shrink-0"
                  />
                  <span className="truncate">
                    <span className="hidden sm:inline">linkedin.com</span>{linkedinPath}
                  </span>
                </p>
              </div>
              <ArrowUpRightIcon
                size={14}
                className="text-ink-muted group-hover:text-accent transition-colors shrink-0"
              />
            </a>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-between gap-3 px-5 py-4 hover:bg-surface-2/60 transition-colors group"
            >
              <div className="min-w-0">
                <p className="font-mono text-xs sm:text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                  GitHub
                </p>
                <p className="inline-flex items-center gap-2 font-mono text-xs text-ink-primary group-hover:text-accent transition-colors max-w-full">
                  <GitHubIcon
                    size={14}
                    className="text-ink-muted group-hover:text-accent transition-colors shrink-0"
                  />
                  <span className="truncate">
                    <span className="hidden sm:inline">github.com</span>{githubPath}
                  </span>
                </p>
              </div>
              <ArrowUpRightIcon
                size={14}
                className="text-ink-muted group-hover:text-accent transition-colors shrink-0"
              />
            </a>
          </div>

          {/* Right: Where I fit best */}
          <div className="lg:col-span-7 rounded-xl border border-hairline-strong bg-surface-1 divide-y divide-hairline overflow-hidden flex flex-col">
            <div className="px-5 py-3 bg-canvas/60">
              <p className="font-mono text-xs sm:text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                {dict.focusAreasHeader}
              </p>
            </div>
            {dict.focusAreas.map((item) => (
              <div key={item.title} className="flex-1 flex flex-col justify-center p-5">
                <h3 className="text-sm font-semibold text-ink-primary">{item.title}</h3>
                <p className="mt-1 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
