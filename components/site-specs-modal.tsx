'use client'

import { useState, useEffect, useRef, useSyncExternalStore } from 'react'
import { useLanguage } from '@/lib/language-context'
import { useTheme } from '@/lib/theme-context'
import { profile } from '@/lib/content'
import pkg from '@/package.json'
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
  return (
    <button
      type="button"
      onClick={openSiteSpecs}
      className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-ink-primary transition-colors cursor-pointer"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-positive" />
      <span>Site Specs</span>
    </button>
  )
}

export function SiteSpecsModal() {
  const { lang } = useLanguage()
  const { theme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const [time, setTime] = useState<string>('--:--:--')
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const prevFocusRef = useRef<HTMLElement | null>(null)
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false)

  const handleClose = () => {
    setIsOpen(false)
    const prev = prevFocusRef.current
    prevFocusRef.current = null
    if (prev && typeof prev.focus === 'function') {
      requestAnimationFrame(() => prev.focus())
    }
  }

  useEffect(() => {
    const onOpen = () => {
      prevFocusRef.current = document.activeElement as HTMLElement | null
      setIsOpen(true)
    }
    const onPaletteOpen = () => setIsOpen(false)
    window.addEventListener('pablorodz:open-specs', onOpen)
    window.addEventListener('pablorodz:open-palette', onPaletteOpen)
    return () => {
      window.removeEventListener('pablorodz:open-specs', onOpen)
      window.removeEventListener('pablorodz:open-palette', onPaletteOpen)
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => closeBtnRef.current?.focus())

    const update = () => setTime(getArgentinaTime())
    update()
    const id = setInterval(update, 1000)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        handleClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      clearInterval(id)
      document.body.style.overflow = prevOverflow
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
      label: lang === 'es' ? 'Versión' : 'Version',
      value: `v${pkg.version}`,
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
      onClick={handleClose}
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
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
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
