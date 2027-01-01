'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useLanguage } from '@/lib/language-context'
import { getDictionary } from '@/lib/i18n'
import { useLiveStats } from '@/lib/use-live-stats'
import { getFallbackVersion } from '@/lib/live-stats'
import { CloseIcon, ScanIcon } from '@/components/icons'
import { lockBodyScroll, handleFocusTrapKeyDown } from '@/lib/modal-utils'

export type XRayProductId = 'gripm' | 'dom' | 'c3admin'

const PRODUCT_IDS: XRayProductId[] = ['gripm', 'dom', 'c3admin']

export function openProductXRay(productId: XRayProductId) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent<XRayProductId>('pablorodz:open-xray', { detail: productId })
    )
  }
}

export function ProductXRayModal() {
  const { lang } = useLanguage()
  const dict = getDictionary(lang).xray
  const { getStats } = useLiveStats()

  const [isOpen, setIsOpen] = useState(false)
  const [activeId, setActiveId] = useState<XRayProductId>('gripm')
  const dialogRef = useRef<HTMLDivElement>(null)
  const mobileCloseBtnRef = useRef<HTMLButtonElement>(null)
  const desktopCloseBtnRef = useRef<HTMLButtonElement>(null)
  const prevFocusRef = useRef<HTMLElement | null>(null)

  const handleClose = useCallback(() => {
    setIsOpen(false)
    const prev = prevFocusRef.current
    prevFocusRef.current = null
    if (prev && typeof prev.focus === 'function') {
      requestAnimationFrame(() => prev.focus())
    }
  }, [])

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<XRayProductId>).detail
      if (detail && PRODUCT_IDS.includes(detail)) {
        setActiveId(detail)
      }
      prevFocusRef.current = document.activeElement as HTMLElement | null
      setIsOpen(true)
    }
    const onOtherModal = () => setIsOpen(false)

    window.addEventListener('pablorodz:open-xray', onOpen)
    window.addEventListener('pablorodz:open-specs', onOtherModal)
    window.addEventListener('pablorodz:open-palette', onOtherModal)
    window.addEventListener('pablorodz:open-agent-connect', onOtherModal)
    return () => {
      window.removeEventListener('pablorodz:open-xray', onOpen)
      window.removeEventListener('pablorodz:open-specs', onOtherModal)
      window.removeEventListener('pablorodz:open-palette', onOtherModal)
      window.removeEventListener('pablorodz:open-agent-connect', onOtherModal)
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const unlock = lockBodyScroll()
    requestAnimationFrame(() => {
      const target =
        mobileCloseBtnRef.current && mobileCloseBtnRef.current.offsetParent !== null
          ? mobileCloseBtnRef.current
          : desktopCloseBtnRef.current
      target?.focus()
    })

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

  const product = dict.products[activeId]
  const live = getStats(activeId)
  const playbookLive = activeId === 'gripm' ? getStats('gripm-playbook') : undefined
  const versionLabel =
    activeId === 'gripm'
      ? `v${(live?.version ?? getFallbackVersion('gripm')).replace(/^v/, '')} · playbook v${(playbookLive?.version ?? getFallbackVersion('gripm-playbook')).replace(/^v/, '')}`
      : `v${(live?.version ?? getFallbackVersion(activeId)).replace(/^v/, '')}`

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const nextIdx =
      e.key === 'ArrowRight'
        ? (currentIdx + 1) % PRODUCT_IDS.length
        : (currentIdx - 1 + PRODUCT_IDS.length) % PRODUCT_IDS.length
    const nextId = PRODUCT_IDS[nextIdx]
    setActiveId(nextId)
    document.getElementById(`xray-tab-${nextId}`)?.focus()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-sm"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${dict.dialogLabel} - ${product.name}`}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-2xl max-h-[90vh] sm:max-h-[88vh] overflow-y-auto rounded-t-2xl sm:rounded-xl border border-hairline-strong border-b-0 sm:border-b bg-surface-1 shadow-[var(--shadow-overlay)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-4 sm:px-5 py-3 border-b border-hairline bg-surface-1/95 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-mono text-xs">
              <ScanIcon size={14} className="text-ink-primary shrink-0" />
              <span className="text-ink-muted whitespace-nowrap">{dict.kicker}</span>
            </div>

            <button
              ref={mobileCloseBtnRef}
              type="button"
              onClick={handleClose}
              aria-label={dict.close}
              className="sm:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-ink-muted hover:text-ink-primary hover:bg-surface-2 transition-colors cursor-pointer shrink-0"
            >
              <CloseIcon size={17} />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div
              role="tablist"
              aria-label={dict.dialogLabel}
              className="grid grid-cols-3 gap-2 sm:gap-0 sm:inline-flex w-full sm:w-auto sm:rounded-md sm:border sm:border-hairline sm:bg-canvas sm:p-0.5 font-mono text-xs sm:text-[11px]"
            >
              {PRODUCT_IDS.map((pid, idx) => {
                const isSelected = pid === activeId
                return (
                  <button
                    key={pid}
                    id={`xray-tab-${pid}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="xray-tabpanel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveId(pid)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`min-h-[44px] sm:min-h-0 px-2.5 sm:py-1 rounded-md sm:rounded border sm:border-0 transition-colors cursor-pointer text-center ${
                      isSelected
                        ? 'border-hairline-strong bg-surface-2 text-ink-primary font-medium'
                        : 'border-hairline bg-canvas sm:bg-transparent text-ink-muted hover:text-ink-primary'
                    }`}
                  >
                    {dict.products[pid].name}
                  </button>
                )
              })}
            </div>

            <button
              ref={desktopCloseBtnRef}
              type="button"
              onClick={handleClose}
              aria-label={dict.close}
              className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-md text-ink-muted hover:text-ink-primary hover:bg-surface-2 transition-colors cursor-pointer shrink-0"
            >
              <CloseIcon size={15} />
            </button>
          </div>
        </div>

        <div id="xray-tabpanel" role="tabpanel" aria-labelledby={`xray-tab-${activeId}`} className="p-5 sm:p-6 space-y-6">
          {/* Product header */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5 font-mono text-xs sm:text-[11px]">
              <span className="text-ink-muted">{product.pattern}</span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-hairline bg-canvas text-ink-primary tabular-nums">
                {live?.isLive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-positive" aria-hidden="true" />
                )}
                <span>{versionLabel}</span>
              </span>
            </div>
            <h3 className="font-display text-lg sm:text-xl font-semibold text-ink-primary tracking-tight">
              {product.name}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
              {product.summary}
            </p>
          </div>

          {/* Conceptual Solution Architecture Diagram */}
          <div>
            <p className="font-mono text-xs sm:text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-3">
              {dict.diagramHeading}
            </p>
            <div className="space-y-2">
              {product.layers.map((layer, idx) => (
                <div key={layer.step}>
                  <div className="rounded-lg border border-hairline bg-canvas p-3.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 font-mono text-xs">
                        <span className="text-ink-muted tabular-nums">{layer.step}</span>
                        <span className="font-medium text-ink-primary">{layer.title}</span>
                      </div>
                      <span className="font-mono text-xs sm:text-[11px] text-ink-muted">{layer.sub}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {layer.nodes.map((node) => (
                        <span
                          key={node}
                          className="px-2 py-1 rounded border border-hairline bg-surface-1 font-mono text-xs sm:text-[11px] text-ink-secondary"
                        >
                          {node}
                        </span>
                      ))}
                    </div>
                  </div>
                  {idx < product.layers.length - 1 && (
                    <div
                      className="flex justify-center py-0.5 text-ink-muted/60 font-mono text-xs sm:text-[10px] select-none"
                      aria-hidden="true"
                    >
                      ↓
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Real Engineering & Operational Metrics */}
          <div>
            <p className="font-mono text-xs sm:text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-3">
              {dict.metricsHeading}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {product.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-hairline bg-canvas p-3 flex flex-col justify-between gap-1"
                >
                  <span className="font-mono text-base sm:text-lg font-semibold text-ink-primary tabular-nums">
                    {m.value}
                  </span>
                  <span className="font-mono text-xs sm:text-[10px] text-ink-muted leading-snug">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Core Architectural Decision, Trade-off & Documented ADRs */}
          <div className="rounded-lg border border-hairline border-l-2 border-l-ink-primary/50 bg-canvas p-3.5 space-y-3">
            <div>
              <p className="font-mono text-xs sm:text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-1">
                {dict.decisionHeading}
              </p>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                {product.decision}
              </p>
            </div>

            <div className="pt-2.5 border-t border-hairline">
              <p className="font-mono text-xs sm:text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-1">
                {dict.tradeoffHeading}
              </p>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                {product.tradeoff}
              </p>
            </div>

            <div className="pt-2.5 border-t border-hairline">
              <p className="font-mono text-xs sm:text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-2">
                {dict.adrsHeading}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {product.adrs.map((adr) => (
                  <span
                    key={adr}
                    className="px-2 py-1 rounded border border-hairline bg-surface-1 font-mono text-xs sm:text-[11px] text-ink-secondary"
                  >
                    {adr}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
