'use client'

import { useState } from 'react'
import { useLanguage } from '@/lib/language-context'
import { getDictionary } from '@/lib/i18n'
import { experience, education, profile } from '@/lib/content'
import { ArrowUpRightIcon, ChevronDownIcon, ChevronUpIcon } from '@/components/icons'

export function ChronicleSection() {
  const { lang } = useLanguage()
  const dict = getDictionary(lang).experience
  const [expandedId, setExpandedId] = useState<string | null>(experience[0]?.id ?? null)
  const [showCreds, setShowCreds] = useState(false)

  return (
    <section id="experience" className="py-16 sm:py-20 border-b border-hairline scroll-mt-16 bg-canvas">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs sm:text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-2">
              {dict.kicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight">
              {dict.title}
            </h2>
          </div>

          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-0 text-xs font-mono text-ink-secondary hover:text-ink-primary transition-colors self-start sm:self-end shrink-0"
          >
            <span>LinkedIn</span>
            <ArrowUpRightIcon size={13} />
          </a>
        </div>

        {/* Clean Expandable Rows */}
        <div className="border-t border-hairline divide-y divide-hairline">
          {experience.map((entry) => {
            const isOpen = expandedId === entry.id
            return (
              <div key={entry.id}>
                <button
                  type="button"
                  onClick={() => setExpandedId((cur) => (cur === entry.id ? null : entry.id))}
                  aria-expanded={isOpen}
                  className="w-full py-4 text-left flex items-start sm:items-center justify-between gap-3 hover:bg-surface-1/50 transition-colors cursor-pointer px-2 -mx-2 rounded-md group"
                >
                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-3 gap-y-0.5 min-w-0">
                    <span className="font-mono text-xs text-ink-muted tabular-nums sm:w-36 shrink-0">
                      {entry.period[lang]}
                    </span>
                    <span className="text-sm font-medium text-ink-primary group-hover:text-accent transition-colors leading-snug">
                      {entry.title[lang]}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      <span className="hidden sm:inline">· </span>
                      {entry.company}
                    </span>
                  </div>

                  <span className="text-ink-muted shrink-0 mt-1 sm:mt-0">
                    {isOpen ? <ChevronUpIcon size={15} /> : <ChevronDownIcon size={15} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-5 pt-1 sm:pl-[156px] space-y-3">
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed max-w-2xl">
                      {entry.summary[lang]}
                    </p>
                    {entry.companyUrl && (
                      <a
                        href={entry.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-0 font-mono text-xs sm:text-[11px] text-ink-muted hover:text-ink-primary transition-colors"
                      >
                        <span>{entry.company}</span>
                        <ArrowUpRightIcon size={11} />
                      </a>
                    )}
                    {entry.outcomes && entry.outcomes.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {entry.outcomes.map((outcome) => (
                          <span
                            key={outcome.en}
                            className="text-xs sm:text-[11px] font-mono tabular-nums px-2.5 py-1 rounded-md bg-surface-1 text-ink-primary border border-hairline"
                          >
                            {outcome[lang]}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Quiet Collapsible Credentials */}
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setShowCreds((prev) => !prev)}
            aria-expanded={showCreds}
            className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-0 font-mono text-xs text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer"
          >
            <span>
              {dict.credentialsPrefix} {education.certifications.length})
            </span>
            {showCreds ? <ChevronUpIcon size={13} /> : <ChevronDownIcon size={13} />}
          </button>

          {showCreds && (
            <div className="mt-4 p-5 rounded-xl border border-hairline bg-surface-1 grid sm:grid-cols-2 gap-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-2.5">
                  {dict.degreeLabel}
                </p>
                {education.degrees.map((d) => (
                  <div key={d.institution}>
                    <p className="text-xs font-medium text-ink-primary">{d.degree[lang]}</p>
                    <p className="font-mono text-[11px] text-ink-secondary mt-0.5">
                      {d.institution} · {d.period}
                    </p>
                  </div>
                ))}
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-2.5">
                  {dict.certificationsLabel}
                </p>
                <ul className="space-y-1.5">
                  {education.certifications.map((cert) => (
                    <li key={cert} className="text-xs text-ink-secondary flex gap-2">
                      <span className="font-mono text-ink-muted">-</span>
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
