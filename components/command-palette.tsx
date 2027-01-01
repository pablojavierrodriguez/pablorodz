'use client'

import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { useLanguage } from '@/lib/language-context'
import { getDictionary } from '@/lib/i18n'
import { useTheme } from '@/lib/theme-context'
import { profile } from '@/lib/content'
import pkg from '@/package.json'
import { openSiteSpecs } from '@/components/site-specs-modal'
import { openAgentConnect } from '@/components/agent-connect-modal'
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  SearchIcon,
} from '@/components/icons'
import { lockBodyScroll, handleFocusTrapKeyDown } from '@/lib/modal-utils'

interface PaletteAction {
  id: string
  title: string
  subtitle?: string
  group: 'navigation' | 'actions' | 'links'
  keywords: string[]
  badge?: string
  external?: boolean
}

export function openCommandPalette() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('pablorodz:open-palette'))
  }
}

export function CommandPaletteTrigger() {
  const { lang } = useLanguage()
  const dict = getDictionary(lang).palette

  return (
    <button
      type="button"
      onClick={openCommandPalette}
      aria-label={dict.triggerAria}
      title={dict.triggerTitle}
      className="inline-flex items-center justify-center gap-2 h-11 min-w-11 sm:h-8 sm:min-w-0 px-2.5 rounded-md border border-hairline bg-surface-1 text-ink-secondary hover:text-ink-primary hover:border-hairline-strong transition-colors cursor-pointer font-mono text-xs sm:text-[11px]"
    >
      <SearchIcon size={13} className="text-ink-muted shrink-0" />
      <span className="hidden lg:inline text-ink-muted">{dict.search}</span>
      <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-canvas border border-hairline text-[10px] text-ink-muted">
        ⌘K
      </kbd>
    </button>
  )
}

