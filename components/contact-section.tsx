'use client'

import { useState } from 'react'
import { useLanguage } from '@/lib/language-context'
import { t, translations } from '@/lib/translations'
import { profile } from '@/lib/content'
import {
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  ExternalLinkIcon,
  FileTextIcon,
  MailIcon,
} from '@/components/icons'

export function ContactSection() {
  const { lang } = useLanguage()
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [emailError, setEmailError] = useState<string | null>(null)
  const [copiedTemplate, setCopiedTemplate] = useState(false)
  const [templateError, setTemplateError] = useState<string | null>(null)
  const [showActionBar, setShowActionBar] = useState(false)

  const items = translations[lang].contact.items

  const introTemplate =
    lang === 'es'
      ? 'Hola Pablo, estuve revisando tu portfolio y proyectos (gripm, c3admin). Me interesó tu enfoque en arquitectura y producto y me gustaría conversar sobre un proyecto/oportunidad...'
      : 'Hi Pablo, I was reviewing your portfolio and projects (gripm, c3admin). I was impressed by your approach to architecture and product, and would love to discuss a project/opportunity...'

  const gmailWebIntentUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email
  )}&su=${encodeURIComponent(
    lang === 'es'
      ? 'Conversación con Pablo Javier Rodríguez'
      : 'Conversation with Pablo Javier Rodríguez'
  )}`

  const schedule15MinUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email
  )}&su=${encodeURIComponent(
    lang === 'es'
      ? 'Agendar 15 min: Consulta de Arquitectura & Producto'
      : 'Schedule 15 min: Architecture & Product Advisory'
  )}&body=${encodeURIComponent(
    lang === 'es'
      ? 'Hola Pablo, estuve revisando tu portfolio. Me gustaría coordinar una charla breve de 15 minutos para explorar una oportunidad o asesoría técnica.'
      : 'Hi Pablo, I reviewed your portfolio. I would like to set up a quick 15-minute sync to explore an advisory or project inquiry.'
  )}`

  const handleCopyEmail = async () => {
    setEmailError(null)
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopiedEmail(true)
      setShowActionBar(true)
      setTimeout(() => setCopiedEmail(false), 3000)
    } catch {
      setCopiedEmail(false)
      setShowActionBar(true)
      setEmailError(
        lang === 'es'
          ? 'No se pudo acceder al portapapeles. Copiá el correo manualmente o abrí Gmail.'
          : 'Clipboard unavailable. Copy the address manually or open Gmail below.'
      )
    }
  }

  const handleCopyTemplate = async () => {
    setTemplateError(null)
    try {
      await navigator.clipboard.writeText(introTemplate)
      setCopiedTemplate(true)
      setTimeout(() => setCopiedTemplate(false), 3000)
    } catch {
      setCopiedTemplate(false)
      setTemplateError(
        lang === 'es'
          ? 'No se pudo copiar la plantilla al portapapeles.'
          : 'Could not copy intro template to clipboard.'
      )
    }
  }

  return (
    <section id="contact" className="pt-16 pb-24 border-t border-hairline scroll-mt-20 bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-2">
            {lang === 'es' ? '05 / Contacto Directo' : '05 / Direct Contact'}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight">
            {t(lang, 'contact.title')}
          </h2>
          <p className="text-sm text-ink-secondary mt-2 max-w-xl leading-relaxed">
            {t(lang, 'contact.subtitle')}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 mb-12">
          {/* Contact Channels */}
          <div className="space-y-4">
            <div className="p-5 rounded-none border border-hairline bg-surface-1">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-mono text-ink-muted uppercase tracking-wider font-medium">
                  {t(lang, 'contact.email_label')}
                </span>
                <span className="text-[11px] font-mono text-lens-product">
                  {lang === 'es'
                    ? 'Respuesta < 24 hs - Canal directo'
                    : '< 24h Response - Direct channel'}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 pb-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-0 text-sm sm:text-base text-ink-primary hover:text-accent transition-colors font-medium font-mono cursor-pointer break-all"
                  title={lang === 'es' ? 'Enviar correo directamente' : 'Send email directly'}
                >
                  <MailIcon size={16} className="text-ink-muted shrink-0" />
                  <span>{profile.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-1.5 rounded-[2px] text-xs font-mono font-medium transition-colors cursor-pointer shrink-0 border ${
                    copiedEmail
                      ? 'bg-lens-product-subtle text-lens-product border-lens-product'
                      : 'bg-canvas text-ink-primary hover:bg-surface-2 border-hairline-strong'
                  }`}
                >
                  {copiedEmail ? (
                    <>
                      <CheckIcon size={13} />
                      <span>
                        {lang === 'es' ? 'Copiado al portapapeles' : 'Copied to clipboard'}
                      </span>
                    </>
                  ) : (
                    <>
                      <CopyIcon size={13} className="text-ink-muted" />
                      <span>{lang === 'es' ? 'Copiar' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>

              {emailError && (
                <p
                  role="alert"
                  className="mb-3 px-3 py-2 rounded-none bg-status-danger-subtle border border-status-danger text-[11px] font-mono text-status-danger"
                >
                  {emailError}
                </p>
              )}

              <p className="text-[11px] text-ink-muted font-mono flex items-center gap-2 pb-1">
                <span>{t(lang, 'contact.response_time')}</span>
                <span className="text-hairline-strong">·</span>
                <span>{lang === 'es' ? 'Sin intermediarios' : 'Direct contact'}</span>
              </p>

              {showActionBar ? (
                <div className="pt-4 mt-3 border-t border-hairline space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-ink-muted font-medium">
                      {lang === 'es' ? 'Opciones de Contacto Directo' : 'Direct Contact Shortcuts'}
                    </span>
                    <span className="text-[10px] font-mono text-ink-muted">
                      {lang === 'es' ? 'Cero fricción' : 'Zero friction'}
                    </span>
                  </div>

                  <div className="flex flex-col lg:flex-row gap-2">
                    <a
                      href={gmailWebIntentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-h-[44px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-[2px] text-[11px] font-mono font-medium text-ink-primary bg-canvas hover:bg-surface-2 border border-hairline-strong transition-colors cursor-pointer whitespace-nowrap"
                      title={
                        lang === 'es'
                          ? 'Redactar directamente en Gmail Web'
                          : 'Draft directly in Gmail Web'
                      }
                    >
                      <MailIcon size={13} className="text-accent shrink-0" />
                      <span>{lang === 'es' ? 'Abrir en Gmail' : 'Open in Gmail'}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyTemplate}
                      className={`flex-1 min-h-[44px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-[2px] text-[11px] font-mono font-medium transition-colors cursor-pointer whitespace-nowrap border ${
                        copiedTemplate
                          ? 'bg-lens-product-subtle text-lens-product border-lens-product'
                          : 'bg-canvas text-ink-primary hover:bg-surface-2 border-hairline-strong'
                      }`}
                      title={introTemplate}
                    >
                      {copiedTemplate ? (
                        <>
                          <CheckIcon size={13} />
                          <span>{lang === 'es' ? 'Intro copiada' : 'Intro copied'}</span>
                        </>
                      ) : (
                        <>
                          <FileTextIcon size={13} className="text-ink-muted shrink-0" />
                          <span>{lang === 'es' ? 'Copiar Intro' : 'Copy Intro'}</span>
                        </>
                      )}
                    </button>

                    <a
                      href={schedule15MinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-h-[44px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-[2px] text-[11px] font-mono font-medium text-ink-inverse bg-accent hover:bg-accent-hover border border-accent transition-colors cursor-pointer whitespace-nowrap"
                      title={
                        lang === 'es'
                          ? 'Coordinar llamada de 15 minutos'
                          : 'Schedule a 15-minute sync'
                      }
                    >
                      <CalendarIcon size={13} className="shrink-0" />
                      <span>{lang === 'es' ? 'Agendar 15 min' : 'Book 15 min'}</span>
                    </a>
                  </div>

                  {templateError && (
                    <p
                      role="alert"
                      className="px-3 py-2 rounded-none bg-status-danger-subtle border border-status-danger text-[11px] font-mono text-status-danger"
                    >
                      {templateError}
                    </p>
                  )}

                  {copiedTemplate && (
                    <p className="text-[11px] text-ink-secondary font-mono bg-canvas p-2.5 rounded-none border border-hairline line-clamp-2">
                      &ldquo;{introTemplate}&rdquo;
                    </p>
                  )}
                </div>
              ) : (
                <div className="pt-3 mt-2 border-t border-hairline">
                  <button
                    type="button"
                    onClick={() => setShowActionBar(true)}
                    className="min-h-[44px] sm:min-h-0 text-[11px] font-mono text-accent hover:text-accent-hover transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>
                      {lang === 'es'
                        ? 'Ver opciones de contacto rápido (Gmail, Intro, 15m)'
                        : 'Quick contact shortcuts (Gmail, Intro, 15m)'}
                    </span>
                    <ChevronDownIcon size={12} />
                  </button>
                </div>
              )}
            </div>

            {/* LinkedIn Card */}
            <div className="p-4 rounded-none border border-hairline bg-surface-1">
              <p className="text-[11px] font-mono text-ink-muted mb-1">
                {t(lang, 'contact.linkedin_label')}
              </p>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-sm text-accent hover:text-accent-hover transition-colors font-medium cursor-pointer"
              >
                <span>{t(lang, 'contact.linkedin_cta').replace(' →', '')}</span>
                <ExternalLinkIcon size={13} />
              </a>
            </div>

            {/* Location Card */}
            <div className="p-4 rounded-none border border-hairline bg-surface-1">
              <p className="text-[11px] font-mono text-ink-muted mb-1">
                {t(lang, 'contact.location_label')}
              </p>
              <p className="text-sm text-ink-primary">
                {profile.location.country} ({profile.location.timezone})
              </p>
              <p className="text-[11px] text-ink-secondary mt-0.5">
                {t(lang, 'contact.location_detail')}
              </p>
            </div>
          </div>

          {/* Conversations I'm interested in */}
          <div>
            <p className="text-[11px] font-mono text-ink-muted uppercase tracking-wider mb-4">
              {t(lang, 'contact.looking_for')}
            </p>
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.title} className="flex gap-3">
                  <span className="text-accent shrink-0 mt-0.5 font-mono text-xs">-</span>
                  <div>
                    <p className="text-sm font-medium text-ink-primary">{item.title}</p>
                    <p className="text-xs text-ink-secondary mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 rounded-none bg-surface-1 border border-hairline border-l-2 border-l-accent">
              <p className="text-xs text-ink-secondary leading-relaxed italic">
                {t(lang, 'contact.closing')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
