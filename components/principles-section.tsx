'use client'

import { useLanguage } from '@/lib/language-context'
import { t } from '@/lib/translations'
import { stages, principles } from '@/lib/content'

export function PrinciplesSection() {
  const { lang } = useLanguage()

  return (
    <section id="principles" className="pt-16 pb-24 border-t border-hairline scroll-mt-20 bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-2">
            {lang === 'es' ? '04 / Criterio & Principios' : '04 / Operating Principles'}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight">
            {t(lang, 'principles.title')}
          </h2>
          <p className="text-sm text-ink-secondary mt-2 max-w-2xl leading-relaxed">
            {t(lang, 'principles.subtitle')}
          </p>
        </div>

        {/* Business stages: one decision and one trade-off each */}
        <div className="grid gap-4 sm:grid-cols-3 mb-14">
          {stages.map((stage) => (
            <article
              key={stage.id}
              className="flex flex-col gap-3 p-5 rounded-none border border-hairline bg-surface-1"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted leading-snug">
                {stage.badge[lang]}
              </span>
              <h3 className="font-display text-base font-medium text-ink-primary leading-snug">
                {stage.title[lang]}
              </h3>
              <p className="text-xs text-ink-primary leading-relaxed flex-1">
                {stage.decision[lang]}
              </p>
              <p className="text-[11px] text-ink-secondary leading-relaxed">
                <span className="font-mono uppercase tracking-wider text-ink-muted mr-1.5">
                  Trade-off:
                </span>
                {stage.tradeoff[lang]}
              </p>
              <p className="font-mono text-[11px] text-lens-product tabular-nums pt-3 border-t border-hairline">
                {stage.metric[lang]}
              </p>
            </article>
          ))}
        </div>

        {/* Principles: one line each */}
        <div className="border-t border-hairline divide-y divide-hairline">
          {principles.map((principle) => (
            <div key={principle.id} className="py-4 border-l-2 border-l-accent pl-4">
              <h3 className="text-sm font-semibold text-ink-primary">{principle.title[lang]}</h3>
              <p className="mt-1 text-xs text-ink-secondary leading-relaxed">
                {principle.line[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