export function CommandPalette() {
  const { lang, setLang } = useLanguage()
  const dict = getDictionary(lang).palette
  const { theme, toggleTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const dialogRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  const closePalette = useCallback(() => {
    setIsOpen(false)
    setQuery('')
    setSelectedIndex(0)
  }, [])

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopiedEmail(true)
    } catch {
      closePalette()
    }
  }, [closePalette])

  useEffect(() => {
    if (!copiedEmail) return
    const timer = setTimeout(() => {
      setCopiedEmail(false)
      setIsOpen(false)
      setQuery('')
      setSelectedIndex(0)
    }, 900)
    return () => clearTimeout(timer)
  }, [copiedEmail])

  const scrollTo = useCallback(
    (selector: string) => {
      closePalette()
      const el = document.querySelector(selector) as HTMLElement | null
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 72
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
      }
    },
    [closePalette]
  )

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const isInput =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        Boolean(target?.isContentEditable)

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsOpen((prev) => !prev)
        return
      }

      if (e.key === '/' && !isInput && !isOpen) {
        e.preventDefault()
        setIsOpen(true)
        return
      }

      if (e.key === 'Escape' && isOpen) {
        e.preventDefault()
        closePalette()
      }
    }

    const onCustomOpen = () => {
      previousFocusRef.current = document.activeElement as HTMLElement | null
      setIsOpen(true)
    }
    const onOtherModalOpen = () => setIsOpen(false)

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('pablorodz:open-palette', onCustomOpen)
    window.addEventListener('pablorodz:open-specs', onOtherModalOpen)
    window.addEventListener('pablorodz:open-xray', onOtherModalOpen)
    window.addEventListener('pablorodz:open-agent-connect', onOtherModalOpen)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pablorodz:open-palette', onCustomOpen)
      window.removeEventListener('pablorodz:open-specs', onOtherModalOpen)
      window.removeEventListener('pablorodz:open-xray', onOtherModalOpen)
      window.removeEventListener('pablorodz:open-agent-connect', onOtherModalOpen)
    }
  }, [isOpen, closePalette])

  useEffect(() => {
    if (isOpen) {
      if (!previousFocusRef.current) {
        previousFocusRef.current = document.activeElement as HTMLElement | null
      }
      const unlock = lockBodyScroll()
      requestAnimationFrame(() => inputRef.current?.focus())

      const onTrapKeyDown = (e: KeyboardEvent) => {
        handleFocusTrapKeyDown(e, dialogRef.current)
      }
      window.addEventListener('keydown', onTrapKeyDown)

      return () => {
        unlock()
        window.removeEventListener('keydown', onTrapKeyDown)
        const prev = previousFocusRef.current
        previousFocusRef.current = null
        if (prev && typeof prev.focus === 'function') {
          requestAnimationFrame(() => prev.focus())
        }
      }
    }
  }, [isOpen])

  const actions = useMemo<PaletteAction[]>(() => {
    const a = dict.actions
    return [
      {
        id: 'nav-work',
        title: a.navWork,
        subtitle: a.navWorkSub,
        group: 'navigation',
        keywords: ['work', 'cases', 'adr', 'eam', 'erp', 'trabajo', 'casos'],
      },
      {
        id: 'nav-gripm',
        title: a.navGripm,
        subtitle: a.navGripmSub,
        group: 'navigation',
        keywords: ['gripm', 'mcp', 'open source', 'npm', 'board'],
      },
      {
        id: 'nav-experience',
        title: a.navExperience,
        subtitle: a.navExperienceSub,
        group: 'navigation',
        keywords: ['experience', 'trajectory', 'cv', 'resume', 'timeline', 'experiencia', 'recorrido'],
      },
      {
        id: 'nav-contact',
        title: a.navContact,
        subtitle: profile.email,
        group: 'navigation',
        keywords: ['contact', 'email', 'hire', 'contacto'],
      },
      {
        id: 'act-theme',
        title: theme === 'dark' ? a.toLight : a.toDark,
        group: 'actions',
        badge: theme === 'dark' ? 'DARK → LIGHT' : 'LIGHT → DARK',
        keywords: ['theme', 'dark', 'light', 'mode', 'tema', 'claro', 'oscuro'],
      },
      {
        id: 'act-lang',
        title: a.switchLang,
        group: 'actions',
        badge: a.switchLangBadge,
        keywords: ['language', 'english', 'spanish', 'idioma', 'es', 'en'],
      },
      {
        id: 'act-cv-en',
        title: a.cvEn,
        subtitle: 'Harvard 1-page format',
        group: 'actions',
        badge: 'PDF · EN',
        keywords: ['cv', 'resume', 'pdf', 'download', 'english', 'descargar'],
      },
      {
        id: 'act-cv-es',
        title: a.cvEs,
        subtitle: 'Formato Harvard 1 página',
        group: 'actions',
        badge: 'PDF · ES',
        keywords: ['cv', 'resume', 'pdf', 'download', 'spanish', 'espanol', 'descargar'],
      },
      {
        id: 'act-agent-connect',
        title: a.connectAgent,
        subtitle: a.connectAgentSub,
        group: 'actions',
        badge: 'MCP',
        keywords: ['mcp', 'agent', 'ai', 'claude', 'antigravity', 'cursor', 'copilot', 'llms', 'api', 'recruiter', 'agente'],
      },
      {
        id: 'act-specs',
        title: a.openSpecs,
        subtitle: `Next.js ${pkg.dependencies.next.replace(/^[\^~]/, '').split('.').slice(0, 2).join('.')} · TypeScript · IBM Plex`,
        group: 'actions',
        keywords: ['specs', 'stack', 'tech', 'ficha', 'meta'],
      },
      {
        id: 'act-copy-email',
        title: copiedEmail ? a.copiedEmail : a.copyEmail,
        subtitle: profile.email,
        group: 'actions',
        keywords: ['copy', 'email', 'mail', 'copiar'],
      },
      {
        id: 'link-github',
        title: 'GitHub',
        subtitle: 'github.com/pablojavierrodriguez',
        group: 'links',
        external: true,
        keywords: ['github', 'profile', 'repos', 'code'],
      },
      {
        id: 'link-linkedin',
        title: 'LinkedIn',
        subtitle: 'linkedin.com/in/pablojavierrodriguez',
        group: 'links',
        external: true,
        keywords: ['linkedin', 'profile', 'social'],
      },
    ]
  }, [dict, theme, copiedEmail])

  const executeAction = useCallback(
    (id: string) => {
      switch (id) {
        case 'nav-work':
          scrollTo('#work')
          break
        case 'nav-gripm':
          scrollTo('#gripm')
          break
        case 'nav-experience':
          scrollTo('#experience')
          break
        case 'nav-contact':
          scrollTo('#contact')
          break
        case 'act-theme':
          toggleTheme()
          closePalette()
          break
        case 'act-lang':
          setLang(lang === 'es' ? 'en' : 'es')
          closePalette()
          break
        case 'act-cv-en': {
          const a = document.createElement('a')
          a.href = profile.cv.en
          a.download = 'Pablo-Javier-Rodriguez-CV-EN.pdf'
          a.click()
          closePalette()
          break
        }
        case 'act-cv-es': {
          const a = document.createElement('a')
          a.href = profile.cv.es
          a.download = 'Pablo-Javier-Rodriguez-CV-ES.pdf'
          a.click()
          closePalette()
          break
        }
        case 'act-agent-connect':
          closePalette()
          openAgentConnect()
          break
        case 'act-specs':
          closePalette()
          openSiteSpecs()
          break
        case 'act-copy-email':
          void handleCopyEmail()
          break
        case 'link-github':
          window.open(profile.links.github, '_blank', 'noopener,noreferrer')
          closePalette()
          break
        case 'link-linkedin':
          window.open(profile.links.linkedin, '_blank', 'noopener,noreferrer')
          closePalette()
          break
      }
    },
    [lang, scrollTo, toggleTheme, setLang, closePalette, handleCopyEmail]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        (a.subtitle && a.subtitle.toLowerCase().includes(q)) ||
        a.keywords.some((k) => k.includes(q))
    )
  }, [actions, query])

  const activeIndex = Math.min(selectedIndex, Math.max(0, filtered.length - 1))
  const activeOptionId = filtered[activeIndex] ? `cmd-opt-${filtered[activeIndex].id}` : undefined

  useEffect(() => {
    if (isOpen && activeOptionId) {
      document.getElementById(activeOptionId)?.scrollIntoView({ block: 'nearest' })
    }
  }, [activeOptionId, isOpen])

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      )
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault()
      executeAction(filtered[activeIndex].id)
    }
  }

  if (!isOpen) return null

  const groups: PaletteAction['group'][] = ['navigation', 'actions', 'links']

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-black/60 backdrop-blur-sm"
      onClick={closePalette}
      role="dialog"
      aria-modal="true"
      aria-label={dict.dialogLabel}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-xl rounded-lg border border-hairline-strong bg-surface-1 shadow-[var(--shadow-overlay)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-hairline bg-canvas/60">
          <SearchIcon size={15} className="text-ink-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={true}
            aria-controls="cmd-palette-list"
            aria-activedescendant={activeOptionId}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSelectedIndex(0)
            }}
            onKeyDown={handleInputKeyDown}
            placeholder={dict.placeholder}
            className="w-full bg-transparent text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={closePalette}
            aria-label={dict.close}
            className="inline-flex items-center justify-center w-11 h-11 sm:w-7 sm:h-7 rounded text-ink-muted hover:text-ink-primary transition-colors cursor-pointer shrink-0"
          >
            <CloseIcon size={14} />
          </button>
        </div>

        <div id="cmd-palette-list" role="listbox" className="max-h-[343px] sm:max-h-[441px] overflow-y-auto p-2 scroll-py-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center font-mono text-xs text-ink-muted">
              {dict.noResults}
            </p>
          ) : (
            groups.map((group) => {
              const items = filtered.filter((item) => item.group === group)
              if (items.length === 0) return null
              return (
                <div key={group} className="mb-2 last:mb-0">
                  <p className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    {dict.groups[group]}
                  </p>
                  {items.map((item) => {
                    const idx = filtered.indexOf(item)
                    const isSelected = idx === activeIndex
                    return (
                      <button
                        key={item.id}
                        id={`cmd-opt-${item.id}`}
                        role="option"
                        tabIndex={-1}
                        aria-selected={isSelected}
                        type="button"
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={() => executeAction(item.id)}
                        className={`w-full px-2.5 py-2 rounded-md text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-accent-subtle text-ink-primary'
                            : 'text-ink-secondary hover:bg-surface-2'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-ink-primary leading-snug">
                            {item.title}
                          </p>
                          {item.subtitle && (
                            <p className="font-mono text-[11px] text-ink-muted leading-snug mt-0.5">
                              {item.subtitle}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {item.badge && (
                            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded border border-hairline bg-canvas text-ink-muted">
                              {item.badge}
                            </span>
                          )}
                          {item.id === 'act-copy-email' ? (
                            copiedEmail ? (
                              <CheckIcon size={13} className="text-positive" />
                            ) : (
                              <CopyIcon size={13} className="text-ink-muted" />
                            )
                          ) : item.external ? (
                            <ArrowUpRightIcon size={13} className="text-ink-muted" />
                          ) : (
                            <ArrowRightIcon size={13} className="text-ink-muted" />
                          )}
                        </div>
                      </button>
                    )
                  })}
                </div>
              )
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-hairline bg-canvas/60 flex items-center justify-between font-mono text-[10px] text-ink-muted">
          <span>↑↓ {dict.footerNav}</span>
          <span>ESC {dict.footerClose}</span>
        </div>
      </div>
    </div>
  )
}
