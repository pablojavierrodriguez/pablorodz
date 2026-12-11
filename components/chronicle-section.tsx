'use client'

import { useLanguage } from '@/lib/language-context'
import { t } from '@/lib/translations'
import { experience, education, profile } from '@/lib/content'
import { ArrowUpRightIcon } from '@/components/icons'

export function ChronicleSection() {
  const { lang } = useLanguage()

  return (
    <section id="experience" className="pt-16 pb-24 border-t border-hairline scroll-mt-20 bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-2">
              {lang === 'es' ? '03 / Trayectoria Operativa' : '03 / Operating Trajectory'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight">
              {t(lang, 'chronicle.title')}
            </h2>
            <p className="text-sm text-ink-secondary mt-2 max-w-lg leading-relaxed">
              {t(lang, 'chronicle.subtitle')}
            </p>
          </div>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-xs font-mono text-accent hover:text-accent-hover transition-colors self-start sm:self-end shrink-0 cursor-pointer"
          >
            <span>{t(lang, 'chronicle.linkedin_cta').replace(' →', '')}</span>
            <ArrowUpRightIcon size={13} />
          </a>
        </div>

        {/* Unified Timeline: roles and measurable impact folded together */}
        <div className="mb-16">
          {experience.map((entry) => (
            <div key={entry.id} className="flex gap-4">
              <div className="flex flex-col items-center pt-1.5">
                <div
                  className={`w-2 h-2 rounded-none border shrink-0 ${
                    entry.isCurrent
                      ? 'bg-accent border-accent'
                      : 'bg-canvas border-hairline-strong'
                  }`}
                />
                <div className="w-px flex-1 bg-hairline mt-1.5" />
              </div>

              <div className="pb-8 flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-sm text-ink-primary">{entry.title[lang]}</h3>
                    {entry.isCurrent && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-[2px] bg-accent-subtle text-accent border border-accent-border">
                        {t(lang, 'chronicle.current')}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-mono text-ink-muted tabular-nums shrink-0">
                    {entry.period[lang]}
                  </span>
                </div>
                <p className="text-xs text-ink-muted font-mono mb-2">{entry.company}</p>
                <p className="text-xs text-ink-secondary leading-relaxed">{entry.summary[lang]}</p>
                {entry.outcomes && entry.outcomes.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {entry.outcomes.map((outcome) => (
                      <span
                        key={outcome.es}
                        className="text-[11px] font-mono tabular-nums px-2.5 py-0.5 rounded-[2px] bg-lens-product-subtle text-lens-product border border-hairline-strong"
                      >
                        {outcome[lang]}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Education & Credentials */}
        <div>
          <h3 className="font-display text-lg sm:text-xl font-medium text-ink-primary mb-6 border-b border-hairline pb-3">
            {t(lang, 'education.title')}
          </h3>
          <div className="grid sm:grid-cols-2 gap-8">
            <div>
              <p className="text-[11px] font-mono text-ink-muted uppercase tracking-wider mb-3">
                {t(lang, 'education.degrees')}
              </p>
              <div className="space-y-4">
                {education.degrees.map((d) => (
                  <div key={d.institution} className="border-l-2 border-hairline-strong pl-3.5">
                    <p className="text-xs font-medium text-ink-primary">{d.degree[lang]}</p>
                    <p className="text-[11px] text-ink-secondary font-mono">{d.institution}</p>
                    <p className="text-[11px] text-ink-muted font-mono tabular-nums">
                      {d.period} · {d.status[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] font-mono text-ink-muted uppercase tracking-wider mb-3">
                {t(lang, 'education.certs')}
              </p>
              <ul className="space-y-2">
                {education.certifications.map((cert) => (
                  <li key={cert} className="flex gap-2 text-xs text-ink-secondary">
                    <span className="text-ink-muted shrink-0 font-mono">-</span>
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-6 p-4 rounded-none bg-surface-1 border border-hairline">
            <p className="text-[11px] font-mono text-ink-muted mb-1">
              {t(lang, 'education.continuous')}
            </p>
            <p className="text-xs text-ink-secondary leading-relaxed">
              {t(lang, 'education.continuous_text')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
