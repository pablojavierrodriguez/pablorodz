'use client'

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import {
  SearchIcon,
  LayersIcon,
  BriefcaseIcon,
  CompassIcon,
  MailIcon,
  TerminalIcon,
  CopyIcon,
  CheckIcon,
  ExternalLinkIcon,
  GlobeIcon,
  SlidersIcon,
  CloseIcon,
  ReturnIcon,
  CommandIcon,
  CpuIcon,
  BoltIcon,
} from '@/components/icons'
import { useLanguage } from '@/lib/language-context'
import { useLens } from '@/lib/lens-context'

export interface CommandPaletteAction {
  id: string
  title: string
  subtitle?: string
  group: 'navigation' | 'preferences' | 'quickLinks' | 'terminal'
  icon: React.ReactNode
  keywords?: string[]
  badge?: string
  perform: () => void | Promise<void>
}

export function openCommandPalette() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('pablorodz:open-palette'))
  }
}

export function CommandPaletteTrigger({ className = '' }: { className?: string }) {
  const { lang } = useLanguage()

  return (
    <button
      type="button"
      onClick={openCommandPalette}
      className={`inline-flex items-center justify-center gap-1.5 min-h-[36px] sm:min-h-0 px-2 py-1 rounded-[2px] text-[10px] sm:text-[11px] font-mono border border-hairline bg-canvas text-ink-secondary hover:text-ink-primary hover:border-hairline-strong hover:bg-surface-2 transition-colors cursor-pointer ${className}`}
      aria-label={lang === 'es' ? 'Abrir paleta de comandos (Ctrl+K)' : 'Open command palette (Cmd+K)'}
      title={lang === 'es' ? 'Buscar / Paleta de comandos (Ctrl+K)' : 'Search / Command palette (Cmd+K)'}
    >
      <SearchIcon size={12} className="text-ink-muted shrink-0" />
      <span className="hidden xl:inline text-ink-secondary">
        {lang === 'es' ? 'Buscar' : 'Search'}
      </span>
      <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1 py-0.5 rounded-[2px] bg-surface-1 text-[9px] text-ink-muted border border-hairline font-mono">
        <CommandIcon size={10} />
        <span>K</span>
      </kbd>
    </button>
  )
}

