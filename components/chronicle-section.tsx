'use client'

import { useState } from 'react'
import { useLanguage } from '@/lib/language-context'
import { experience, education, profile } from '@/lib/content'
import { ArrowUpRightIcon, ChevronDownIcon, ChevronUpIcon } from '@/components/icons'

export function ChronicleSection() {
  const { lang } = useLanguage()
  const [expandedId, setExpandedId] = useState<string | null>(experience[0]?.id ?? null)
  const [showCreds, setShowCreds] = useState(false)

  return (
    <section id="experience" className="py-16 sm:py-20 border-b border-hairline scroll-mt-16 bg-canvas">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-2">
              {lang === 'es' ? '02 / Recorrido' : '02 / Trajectory'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight">
              {lang === 'es'
                ? '18 años adentro de la operación, no mirando desde afuera'
                : '18 years inside operations, not watching from the sidelines'}
            </h2>
            <p className="mt-2 text-sm text-ink-secondary max-w-2xl leading-relaxed">
              {lang === 'es'
                ? 'Empecé atendiendo soporte técnico en 2008. Pasar por procesos, análisis y Product Ownership antes de llegar a Arquitectura es lo que me mantiene cerca de la fricción real.'
                : 'I started in technical support in 2008. Going through processes, business analysis, and Product Ownership before Solutions Architecture is what keeps my decisions grounded in how things actually run.'}
            </p>
          </div>

          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-mono text-ink-secondary hover:text-ink-primary transition-colors self-start sm:self-end shrink-0"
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
                  className="w-full py-4 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 hover:bg-surface-1/50 transition-colors cursor-pointer px-2 -mx-2 rounded-md group"
                >
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 min-w-0">
                    <span className="font-mono text-xs text-ink-muted tabular-nums w-36 shrink-0">
                      {entry.period[lang]}
                    </span>
                    <span className="text-sm font-medium text-ink-primary group-hover:text-accent transition-colors">
                      {entry.title[lang]}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      · {entry.company}
                    </span>
                  </div>

                  <span className="text-ink-muted shrink-0 self-end sm:self-center">
                    {isOpen ? <ChevronUpIcon size={14} /> : <ChevronDownIcon size={14} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-5 pt-1 sm:pl-[156px] space-y-3">
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed max-w-2xl">
                      {entry.summary[lang]}
                    </p>
                    {entry.outcomes && entry.outcomes.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {entry.outcomes.map((outcome) => (
                          <span
                            key={outcome.en}
                            className="text-[11px] font-mono tabular-nums px-2.5 py-1 rounded-md bg-surface-1 text-ink-primary border border-hairline"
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
            className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer"
          >
            <span>
              {lang === 'es'
                ? `Educación y certificaciones (UNLZ + ${education.certifications.length})`
                : `Education & certifications (UNLZ + ${education.certifications.length})`}
            </span>
            {showCreds ? <ChevronUpIcon size={13} /> : <ChevronDownIcon size={13} />}
          </button>

          {showCreds && (
            <div className="mt-4 p-5 rounded-xl border border-hairline bg-surface-1 grid sm:grid-cols-2 gap-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-2.5">
                  {lang === 'es' ? 'Formación' : 'Degree'}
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
                  {lang === 'es' ? 'Certificaciones' : 'Certifications'}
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
