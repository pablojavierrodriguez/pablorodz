'use client'

import { useState } from 'react'
import { useLanguage } from '@/lib/language-context'
import { profile } from '@/lib/content'
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from '@/components/icons'

export function ContactSection() {
  const { lang } = useLanguage()
  const [copiedEmail, setCopiedEmail] = useState(false)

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
    <section id="contact" className="py-16 sm:py-20 scroll-mt-16 bg-canvas">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="rounded-xl border border-hairline-strong bg-surface-1 p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-2">
              {lang === 'es' ? '03 / Contacto' : '03 / Contact'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight">
              {lang === 'es'
                ? 'Si tenés un problema complejo y querés charlarlo directo, escribime.'
                : 'Have a messy problem and want a straight conversation? Reach out.'}
            </h2>
            <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">
              {lang === 'es'
                ? 'Trabajo remoto desde Argentina (UTC-3), con horario compatible con todo América. Me interesan roles y proyectos donde producto, UX y arquitectura se definan juntos.'
                : 'Working remotely from Argentina (UTC-3) with full Americas overlap. Most interested in roles and projects where product, UX, and architecture are shaped together.'}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 h-9 px-3.5 rounded-md bg-inverse text-ink-inverse font-mono text-xs font-medium hover:opacity-90 transition-opacity"
              >
                <MailIcon size={13} />
                <span>{profile.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-hairline-strong bg-canvas font-mono text-xs text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <CheckIcon size={12} className="text-positive" />
                    <span className="text-positive">{lang === 'es' ? 'Copiado' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <CopyIcon size={12} />
                    <span>{lang === 'es' ? 'Copiar' : 'Copy'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 md:items-end shrink-0 font-mono text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={profile.cv.en}
                download
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-hairline bg-canvas text-ink-secondary hover:text-ink-primary hover:border-hairline-strong transition-colors"
              >
                <DownloadIcon size={12} />
                <span>CV (EN · PDF)</span>
              </a>
              <a
                href={profile.cv.es}
                download
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-hairline bg-canvas text-ink-secondary hover:text-ink-primary hover:border-hairline-strong transition-colors"
              >
                <DownloadIcon size={12} />
                <span>CV (ES · PDF)</span>
              </a>
            </div>

            <div className="flex items-center gap-4 text-ink-secondary pt-1">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-ink-primary transition-colors"
              >
                <GitHubIcon size={13} />
                <span>GitHub</span>
                <ArrowUpRightIcon size={12} />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-ink-primary transition-colors"
              >
                <LinkedInIcon size={13} />
                <span>LinkedIn</span>
                <ArrowUpRightIcon size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
