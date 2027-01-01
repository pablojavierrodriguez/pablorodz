'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useLanguage } from '@/lib/language-context'
import { getDictionary } from '@/lib/i18n'
import { getSiteUrl } from '@/lib/content'
import {
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  TerminalIcon,
} from '@/components/icons'
import { lockBodyScroll, handleFocusTrapKeyDown } from '@/lib/modal-utils'

type AgentTabId = 'claude' | 'ide' | 'llm' | 'curl'
const TAB_IDS: AgentTabId[] = ['claude', 'ide', 'llm', 'curl']

export function openAgentConnect() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('pablorodz:open-agent-connect'))
  }
}

export function AgentConnectTrigger() {
  const { lang } = useLanguage()
  const label = getDictionary(lang).footer.agentAccess

  return (
    <button
      type="button"
      onClick={openAgentConnect}
      className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 font-mono text-xs text-ink-muted hover:text-ink-primary transition-colors cursor-pointer"
    >
      <TerminalIcon size={12} className="text-positive" />
      <span>{label}</span>
    </button>
  )
}

export function AgentConnectModal() {
  const { lang } = useLanguage()
  const dict = getDictionary(lang).agentConnect
  const [isOpen, setIsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<AgentTabId>('claude')
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const dialogRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const prevFocusRef = useRef<HTMLElement | null>(null)
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const siteUrl = getSiteUrl()

  const handleClose = useCallback(() => {
    setIsOpen(false)
    const prev = prevFocusRef.current
    prevFocusRef.current = null
    if (prev && typeof prev.focus === 'function') {
      requestAnimationFrame(() => prev.focus())
    }
  }, [])

  const handleCopy = useCallback(async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => setCopiedKey(null), 2200)
    } catch {
      // Clipboard unavailable
    }
  }, [])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  useEffect(() => {
    const onOpen = () => {
      prevFocusRef.current = document.activeElement as HTMLElement | null
      setIsOpen(true)
    }
    const onOtherModal = () => setIsOpen(false)

    window.addEventListener('pablorodz:open-agent-connect', onOpen)
    window.addEventListener('pablorodz:open-specs', onOtherModal)
    window.addEventListener('pablorodz:open-palette', onOtherModal)
    window.addEventListener('pablorodz:open-xray', onOtherModal)
    return () => {
      window.removeEventListener('pablorodz:open-agent-connect', onOpen)
      window.removeEventListener('pablorodz:open-specs', onOtherModal)
      window.removeEventListener('pablorodz:open-palette', onOtherModal)
      window.removeEventListener('pablorodz:open-xray', onOtherModal)
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const unlock = lockBodyScroll()
    requestAnimationFrame(() => closeBtnRef.current?.focus())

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
      unlock()
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, handleClose])

  if (!isOpen) return null

  const claudeCmd = `claude mcp add --transport http pablorodz ${siteUrl}/mcp`
  const ideJson = JSON.stringify(
    {
      mcpServers: {
        pablorodz: {
          url: `${siteUrl}/mcp`,
        },
      },
    },
    null,
    2
  )
  const llmsFullUrl = `${siteUrl}/llms-full.txt${lang === 'es' ? '?lang=es' : ''}`
  const starterPrompt = dict.starterPrompt.replace('{url}', siteUrl)
  const curlSnippet = `# Markdown dossier via content negotiation\ncurl -H "Accept: text/markdown" ${siteUrl}\n\n# Structured JSON profile\ncurl "${siteUrl}/api/profile?lang=${lang}"`

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const nextIdx =
      e.key === 'ArrowRight'
        ? (currentIdx + 1) % TAB_IDS.length
        : (currentIdx - 1 + TAB_IDS.length) % TAB_IDS.length
    const nextId = TAB_IDS[nextIdx]
    setActiveTab(nextId)
    document.getElementById(`agent-tab-${nextId}`)?.focus()
  }

  const directLinks = [
    { label: '/mcp', href: '/.well-known/mcp.json' },
    { label: '/llms.txt', href: '/llms.txt' },
    { label: '/llms-full.txt', href: `/llms-full.txt${lang === 'es' ? '?lang=es' : ''}` },
    { label: '/api/profile', href: `/api/profile?lang=${lang}` },
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-sm"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label={dict.dialogLabel}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-t-2xl sm:rounded-lg border border-hairline-strong border-b-0 sm:border-b bg-surface-1 p-5 shadow-[var(--shadow-overlay)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-hairline">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              <TerminalIcon size={12} className="text-positive shrink-0" />
              <span>{dict.kicker}</span>
            </p>
            <h2 className="mt-1 font-display text-lg font-semibold text-ink-primary tracking-tight">
              {dict.title}
            </h2>
            <p className="mt-1 text-xs text-ink-secondary leading-relaxed">
              {dict.subtitle}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            aria-label={dict.close}
            className="inline-flex items-center justify-center w-11 h-11 sm:w-7 sm:h-7 rounded-md text-ink-muted hover:text-ink-primary hover:bg-surface-2 transition-colors cursor-pointer shrink-0"
          >
            <CloseIcon size={15} />
          </button>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label={dict.tabsLabel}
          className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-md border border-hairline bg-canvas"
        >
          {TAB_IDS.map((tabId, idx) => {
            const selected = activeTab === tabId
            return (
              <button
                key={tabId}
                id={`agent-tab-${tabId}`}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tabId)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`px-2.5 py-2 sm:py-1.5 rounded font-mono text-xs sm:text-[11px] transition-colors cursor-pointer ${
                  selected
                    ? 'bg-surface-2 text-ink-primary font-medium border border-hairline-strong'
                    : 'text-ink-muted hover:text-ink-primary border border-transparent'
                }`}
              >
                {dict.tabs[tabId]}
              </button>
            )
          })}
        </div>

        {/* Panel */}
        <div role="tabpanel" aria-labelledby={`agent-tab-${activeTab}`} className="mt-4 space-y-3">
          {activeTab === 'claude' && (
            <>
              <p className="text-xs text-ink-secondary leading-relaxed">{dict.claudeHint}</p>
              <div className="rounded-md border border-hairline bg-canvas p-3 flex items-center justify-between gap-3">
                <code className="font-mono text-xs text-ink-primary break-all">{claudeCmd}</code>
                <button
                  type="button"
                  onClick={() => void handleCopy('claude', claudeCmd)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-hairline bg-surface-1 font-mono text-[11px] text-ink-secondary hover:text-ink-primary hover:border-hairline-strong transition-colors cursor-copy shrink-0"
                >
                  {copiedKey === 'claude' ? <CheckIcon size={12} className="text-positive" /> : <CopyIcon size={12} />}
                  <span>{copiedKey === 'claude' ? dict.copied : dict.copy}</span>
                </button>
              </div>
            </>
          )}

          {activeTab === 'ide' && (
            <>
              <p className="text-xs text-ink-secondary leading-relaxed">{dict.ideHint}</p>
              <div className="relative rounded-md border border-hairline bg-canvas p-3">
                <button
                  type="button"
                  onClick={() => void handleCopy('ide', ideJson)}
                  className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-hairline bg-surface-1 font-mono text-[11px] text-ink-secondary hover:text-ink-primary hover:border-hairline-strong transition-colors cursor-copy"
                >
                  {copiedKey === 'ide' ? <CheckIcon size={12} className="text-positive" /> : <CopyIcon size={12} />}
                  <span>{copiedKey === 'ide' ? dict.copied : dict.copy}</span>
                </button>
                <pre className="font-mono text-xs text-ink-primary overflow-x-auto pr-20 leading-relaxed">
                  {ideJson}
                </pre>
              </div>
            </>
          )}

          {activeTab === 'llm' && (
            <>
              <p className="text-xs text-ink-secondary leading-relaxed">{dict.llmHint}</p>
              <div className="rounded-md border border-hairline bg-canvas p-3 flex items-center justify-between gap-3">
                <code className="font-mono text-xs text-ink-primary break-all">{llmsFullUrl}</code>
                <button
                  type="button"
                  onClick={() => void handleCopy('llm-url', llmsFullUrl)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-hairline bg-surface-1 font-mono text-[11px] text-ink-secondary hover:text-ink-primary hover:border-hairline-strong transition-colors cursor-copy shrink-0"
                >
                  {copiedKey === 'llm-url' ? <CheckIcon size={12} className="text-positive" /> : <CopyIcon size={12} />}
                  <span>{copiedKey === 'llm-url' ? dict.copied : dict.copy}</span>
                </button>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    {dict.starterPromptLabel}
                  </p>
                  <button
                    type="button"
                    onClick={() => void handleCopy('prompt', starterPrompt)}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-secondary hover:text-ink-primary transition-colors cursor-copy"
                  >
                    {copiedKey === 'prompt' ? <CheckIcon size={12} className="text-positive" /> : <CopyIcon size={12} />}
                    <span>{copiedKey === 'prompt' ? dict.copied : dict.copy}</span>
                  </button>
                </div>
                <p className="rounded-md border border-hairline bg-canvas p-3 font-mono text-[11px] text-ink-secondary leading-relaxed">
                  {starterPrompt}
                </p>
              </div>
            </>
          )}

          {activeTab === 'curl' && (
            <>
              <p className="text-xs text-ink-secondary leading-relaxed">{dict.curlHint}</p>
              <div className="relative rounded-md border border-hairline bg-canvas p-3">
                <button
                  type="button"
                  onClick={() => void handleCopy('curl', curlSnippet)}
                  className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-hairline bg-surface-1 font-mono text-[11px] text-ink-secondary hover:text-ink-primary hover:border-hairline-strong transition-colors cursor-copy"
                >
                  {copiedKey === 'curl' ? <CheckIcon size={12} className="text-positive" /> : <CopyIcon size={12} />}
                  <span>{copiedKey === 'curl' ? dict.copied : dict.copy}</span>
                </button>
                <pre className="font-mono text-xs text-ink-primary overflow-x-auto pr-20 leading-relaxed">
                  {curlSnippet}
                </pre>
              </div>
            </>
          )}
        </div>

        {/* Footer endpoints */}
        <div className="mt-5 pt-3.5 border-t border-hairline">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-2">
            {dict.directEndpointsLabel}
          </p>
          <div className="flex flex-wrap gap-2 font-mono text-[11px]">
            {directLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-hairline bg-canvas text-ink-secondary hover:text-ink-primary hover:border-hairline-strong transition-colors"
              >
                <span>{item.label}</span>
                <ArrowUpRightIcon size={11} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
