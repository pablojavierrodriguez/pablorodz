'use client'

import { useState, useEffect, useSyncExternalStore } from 'react'
import { useLanguage } from '@/lib/language-context'
import { useTheme } from '@/lib/theme-context'
import { useLiveStats } from '@/lib/use-live-stats'
import { profile } from '@/lib/content'
import { ArrowUpRightIcon, CloseIcon } from '@/components/icons'

const emptySubscribe = () => () => {}

export function openSiteSpecs() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('pablorodz:open-specs'))
  }
}

function getArgentinaTime(): string {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Argentina/Buenos_Aires',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
  return formatter.format(new Date())
}

export function SiteSpecsTrigger() {
  const { lang } = useLanguage()

  return (
    <button
      type="button"
      onClick={openSiteSpecs}
      className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-ink-primary transition-colors cursor-pointer"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-positive" />
      <span>{lang === 'es' ? 'Site Specs' : 'Site Specs'}</span>
    </button>
  )
}

export function SiteSpecsModal() {
  const { lang } = useLanguage()
  const { theme } = useTheme()
  const { getStats, isLive } = useLiveStats()
  const [isOpen, setIsOpen] = useState(false)
  const [time, setTime] = useState<string>('--:--:--')
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false)

  const gripmVersion = (getStats('gripm')?.version ?? '1.12.0').replace(/^v/, '')

  useEffect(() => {
    const onOpen = () => setIsOpen(true)
    window.addEventListener('pablorodz:open-specs', onOpen)
    return () => window.removeEventListener('pablorodz:open-specs', onOpen)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const update = () => setTime(getArgentinaTime())
    update()
    const id = setInterval(update, 1000)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      clearInterval(id)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  if (!isOpen) return null

  const rows = [
    { label: 'Framework', value: 'Next.js 16.5 · React 19.3' },
    { label: lang === 'es' ? 'Tipado' : 'Language', value: 'TypeScript 5 (Strict)' },
    { label: 'Design System', value: 'Tailwind CSS v4 · IBM Plex' },
    { label: lang === 'es' ? 'Tema activo' : 'Active Theme', value: theme === 'light' ? 'Light' : 'Dark' },
    {
      label: 'gripm (npm)',
      value: `v${gripmVersion}${isLive ? ' · live' : ''}`,
      accent: true,
    },
    {
      label: lang === 'es' ? 'Hora local' : 'Local Time',
      value: `${mounted ? time : '--:--:--'} ART (UTC-3)`,
    },
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={() => setIsOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'es' ? 'Ficha técnica del sitio' : 'Site technical specifications'}
    >
      <div
        className="w-full max-w-md rounded-lg border border-hairline-strong bg-surface-1 p-5 shadow-[var(--shadow-overlay)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3.5 border-b border-hairline">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="w-2 h-2 rounded-full bg-positive" />
            <span className="font-semibold text-ink-primary">/{profile.handle}</span>
            <span className="text-ink-muted">· Site Specs</span>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label={lang === 'es' ? 'Cerrar' : 'Close'}
            className="p-1 rounded-md text-ink-muted hover:text-ink-primary hover:bg-surface-2 transition-colors cursor-pointer"
          >
            <CloseIcon size={15} />
          </button>
        </div>

        <div className="py-3 divide-y divide-hairline font-mono text-xs">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-4 py-2">
              <span className="text-ink-muted">{row.label}</span>
              <span
                className={
                  row.accent
                    ? 'text-positive font-medium tabular-nums'
                    : 'text-ink-primary font-medium tabular-nums'
                }
                suppressHydrationWarning
              >
                {row.value}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-3.5 border-t border-hairline flex items-center justify-between font-mono text-[11px] text-ink-muted">
          <span>{lang === 'es' ? 'Fuente en GitHub' : 'Source on GitHub'}</span>
          <a
            href={`${profile.links.github}/pablorodz`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-accent hover:text-accent-hover transition-colors font-medium"
          >
            <span>pablorodz</span>
            <ArrowUpRightIcon size={12} />
          </a>
        </div>
      </div>
    </div>
  )
}
