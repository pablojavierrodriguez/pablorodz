'use client'

import { useState, useEffect, useRef, useCallback, useSyncExternalStore } from 'react'
import { useLanguage } from '@/lib/language-context'
import { getDictionary } from '@/lib/i18n'
import { useTheme } from '@/lib/theme-context'
import { useLiveStats } from '@/lib/use-live-stats'
import { getFallbackVersion } from '@/lib/live-stats'
import { profile } from '@/lib/content'
import pkg from '@/package.json'
import { ArrowUpRightIcon, CloseIcon } from '@/components/icons'
import { openAgentConnect } from '@/components/agent-connect-modal'
import { lockBodyScroll, handleFocusTrapKeyDown } from '@/lib/modal-utils'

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
  const dict = getDictionary(lang).specs

  return (
    <button
      type="button"
      onClick={openSiteSpecs}
      className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 font-mono text-xs text-ink-muted hover:text-ink-primary transition-colors cursor-pointer"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-positive" />
      <span>{dict.title}</span>
    </button>
  )
}

export function SiteSpecsModal() {
  const { lang } = useLanguage()
  const dict = getDictionary(lang).specs
  const { theme } = useTheme()
  const { getStats } = useLiveStats()
  const [isOpen, setIsOpen] = useState(false)
  const [time, setTime] = useState<string>('--:--:--')
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const prevFocusRef = useRef<HTMLElement | null>(null)
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false)

  const handleClose = useCallback(() => {
    setIsOpen(false)
    const prev = prevFocusRef.current
    prevFocusRef.current = null
    if (prev && typeof prev.focus === 'function') {
      requestAnimationFrame(() => prev.focus())
    }
  }, [])

  useEffect(() => {
    const onOpen = () => {
      prevFocusRef.current = document.activeElement as HTMLElement | null
      setIsOpen(true)
    }
    const onOtherModal = () => setIsOpen(false)
    window.addEventListener('pablorodz:open-specs', onOpen)
    window.addEventListener('pablorodz:open-palette', onOtherModal)
    window.addEventListener('pablorodz:open-xray', onOtherModal)
    window.addEventListener('pablorodz:open-agent-connect', onOtherModal)
    return () => {
      window.removeEventListener('pablorodz:open-specs', onOpen)
      window.removeEventListener('pablorodz:open-palette', onOtherModal)
      window.removeEventListener('pablorodz:open-xray', onOtherModal)
      window.removeEventListener('pablorodz:open-agent-connect', onOtherModal)
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const unlock = lockBodyScroll()
    requestAnimationFrame(() => closeBtnRef.current?.focus())

    const update = () => setTime(getArgentinaTime())
    update()
    const id = setInterval(update, 1000)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        handleClose()
        return
      }
      handleFocusTrapKeyDown(e, dialogRef.current)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      clearInterval(id)
      unlock()
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, handleClose])

  if (!isOpen) return null

  const siteStats = getStats('pablorodz')
  const siteVersion = (siteStats?.version ?? pkg.version).replace(/^v/, '')
  const siteReleaseUrl = siteStats?.releaseUrl ?? `${profile.links.github}/pablorodz/releases`
  const nextVersion = pkg.dependencies.next.replace(/^[\^~]/, '').split('.').slice(0, 2).join('.')
  const reactVersion = pkg.dependencies.react.replace(/^[\^~]/, '').split('.').slice(0, 2).join('.')
  const navDict = getDictionary(lang).nav

  const rows = [
    { label: dict.frameworkLabel, value: `Next.js ${nextVersion} · React ${reactVersion}` },
    { label: dict.languageLabel, value: 'TypeScript 5 (Strict)' },
    { label: dict.designSystemLabel, value: 'Tailwind CSS v4 · IBM Plex' },
    { label: dict.activeThemeLabel, value: theme === 'light' ? navDict.themeLight : navDict.themeDark },
    {
      label: dict.versionLabel,
      value: `v${siteVersion}`,
      href: siteReleaseUrl,
      accent: true,
    },
    {
      label: dict.localTimeLabel,
      value: `${mounted ? time : '--:--:--'} ART (UTC-3)`,
    },
    {
      label: dict.agentAccessLabel,
      value: dict.agentAccessValue,
      opensAgentConnect: true,
      accent: true,
    },
  ]

  const portfolioReleases = [
    { id: 'gripm', label: '@gripm/board' },
    { id: 'gripm-playbook', label: '@gripm/playbook' },
    { id: 'dom', label: 'DOM' },
    { id: 'c3admin', label: 'c3admin' },
  ].map((item) => {
    const stat = getStats(item.id)
    return {
      ...item,
      version: (stat?.version ?? getFallbackVersion(item.id)).replace(/^v/, ''),
      isLive: Boolean(stat?.isLive),
    }
  })

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label={dict.dialogLabel}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-md max-h-[88vh] overflow-y-auto rounded-t-2xl sm:rounded-lg border border-hairline-strong border-b-0 sm:border-b bg-surface-1 p-5 shadow-[var(--shadow-overlay)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3.5 border-b border-hairline">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="w-2 h-2 rounded-full bg-positive" />
            <span className="font-semibold text-ink-primary">/{profile.handle}</span>
            <span className="text-ink-muted">· {dict.title}</span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            aria-label={dict.close}
            className="inline-flex items-center justify-center w-11 h-11 sm:w-7 sm:h-7 rounded-md text-ink-muted hover:text-ink-primary hover:bg-surface-2 transition-colors cursor-pointer"
          >
            <CloseIcon size={15} />
          </button>
        </div>

        <div className="py-3 divide-y divide-hairline font-mono text-xs">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-4 py-2">
              <span className="text-ink-muted">{row.label}</span>
              {row.href ? (
                <a
                  href={row.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-0 text-positive font-medium tabular-nums hover:underline"
                >
                  <span>{row.value}</span>
                  <ArrowUpRightIcon size={11} />
                </a>
              ) : row.opensAgentConnect ? (
                <button
                  type="button"
                  onClick={() => {
                    handleClose()
                    openAgentConnect()
                  }}
                  className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-0 text-positive font-medium tabular-nums hover:underline cursor-pointer"
                >
                  <span>{row.value}</span>
                  <ArrowUpRightIcon size={11} />
                </button>
              ) : (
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
              )}
            </div>
          ))}
        </div>

        <div className="py-3 border-t border-hairline">
          <p className="font-mono text-xs sm:text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-2">
            {dict.releasesHeading}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-mono text-xs sm:text-[11px]">
            {portfolioReleases.map((rel) => (
              <div
                key={rel.id}
                className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded border border-hairline bg-canvas"
              >
                <span className="text-ink-secondary truncate">{rel.label}</span>
                <span className="inline-flex items-center gap-1 text-ink-primary tabular-nums shrink-0">
                  {rel.isLive && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-positive"
                      title={dict.liveLabel}
                      aria-hidden="true"
                    />
                  )}
                  <span>v{rel.version}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-3.5 border-t border-hairline flex items-center justify-between font-mono text-xs sm:text-[11px] text-ink-muted">
          <span>{dict.sourceLabel}</span>
          <a
            href={`${profile.links.github}/pablorodz`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-0 text-accent hover:text-accent-hover transition-colors font-medium"
          >
            <span>pablorodz</span>
            <ArrowUpRightIcon size={12} />
          </a>
        </div>
      </div>
    </div>
  )
}
