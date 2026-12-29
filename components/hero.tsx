'use client'

import { useState } from 'react'
import { useLanguage } from '@/lib/language-context'
import { profile } from '@/lib/content'
import { ArrowRightIcon, CheckIcon, CopyIcon, DownloadIcon } from '@/components/icons'

export function Hero() {
  const { lang } = useLanguage()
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
    <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 border-b border-hairline bg-canvas">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 w-full">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-ink-muted mb-5">
            {profile.name} ·{' '}
            {lang === 'es'
              ? 'Arquitecto de Soluciones & Product Builder'
              : 'Solutions Architect & Product Builder'}{' '}
            · UTC-3
          </p>

          <h1 className="font-display text-4xl sm:text-[52px] font-semibold tracking-[-0.035em] leading-[1.06] text-ink-primary">
            {lang === 'es' ? (
              <>
                Sistemas que resisten.
                <br />
                Productos pensados para operar.
              </>
            ) : (
              <>
                Systems that hold up.
                <br />
                Products built to ship.
              </>
            )}
          </h1>

          <p className="mt-6 text-base sm:text-lg text-ink-secondary leading-[1.68] max-w-2xl">
            {lang === 'es' ? (
              <>
                De día diseño cómo sistemas grandes y complejos se integran sin romper la operación. De noche,{' '}
                <span className="text-ink-primary font-medium">
                  convierto especificaciones en software real
                </span>
                .
              </>
            ) : (
              <>
                I spend my days figuring out how large, messy systems should talk to each other without breaking the operation. At night,{' '}
                <span className="text-ink-primary font-medium">
                  I turn specs into working software
                </span>
                .
              </>
            )}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-2.5">
            <a
              href="#work"
              onClick={scrollToWork}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md bg-inverse text-ink-inverse text-xs font-mono font-medium hover:opacity-90 transition-opacity cursor-pointer"
            >
              <span>{lang === 'es' ? 'Ver trabajo' : 'Selected work'}</span>
              <ArrowRightIcon size={13} />
            </a>

            <a
              href={cvHref}
              download
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md border border-hairline-strong bg-surface-1 text-ink-primary text-xs font-mono hover:bg-surface-2 transition-colors"
            >
              <DownloadIcon size={13} />
              <span>{lang === 'es' ? 'Descargar CV (PDF)' : 'Resume (PDF)'}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 h-10 px-3.5 rounded-md border border-hairline bg-transparent text-ink-secondary text-xs font-mono hover:text-ink-primary hover:border-hairline-strong transition-colors cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <CheckIcon size={13} className="text-positive" />
                  <span className="text-positive">{lang === 'es' ? 'Email copiado' : 'Email copied'}</span>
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
