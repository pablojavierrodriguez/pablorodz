'use client'

import { useLanguage } from '@/lib/language-context'
import { t } from '@/lib/translations'
import { experience, education, profile } from '@/lib/content'

export function ChronicleSection() {
  const { lang } = useLanguage()

  return (
    <section id="experience" className="pt-14 pb-24 border-t border-white/[0.04] scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] text-zinc-500 uppercase tracking-widest block mb-1">02</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">{t(lang, 'chronicle.title')}</h2>
            <p className="text-sm text-zinc-400 mt-1 max-w-lg">{t(lang, 'chronicle.subtitle')}</p>
          </div>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-indigo-400 hover:text-indigo-300 transition-colors self-start sm:self-end shrink-0 cursor-pointer flex items-center gap-1 group"
          >
            <span>{t(lang, 'chronicle.linkedin_cta')}</span>
          </a>
        </div>

        {/* Timeline: one entry per role, impact folded in as metrics */}
        <div className="mb-14">
          {experience.map((entry) => (
            <div key={entry.id} className="flex gap-4">
              <div className="flex flex-col items-center pt-1.5">
                <div
                  className={`w-2 h-2 rounded-full border-2 shrink-0 ${
                    entry.isCurrent
                      ? 'bg-emerald-400 border-emerald-400'
                      : 'bg-transparent border-zinc-600'
                  }`}
                />
                <div className="w-px flex-1 bg-white/[0.05] mt-1" />
              </div>

              <div className="pb-7 flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-sm text-white">{entry.title[lang]}</h3>
                    {entry.isCurrent && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-400/10 text-emerald-400 border border-emerald-400/20">
                        {t(lang, 'chronicle.current')}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500 shrink-0">{entry.period[lang]}</span>
                </div>
                <p className="text-xs text-zinc-500 font-mono mb-1.5">{entry.company}</p>
                <p className="text-xs text-zinc-400 leading-relaxed">{entry.summary[lang]}</p>
                {entry.outcomes && entry.outcomes.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {entry.outcomes.map((outcome) => (
                      <span
                        key={outcome.es}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-400/[0.07] text-emerald-300/90 border border-emerald-400/20"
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

        {/* --- EDUCATION & CREDENTIALS --- */}
        <div>
          <h3 className="text-sm font-mono text-zinc-500 uppercase tracking-widest mb-6 border-b border-white/[0.04] pb-3">
            {t(lang, 'education.title')}
          </h3>
          <div className="grid sm:grid-cols-2 gap-8">
            <div>
              <p className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider mb-3">
                {t(lang, 'education.degrees')}
              </p>
              <div className="space-y-4">
                {education.degrees.map((d) => (
                  <div key={d.institution} className="border-l-2 border-white/[0.08] pl-3">
                    <p className="text-xs font-medium text-white">{d.degree[lang]}</p>
                    <p className="text-[11px] text-zinc-500 font-mono">{d.institution}</p>
                    <p className="text-[11px] text-zinc-600 font-mono">{d.period} · {d.status[lang]}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider mb-3">
                {t(lang, 'education.certs')}
              </p>
              <ul className="space-y-2">
                {education.certifications.map((cert) => (
                  <li key={cert} className="flex gap-2 text-xs text-zinc-400">
                    <span className="text-zinc-600 shrink-0">·</span>
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-6 p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
            <p className="text-[11px] font-mono text-zinc-500 mb-1">{t(lang, 'education.continuous')}</p>
            <p className="text-xs text-zinc-400">{t(lang, 'education.continuous_text')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
