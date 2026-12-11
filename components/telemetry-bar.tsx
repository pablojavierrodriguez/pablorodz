'use client'

import { useState, useEffect, useRef, useCallback, useSyncExternalStore } from 'react'
import { useLanguage } from '@/lib/language-context'
import {
  ClockIcon,
  LayersIcon,
  ChevronUpIcon,
  ChevronDownIcon,
  CloseIcon,
  ExternalLinkIcon,
} from '@/components/icons'
import { profile } from '@/lib/content'
import { LensSwitcher } from '@/components/lens-switcher'
import { CommandPaletteTrigger } from '@/components/command-palette'

const emptySubscribe = () => () => {}

function getBuenosAiresTime(): { timeString: string; hour: number } {
  const now = new Date()
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Argentina/Buenos_Aires',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
  const parts = formatter.formatToParts(now)
  const hourPart = parts.find((p) => p.type === 'hour')
  const minutePart = parts.find((p) => p.type === 'minute')
  const secondPart = parts.find((p) => p.type === 'second')
  const hour = parseInt(hourPart?.value ?? '0', 10)
  const timeString = `${hourPart?.value ?? '00'}:${minutePart?.value ?? '00'}:${secondPart?.value ?? '00'}`
  return { timeString, hour }
}

export function TelemetryBar() {
  const { lang } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [time, setTime] = useState<string>('00:00:00')
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false)
  const drawerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const updateClock = () => {
      const { timeString } = getBuenosAiresTime()
      setTime(timeString)
    }

    updateClock()
    const clockInterval = setInterval(updateClock, 1000)
    return () => clearInterval(clockInterval)
  }, [])

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
        triggerRef.current?.focus()
      }
    },
    [isOpen]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  useEffect(() => {
    if (!isOpen) return

    const handleClickOutside = (e: MouseEvent) => {
      if (
        drawerRef.current &&
        !drawerRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  return (
    <>
      <aside
        aria-label={
          lang === 'es' ? 'Barra de estado y controles del sistema' : 'System status and controls bar'
        }
        className="fixed bottom-0 inset-x-0 z-40 h-11 sm:h-10 bg-surface-1 border-t border-hairline text-[11px] font-mono text-ink-muted select-none"
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-8 h-full flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-1.5 py-0.5 text-ink-secondary">
              <span className="inline-block w-1.5 h-1.5 rounded-none bg-lens-product shrink-0" />
              <span className="font-medium text-ink-primary tracking-wide text-[10px] sm:text-[11px] whitespace-nowrap">
                <span className="hidden lg:inline">
                  {lang === 'es' ? 'DISPONIBLE PARA PROYECTOS' : 'AVAILABLE FOR PROJECTS'}
                </span>
                <span className="lg:hidden">
                  {lang === 'es' ? 'DISPONIBLE' : 'AVAILABLE'}
                </span>
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center shrink-0">
            <LensSwitcher />
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <CommandPaletteTrigger />

            <span className="text-hairline-strong hidden lg:inline">|</span>

            <div
              className="hidden lg:inline-flex items-center gap-1.5 text-ink-secondary text-[10px] sm:text-[11px] tabular-nums"
              title={
                lang === 'es'
                  ? 'Hora local en Buenos Aires, Argentina (ART, UTC-3)'
                  : 'Local time in Buenos Aires, Argentina (ART, UTC-3)'
              }
            >
              <ClockIcon size={12} className="text-ink-muted shrink-0" />
              <span className="font-medium text-ink-primary" suppressHydrationWarning>
                {mounted ? time : '17:00:00'}
              </span>
              <span className="text-ink-muted text-[10px]">ART</span>
            </div>

            <span className="text-hairline-strong hidden lg:inline">|</span>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="specs-popover"
              className={`inline-flex items-center justify-center gap-1.5 min-h-[36px] sm:min-h-0 px-2 sm:px-2.5 py-1 rounded-[2px] text-[10px] sm:text-[11px] font-mono transition-colors cursor-pointer whitespace-nowrap border ${
                isOpen
                  ? 'bg-accent-subtle text-ink-primary border-accent-border'
                  : 'bg-canvas text-ink-secondary hover:text-ink-primary hover:bg-surface-2 border-hairline'
              }`}
            >
              <LayersIcon size={12} className="text-accent shrink-0" />
              <span className="lg:hidden">{lang === 'es' ? 'Ficha' : 'Specs'}</span>
              <span className="hidden lg:inline">
                {lang === 'es' ? 'Ficha Técnica' : 'Site Specs'}
              </span>
              {isOpen ? (
                <ChevronDownIcon size={12} className="text-ink-muted" />
              ) : (
                <ChevronUpIcon size={12} className="text-ink-muted" />
              )}
            </button>
          </div>
        </div>
      </aside>

      {isOpen && (
        <div
          id="specs-popover"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label={
            lang === 'es'
              ? 'Ficha Técnica y Arquitectura del Sitio'
              : 'Site Architecture and Technical Specs'
          }
          className="fixed bottom-12 right-2 sm:right-6 z-50 w-[calc(100vw-1rem)] sm:w-[390px] rounded-none bg-surface-1 border border-hairline-strong shadow-[var(--shadow-overlay)] p-4 sm:p-5"
        >
          <div className="flex items-center justify-between pb-3 border-b border-hairline">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-none bg-accent" />
              <span className="text-xs font-mono font-semibold text-ink-primary">
                /{profile.handle}
              </span>
              <span className="text-[10px] font-mono text-ink-muted">
                · {lang === 'es' ? 'Ficha Técnica' : 'Site Specs'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 p-1.5 rounded-[2px] text-ink-muted hover:text-ink-primary hover:bg-surface-2 transition-colors cursor-pointer"
              aria-label={lang === 'es' ? 'Cerrar ficha técnica' : 'Close technical specs'}
            >
              <CloseIcon size={14} />
            </button>
          </div>

          <div className="py-3 space-y-2 text-xs font-mono">
            <div className="flex items-center justify-between py-1.5 border-b border-hairline">
              <span className="text-ink-muted">Framework</span>
              <span className="text-ink-primary font-medium">Next.js 16.4 · React 19.3</span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-hairline">
              <span className="text-ink-muted">{lang === 'es' ? 'Tipado' : 'Typing'}</span>
              <span className="text-ink-primary font-medium">TypeScript 5 (Strict)</span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-hairline">
              <span className="text-ink-muted">Design System</span>
              <span className="text-ink-primary font-medium">Tailwind v4 · Fraunces / IBM Plex</span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-hairline">
              <span className="text-ink-muted">{lang === 'es' ? 'Iconografía' : 'Icons'}</span>
              <span className="text-ink-primary font-medium">Custom SVG Icons</span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-hairline">
              <span className="text-ink-muted">{lang === 'es' ? 'Privacidad' : 'Privacy'}</span>
              <span className="text-lens-product font-medium">100% Local-first · 0 Trackers</span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-hairline">
              <span className="text-ink-muted">{lang === 'es' ? 'SLA Contacto' : 'Contact SLA'}</span>
              <span className="text-ink-primary font-medium">
                {lang === 'es' ? '< 24hs · Canal Directo' : '< 24h · Direct Channel'}
              </span>
            </div>

            <div className="flex items-center justify-between py-1.5">
              <span className="text-ink-muted">Base</span>
              <span className="text-ink-primary font-medium">Buenos Aires (ART · UTC-3)</span>
            </div>
          </div>

          <div className="pt-3 border-t border-hairline flex items-center justify-between text-[11px] font-mono">
            <span className="text-ink-muted">
              {lang === 'es' ? 'Código auditado en Git' : 'Audited code in Git'}
            </span>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-accent-hover transition-colors inline-flex items-center gap-1 cursor-pointer font-medium"
            >
              <span>GitHub</span>
              <ExternalLinkIcon size={12} />
            </a>
          </div>
        </div>
      )}
    </>
  )
}
