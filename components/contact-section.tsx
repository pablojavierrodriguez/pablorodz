'use client'

import { useState } from 'react'
import { useLanguage } from '@/lib/language-context'
import { profile } from '@/lib/content'
import {
  ArrowUpRightIcon,
  CheckIcon,
  ClockIcon,
  CopyIcon,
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
      setTimeout(() => setCopiedEmail(false), 2500)
    } catch {
      // Fallback: mailto link is right next to it
    }
  }

  const focusAreas = [
    {
      title: 'Solutions & Integration Architecture',
      desc:
        lang === 'es'
          ? 'Flujos API-first, límites de Sistema de Registro e integraciones complejas entre plataformas B2B.'
          : 'API-first workflows, System of Record boundaries, and complex cross-platform B2B integrations.',
    },
    {
      title: 'Solutions / Forward Deployed Engineering',
      desc:
        lang === 'es'
          ? 'Implementaciones técnicas enterprise, automatización de flujos y arquitectura orientada a eventos.'
          : 'Enterprise technical delivery, workflow automation, and event-driven integration architecture.',
    },
    {
      title: 'Technical Product Management',
      desc:
        lang === 'es'
          ? 'Plataformas de operaciones, herramientas internas y productos B2B donde el criterio técnico y de negocio van juntos.'
          : 'Operations platforms, internal tooling, and B2B software where product judgment and architecture meet.',
    },
  ]

  return (
    <section id="contact" className="py-16 sm:py-20 scroll-mt-16 bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-2">
            {lang === 'es' ? '04 / Contacto' : '04 / Contact'}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight">
            {lang === 'es' ? 'Conversemos' : "Let's talk"}
          </h2>
          <p className="text-sm text-ink-secondary mt-2 max-w-xl leading-relaxed">
            {lang === 'es'
              ? 'Abierto a oportunidades remotas internacionales en arquitectura de soluciones, integraciones y producto técnico.'
              : 'Open to international remote roles in solutions architecture, enterprise integrations, and technical product.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 rounded-lg border border-hairline-strong bg-surface-1 divide-y divide-hairline overflow-hidden flex flex-col">
            <div className="flex-1 flex flex-col justify-center px-5 py-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1.5">
                Email
              </p>
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-ink-primary hover:text-accent transition-colors break-all"
                >
                  <MailIcon size={14} className="text-ink-muted shrink-0" />
                  <span>{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-hairline bg-canvas font-mono text-[11px] text-ink-secondary hover:text-ink-primary hover:border-hairline-strong transition-colors cursor-pointer shrink-0"
                >
                  {copiedEmail ? <CheckIcon size={12} className="text-positive" /> : <CopyIcon size={12} />}
                  <span>{copiedEmail ? (lang === 'es' ? 'Copiado' : 'Copied') : (lang === 'es' ? 'Copiar' : 'Copy')}</span>
                </button>
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-center px-5 py-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1.5">
                {lang === 'es' ? 'Zona horaria' : 'Timezone'}
              </p>
              <p className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary">
                <ClockIcon size={14} className="text-ink-muted shrink-0" />
                <span>
                  {lang === 'es'
                    ? 'UTC-3 · Solapamiento horario completo con EE. UU. y Américas'
                    : 'UTC-3 · Full US & Americas business-hours overlap'}
                </span>
              </p>
            </div>

            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-between gap-3 px-5 py-4 hover:bg-surface-2/60 transition-colors group"
            >
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                  LinkedIn
                </p>
                <p className="inline-flex items-center gap-2 font-mono text-xs text-ink-primary group-hover:text-accent transition-colors max-w-full">
                  <LinkedInIcon size={14} className="text-ink-muted group-hover:text-accent transition-colors shrink-0" />
                  <span className="truncate">linkedin.com/in/pablojavierrodriguez</span>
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
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                  GitHub
                </p>
                <p className="inline-flex items-center gap-2 font-mono text-xs text-ink-primary group-hover:text-accent transition-colors max-w-full">
                  <GitHubIcon size={14} className="text-ink-muted group-hover:text-accent transition-colors shrink-0" />
                  <span className="truncate">github.com/pablojavierrodriguez</span>
                </p>
              </div>
              <ArrowUpRightIcon
                size={14}
                className="text-ink-muted group-hover:text-accent transition-colors shrink-0"
              />
            </a>
          </div>

          {/* Right: Where I fit best */}
          <div className="lg:col-span-7 rounded-lg border border-hairline-strong bg-surface-1 divide-y divide-hairline overflow-hidden flex flex-col">
            <div className="px-5 py-3 bg-canvas/60">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                {lang === 'es' ? 'Roles y temas de interés' : 'Roles & Focus Areas'}
              </p>
            </div>
            {focusAreas.map((item) => (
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
