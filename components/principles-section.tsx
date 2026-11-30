'use client'

import { useLanguage } from '@/lib/language-context'
import { t } from '@/lib/translations'
import { stages, principles } from '@/lib/content'

export function PrinciplesSection() {
  const { lang } = useLanguage()

  return (
    <section id="principles" className="pt-14 pb-24 border-t border-white/[0.04] scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-10 cursor-default">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="font-mono text-[11px] text-zinc-500 uppercase tracking-widest block">03</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              {lang === 'es' ? 'Enfoque' : 'Approach'}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {t(lang, 'principles.title')}
          </h2>
          <p className="text-sm text-zinc-400 mt-2.5 max-w-2xl leading-relaxed">
            {t(lang, 'principles.subtitle')}
          </p>
        </div>

        {/* Business stages: one decision and one trade-off each */}
        <div className="grid gap-4 sm:grid-cols-3 mb-14">
          {stages.map((stage) => (
            <article
              key={stage.id}
              className="flex flex-col gap-3 p-5 rounded-xl border border-white/[0.08] bg-white/[0.015]"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-[11px] text-indigo-400/90 font-semibold">{stage.number}</span>
                <span className="font-mono text-[10px] text-zinc-500 text-right leading-snug">
                  {stage.badge[lang]}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-white leading-snug">{stage.title[lang]}</h3>
              <p className="text-xs text-zinc-300 leading-relaxed flex-1">{stage.decision[lang]}</p>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                <span className="font-mono uppercase tracking-wider text-zinc-600 mr-1.5">Trade-off</span>
                {stage.tradeoff[lang]}
              </p>
              <p className="font-mono text-[11px] text-emerald-400/90 pt-3 border-t border-white/[0.06]">
                {stage.metric[lang]}
              </p>
            </article>
          ))}
        </div>

        {/* Principles: one line each */}
        <div className="border-t border-white/[0.06]">
          {principles.map((principle) => (
            <div
              key={principle.id}
              className="grid grid-cols-[2rem_1fr] gap-x-3 py-4 border-b border-white/[0.06]"
            >
              <span className="font-mono text-xs text-indigo-400/80 pt-0.5">{principle.number}</span>
              <div>
                <h3 className="text-sm font-semibold text-white">{principle.title[lang]}</h3>
                <p className="mt-1 text-xs text-zinc-400 leading-relaxed">{principle.line[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