export function CommandPalette() {
  const { lang, setLang } = useLanguage()
  const { lens, toggleLens } = useLens()
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [copied, setCopied] = useState(false)
  const [feedback, setFeedback] = useState<{
    type: 'info' | 'success' | 'terminal' | 'error'
    message: string
  } | null>(null)

  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const closePalette = useCallback(() => {
    setIsOpen(false)
    setQuery('')
    setSelectedIndex(0)
    setFeedback(null)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isInput =
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target instanceof HTMLElement && e.target.isContentEditable)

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
        return
      }
    }

    const handleCustomOpen = () => {
      setIsOpen(true)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('pablorodz:open-palette', handleCustomOpen)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('pablorodz:open-palette', handleCustomOpen)
    }
  }, [isOpen, closePalette])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      setTimeout(() => inputRef.current?.focus(), 50)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const navigateTo = useCallback(
    (selector: string) => {
      closePalette()
      setTimeout(() => {
        const el = document.querySelector(selector)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    },
    [closePalette]
  )

  const handleCopyEmail = useCallback(async () => {
    const email = 'pabjrodriguez@gmail.com'
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setFeedback({
        type: 'success',
        message:
          lang === 'es'
            ? `Email copiado: ${email}`
            : `Email copied: ${email}`,
      })
      setTimeout(() => {
        setCopied(false)
        closePalette()
      }, 1200)
    } catch {
      setFeedback({
        type: 'error',
        message:
          lang === 'es'
            ? `No se pudo copiar al portapapeles. Email directo: ${email}`
            : `Clipboard unavailable. Direct email: ${email}`,
      })
    }
  }, [lang, closePalette])

  const actions: CommandPaletteAction[] = useMemo(() => {
    return [
      {
        id: 'nav-systems',
        title: lang === 'es' ? 'Ir a Sistemas & Desarrollos' : 'Go to Systems & Projects',
        subtitle:
          lang === 'es'
            ? 'gripm, telecom OSS, arquitecturas y demos'
            : 'gripm, telecom OSS, architectures and demos',
        group: 'navigation',
        icon: <LayersIcon size={15} className="text-lens-product" />,
        keywords: ['systems', 'sistemas', 'gripm', 'proyectos', 'projects', 'demos', '#systems'],
        badge: '#systems',
        perform: () => navigateTo('#systems'),
      },
      {
        id: 'nav-chronicle',
        title: lang === 'es' ? 'Ir a Experiencia & Trayectoria' : 'Go to Chronicle & Experience',
        subtitle:
          lang === 'es'
            ? 'Telecom Argentina, roles, liderazgo y métricas'
            : 'Telecom Argentina, leadership and metrics',
        group: 'navigation',
        icon: <BriefcaseIcon size={15} className="text-lens-arch" />,
        keywords: ['experience', 'experiencia', 'trayectoria', 'chronicle', 'telecom', '#experience'],
        badge: '#experience',
        perform: () => navigateTo('#experience'),
      },
      {
        id: 'nav-principles',
        title: lang === 'es' ? 'Ir a Principios de Ingeniería' : 'Go to Engineering Principles',
        subtitle:
          lang === 'es'
            ? 'Criterios de diseño, arquitectura y producto'
            : 'Architecture, system design and product criteria',
        group: 'navigation',
        icon: <CompassIcon size={15} className="text-accent" />,
        keywords: ['principles', 'principios', 'engineering', 'arquitectura', '#principles'],
        badge: '#principles',
        perform: () => navigateTo('#principles'),
      },
      {
        id: 'nav-contact',
        title: lang === 'es' ? 'Ir a Contacto & Consultoría' : 'Go to Contact & Advisory',
        subtitle:
          lang === 'es'
            ? 'Email directo, agenda y colaboración'
            : 'Direct email, advisory and partnership',
        group: 'navigation',
        icon: <MailIcon size={15} className="text-ink-primary" />,
        keywords: ['contact', 'contacto', 'email', 'hablemos', '#contact', 'hire'],
        badge: '#contact',
        perform: () => navigateTo('#contact'),
      },
      {
        id: 'pref-toggle-lens',
        title:
          lens === 'product'
            ? lang === 'es'
              ? 'Cambiar a Lente de Arquitectura'
              : 'Switch to Architecture Lens'
            : lang === 'es'
              ? 'Cambiar a Lente de Producto'
              : 'Switch to Product Lens',
        subtitle:
          lens === 'product'
            ? lang === 'es'
              ? 'Ver protocolos, latencias, esquemas y topologías'
              : 'View protocols, latencies, schemas and topologies'
            : lang === 'es'
              ? 'Ver métricas de negocio, valor y problemas resueltos'
              : 'View business metrics, value and problems solved',
        group: 'preferences',
        icon: <SlidersIcon size={15} className="text-lens-arch" />,
        keywords: ['lens', 'lente', 'product', 'arch', 'arquitectura', 'producto', 'toggle'],
        badge: lens === 'product' ? 'PM -> ARCH' : 'ARCH -> PM',
        perform: () => {
          toggleLens()
          setFeedback({
            type: 'info',
            message:
              lens === 'product'
                ? lang === 'es'
                  ? 'Lente cambiada a Arquitectura'
                  : 'Lens switched to Architecture'
                : lang === 'es'
                  ? 'Lente cambiada a Producto'
                  : 'Lens switched to Product',
          })
          setTimeout(closePalette, 800)
        },
      },
      {
        id: 'pref-toggle-lang',
        title:
          lang === 'es' ? 'Switch language to English' : 'Cambiar idioma a Español',
        subtitle:
          lang === 'es'
            ? 'Switch entire portfolio content to English'
            : 'Cambiar todo el contenido del portfolio a Español',
        group: 'preferences',
        icon: <GlobeIcon size={15} className="text-ink-secondary" />,
        keywords: ['language', 'idioma', 'english', 'español', 'translate', 'en', 'es'],
        badge: lang === 'es' ? 'ES -> EN' : 'EN -> ES',
        perform: () => {
          const nextLang = lang === 'es' ? 'en' : 'es'
          setLang(nextLang)
          setFeedback({
            type: 'info',
            message:
              nextLang === 'en'
                ? 'Language set to English'
                : 'Idioma configurado en Español',
          })
          setTimeout(closePalette, 800)
        },
      },
      {
        id: 'quick-copy-email',
        title: lang === 'es' ? 'Copiar Email Directo' : 'Copy Direct Email',
        subtitle: 'pabjrodriguez@gmail.com',
        group: 'quickLinks',
        icon: copied ? (
          <CheckIcon size={15} className="text-lens-product" />
        ) : (
          <CopyIcon size={15} className="text-ink-secondary" />
        ),
        keywords: ['email', 'correo', 'copy', 'copiar', 'pabjrodriguez@gmail.com'],
        badge: 'Clipboard',
        perform: handleCopyEmail,
      },
      {
        id: 'quick-github',
        title: 'GitHub · @pablojavierrodriguez',
        subtitle:
          lang === 'es'
            ? 'Repositorios abiertos, código de gripm y agentes'
            : 'Open-source repositories, gripm codebase and agents',
        group: 'quickLinks',
        icon: <ExternalLinkIcon size={15} className="text-ink-secondary" />,
        keywords: ['github', 'gh', 'code', 'repo', 'open source'],
        badge: 'github.com',
        perform: () => {
          window.open('https://github.com/pablojavierrodriguez', '_blank', 'noopener,noreferrer')
          closePalette()
        },
      },
      {
        id: 'quick-linkedin',
        title: 'LinkedIn · Pablo Javier Rodríguez',
        subtitle:
          lang === 'es'
            ? 'Perfil profesional, validaciones y red'
            : 'Professional profile, endorsements and network',
        group: 'quickLinks',
        icon: <ExternalLinkIcon size={15} className="text-ink-secondary" />,
        keywords: ['linkedin', 'in', 'red', 'cv', 'profile'],
        badge: 'linkedin.com',
        perform: () => {
          window.open('https://linkedin.com/in/pablojavierrodriguez', '_blank', 'noopener,noreferrer')
          closePalette()
        },
      },
      {
        id: 'term-ping',
        title: 'ping',
        subtitle: 'Measure edge runtime latency',
        group: 'terminal',
        icon: <BoltIcon size={15} className="text-lens-product" />,
        keywords: ['ping', 'latency', 'edge', 'pong', 'network'],
        badge: 'Terminal',
        perform: () => {
          setFeedback({
            type: 'terminal',
            message: 'Pong! 200 OK · 0ms (Local-first edge runtime)',
          })
        },
      },
      {
        id: 'term-sudo-hire',
        title: 'sudo hire',
        subtitle: 'Elevated priority contact dispatch',
        group: 'terminal',
        icon: <TerminalIcon size={15} className="text-accent" />,
        keywords: ['sudo', 'hire', 'contract', 'recruiting', 'priority'],
        badge: 'Terminal',
        perform: () => {
          setFeedback({
            type: 'terminal',
            message: 'Priority channel activated. Redirecting to contact desk...',
          })
          setTimeout(() => {
            navigateTo('#contact')
          }, 700)
        },
      },
      {
        id: 'term-sysinfo',
        title: 'sysinfo',
        subtitle: 'Runtime environment & architectural stack',
        group: 'terminal',
        icon: <CpuIcon size={15} className="text-lens-arch" />,
        keywords: ['sysinfo', 'stack', 'specs', 'info', 'nextjs', 'turbopack'],
        badge: 'Terminal',
        perform: () => {
          setFeedback({
            type: 'terminal',
            message: 'Next.js 16 Turbo Edge · TypeScript · Tailwind 4 · Fraunces / IBM Plex · Custom SVG Icons',
          })
        },
      },
      {
        id: 'term-clear',
        title: 'clear',
        subtitle: 'Clear command line and search buffer',
        group: 'terminal',
        icon: <TerminalIcon size={15} className="text-ink-muted" />,
        keywords: ['clear', 'cls', 'reset'],
        badge: 'Terminal',
        perform: () => {
          setQuery('')
          setFeedback(null)
          setSelectedIndex(0)
        },
      },
    ]
  }, [lang, lens, copied, toggleLens, setLang, navigateTo, handleCopyEmail, closePalette])

  const filteredActions = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions

    return actions.filter((action) => {
      const matchTitle = action.title.toLowerCase().includes(q)
      const matchSubtitle = action.subtitle?.toLowerCase().includes(q)
      const matchId = action.id.toLowerCase().includes(q)
      const matchBadge = action.badge?.toLowerCase().includes(q)
      const matchKeywords = action.keywords?.some((k) => k.toLowerCase().includes(q))
      return matchTitle || matchSubtitle || matchId || matchBadge || matchKeywords
    })
  }, [actions, query])

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (filteredActions.length > 0) {
        setSelectedIndex((prev) => (prev + 1) % filteredActions.length)
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (filteredActions.length > 0) {
        setSelectedIndex((prev) => (prev - 1 + filteredActions.length) % filteredActions.length)
      }
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const cleanQ = query.trim().toLowerCase()
      if (cleanQ === 'ping') {
        actions.find((a) => a.id === 'term-ping')?.perform()
        return
      }
      if (cleanQ === 'sudo hire') {
        actions.find((a) => a.id === 'term-sudo-hire')?.perform()
        return
      }
      if (cleanQ === 'sysinfo') {
        actions.find((a) => a.id === 'term-sysinfo')?.perform()
        return
      }
      if (cleanQ === 'clear') {
        actions.find((a) => a.id === 'term-clear')?.perform()
        return
      }

      const selected = filteredActions[selectedIndex]
      if (selected) {
        selected.perform()
      }
    }
  }

  useEffect(() => {
    const activeEl = listRef.current?.querySelector('[data-selected="true"]')
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest' })
    }
  }, [selectedIndex])

  if (!isOpen) return null

  const groupLabels: Record<CommandPaletteAction['group'], { es: string; en: string }> = {
    navigation: { es: 'Navegación', en: 'Navigation' },
    preferences: { es: 'Preferencias & Vistas', en: 'Preferences' },
    quickLinks: { es: 'Acciones Rápidas', en: 'Quick Links' },
    terminal: { es: 'Comandos de Terminal', en: 'Terminal Commands' },
  }

  const groupedActions = filteredActions.reduce<Record<string, CommandPaletteAction[]>>(
    (acc, action) => {
      if (!acc[action.group]) acc[action.group] = []
      acc[action.group].push(action)
      return acc
    },
    {}
  )

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        lang === 'es' ? 'Paleta de Comandos de Pablo Rodríguez' : 'Pablo Rodriguez Command Palette'
      }
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] sm:pt-[14vh] px-4"
    >
      <div onClick={closePalette} className="fixed inset-0 bg-canvas/85" />

      <div className="relative w-full max-w-xl bg-surface-1 border border-hairline-strong rounded-none shadow-[var(--shadow-overlay)] overflow-hidden flex flex-col z-10">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-hairline bg-canvas">
          <SearchIcon size={16} className="text-ink-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSelectedIndex(0)
            }}
            onKeyDown={handleInputKeyDown}
            placeholder={
              lang === 'es'
                ? 'Escribí un comando o buscá (ej: sistemas, ping, sudo hire)...'
                : 'Type a command or search (e.g., systems, ping, sudo hire)...'
            }
            className="flex-1 bg-transparent text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none font-sans"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setSelectedIndex(0)
              }}
              className="p-1.5 rounded-[2px] text-ink-muted hover:text-ink-primary transition-colors cursor-pointer"
              aria-label="Clear query"
            >
              <CloseIcon size={14} />
            </button>
          )}
          <button
            type="button"
            onClick={closePalette}
            className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-[2px] text-[10px] font-mono text-ink-muted bg-surface-1 border border-hairline cursor-pointer hover:text-ink-primary hover:border-hairline-strong transition-colors"
          >
            ESC
          </button>
        </div>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={`px-4 py-2.5 text-xs font-mono flex items-center justify-between border-b border-hairline ${
              feedback.type === 'error'
                ? 'bg-status-danger-subtle text-status-danger'
                : feedback.type === 'terminal' || feedback.type === 'success'
                  ? 'bg-lens-product-subtle text-lens-product'
                  : 'bg-lens-arch-subtle text-lens-arch'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="font-semibold">
                {feedback.type === 'terminal' ? '>' : feedback.type === 'error' ? '!' : 'i'}
              </span>
              <span>{feedback.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="p-1 text-ink-secondary hover:text-ink-primary cursor-pointer"
              aria-label={lang === 'es' ? 'Cerrar mensaje' : 'Dismiss message'}
            >
              <CloseIcon size={12} />
            </button>
          </div>
        )}

        <div
          ref={listRef}
          className="max-h-[60vh] sm:max-h-[380px] overflow-y-auto divide-y divide-hairline p-2"
        >
          {filteredActions.length === 0 ? (
            <div className="py-10 text-center font-mono text-xs text-ink-muted">
              {lang === 'es'
                ? `No se encontraron comandos para "${query}"`
                : `No commands found for "${query}"`}
            </div>
          ) : (
            Object.entries(groupedActions).map(([groupKey, groupItems]) => {
              const group = groupKey as CommandPaletteAction['group']
              return (
                <div key={group} className="py-2 first:pt-0 last:pb-0">
                  <div className="px-3 py-1 text-[10px] font-mono font-medium uppercase tracking-wider text-ink-muted select-none">
                    {groupLabels[group][lang]}
                  </div>
                  <div className="mt-1 space-y-0.5">
                    {groupItems.map((action) => {
                      const overallIndex = filteredActions.indexOf(action)
                      const isSelected = overallIndex === selectedIndex

                      return (
                        <button
                          key={action.id}
                          type="button"
                          data-selected={isSelected}
                          onClick={() => {
                            setSelectedIndex(overallIndex)
                            action.perform()
                          }}
                          onMouseEnter={() => setSelectedIndex(overallIndex)}
                          className={`w-full min-h-[44px] px-3 py-2 rounded-[2px] text-left flex items-center justify-between gap-3 cursor-pointer transition-colors select-none border ${
                            isSelected
                              ? 'bg-surface-2 text-ink-primary border-hairline-strong border-l-2 border-l-accent'
                              : 'text-ink-secondary hover:bg-surface-2 border-transparent'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="shrink-0 p-1.5 rounded-[2px] bg-canvas border border-hairline">
                              {action.icon}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-medium text-ink-primary truncate">
                                {action.title}
                              </div>
                              {action.subtitle && (
                                <p className="text-[11px] text-ink-muted truncate">
                                  {action.subtitle}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {action.badge && (
                              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-[2px] bg-canvas text-ink-muted border border-hairline">
                                {action.badge}
                              </span>
                            )}
                            {isSelected && (
                              <ReturnIcon size={13} className="text-accent" />
                            )}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })
          )}
        </div>

        <div className="px-4 py-2.5 bg-canvas border-t border-hairline flex items-center justify-between text-[11px] font-mono text-ink-muted select-none">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1 py-0.5 rounded-[2px] bg-surface-1 border border-hairline text-ink-secondary">
                ↑↓
              </kbd>
              <span className="hidden sm:inline">{lang === 'es' ? 'Navegar' : 'Navigate'}</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1 py-0.5 rounded-[2px] bg-surface-1 border border-hairline text-ink-secondary">
                ↵
              </kbd>
              <span className="hidden sm:inline">{lang === 'es' ? 'Ejecutar' : 'Run'}</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1 py-0.5 rounded-[2px] bg-surface-1 border border-hairline text-ink-secondary">
                esc
              </kbd>
              <span className="hidden sm:inline">{lang === 'es' ? 'Cerrar' : 'Close'}</span>
            </span>
          </div>

          <div className="flex items-center gap-2 text-[10px]">
            <span className="text-ink-muted">LENS:</span>
            <span className={lens === 'product' ? 'text-lens-product' : 'text-lens-arch'}>
              {lens.toUpperCase()}
            </span>
            <span className="text-hairline-strong">·</span>
            <span className="text-ink-muted">LANG:</span>
            <span className="text-ink-primary">{lang.toUpperCase()}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
