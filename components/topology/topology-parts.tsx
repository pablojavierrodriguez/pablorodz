'use client'

import type { Lens } from '@/lib/lens-context'
import { CATEGORY_STYLES, type ArchitectureNode } from '@/lib/system-topologies'
import {
  AlertTriangleIcon,
  ArrowUpRightIcon,
  BoltIcon,
  CloseIcon,
  SearchIcon,
} from '@/components/icons'

export function NodeCard({
  node,
  lang,
  lens,
  isTraversed,
  isFailed,
  chaosMode,
  onNodeClick,
  onInspectNode,
}: {
  node: ArchitectureNode
  lang: 'es' | 'en'
  lens: Lens
  isTraversed?: boolean
  isFailed?: boolean
  chaosMode?: boolean
  onNodeClick?: () => void
  onInspectNode?: (node: ArchitectureNode) => void
}) {
  const style = CATEGORY_STYLES[node.category]

  const handleClick = () => {
    if (chaosMode) {
      onNodeClick?.()
    } else {
      onInspectNode?.(node)
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`group relative w-full text-left rounded-none border p-4 transition-colors cursor-pointer ${
        isFailed
          ? 'border-dashed border-status-danger bg-status-danger-subtle'
          : isTraversed
            ? `${style.activeRing}`
            : `border-hairline bg-surface-1 hover:bg-surface-2 ${style.borderHover}`
      }`}
    >
      {chaosMode && !isFailed && (
        <div className="absolute -top-2.5 right-3 z-10 px-2 py-0.5 rounded-[2px] bg-surface-2 text-status-warn border border-hairline-strong text-[9px] font-mono font-medium tracking-wider flex items-center gap-1">
          <BoltIcon size={10} />
          <span>{lang === 'es' ? 'Click: inducir fallo' : 'Click: inject fault'}</span>
        </div>
      )}

      {!chaosMode && !isFailed && (
        <div className="absolute -top-2.5 right-3 z-10 px-2 py-0.5 rounded-[2px] bg-surface-2 text-ink-secondary border border-hairline-strong text-[9px] font-mono tracking-wider items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:flex">
          <SearchIcon size={10} />
          <span>{lang === 'es' ? 'Click para inspeccionar' : 'Click to inspect'}</span>
        </div>
      )}

      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-mono uppercase text-ink-muted font-medium tracking-wide">
            {node.stageLabel[lang]}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {isFailed ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] text-[9px] font-mono font-semibold bg-status-danger-subtle text-status-danger border border-status-danger">
              <AlertTriangleIcon size={10} />
              <span>{lang === 'es' ? 'OFFLINE / CORTADO' : 'OFFLINE / SEVERED'}</span>
            </span>
          ) : isTraversed ? (
            <span
              className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] text-[9px] font-mono font-semibold border ${style.badge}`}
            >
              <span className={`inline-block w-1.5 h-1.5 rounded-none ${style.dot}`} />
              <span>{lang === 'es' ? 'EN TRÁNSITO' : 'IN-TRANSIT'}</span>
            </span>
          ) : (
            <span
              className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] text-[9px] font-mono font-medium border ${style.badge}`}
            >
              <span className={`w-1.5 h-1.5 rounded-none ${style.dot}`} />
              <span>{node.tag}</span>
            </span>
          )}
        </div>
      </div>

      <h4
        className={`font-mono text-xs sm:text-sm font-semibold tracking-tight flex items-center gap-1.5 ${
          isFailed ? 'text-status-danger line-through' : 'text-ink-primary'
        }`}
      >
        {isFailed && <CloseIcon size={12} className="text-status-danger shrink-0" />}
        <span>{node.title}</span>
      </h4>
      <p className="text-[11px] sm:text-xs text-ink-secondary mt-1 leading-relaxed">
        {node.subtitle[lang]}
      </p>

      <div className="mt-3 pt-2 border-t border-hairline flex items-center justify-between gap-2">
        {lens === 'product' && node.productBadge ? (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] text-[10px] font-mono font-medium bg-lens-product-subtle text-lens-product border border-hairline">
            <span className="w-1.5 h-1.5 rounded-none bg-lens-product" />
            <span>{node.productBadge[lang]}</span>
          </span>
        ) : node.archBadge ? (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] text-[10px] font-mono font-medium bg-lens-arch-subtle text-lens-arch border border-hairline">
            <span className="w-1.5 h-1.5 rounded-none bg-lens-arch" />
            <span>{node.archBadge[lang]}</span>
          </span>
        ) : null}

        {isFailed && (
          <span className="text-[10px] font-mono text-status-danger font-medium">
            {lang === 'es' ? 'Fallo inducido' : 'Fault injected'}
          </span>
        )}

        {!isFailed && !chaosMode && (
          <span className="text-[10px] font-mono text-ink-muted group-hover:text-ink-primary transition-colors hidden sm:inline-flex items-center gap-1">
            <span>{lang === 'es' ? 'Detalles' : 'Details'}</span>
            <ArrowUpRightIcon size={11} />
          </span>
        )}
      </div>
    </button>
  )
}

export function NodeInspectorModal({
  node,
  lang,
  lens,
  onClose,
}: {
  node: ArchitectureNode
  lang: 'es' | 'en'
  lens: Lens
  onClose: () => void
}) {
  const style = CATEGORY_STYLES[node.category]

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-canvas/85"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="relative w-full max-w-lg bg-surface-1 border border-hairline-strong rounded-none shadow-[var(--shadow-overlay)] p-5 sm:p-6 text-ink-secondary font-sans space-y-4">
        <div className="flex items-start justify-between border-b border-hairline pb-3 gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className={`px-2 py-0.5 rounded-[2px] text-[10px] font-mono uppercase font-medium border ${style.badge}`}>
                {node.stageLabel[lang]}
              </span>
              <span className="text-[10px] font-mono text-ink-muted">{node.tag}</span>
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-ink-primary font-mono">
              {node.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 p-1.5 rounded-[2px] text-ink-muted hover:text-ink-primary hover:bg-surface-2 transition-colors cursor-pointer"
            aria-label={lang === 'es' ? 'Cerrar' : 'Close'}
          >
            <CloseIcon size={15} />
          </button>
        </div>

        <p className="text-xs text-ink-secondary leading-relaxed">{node.subtitle[lang]}</p>

        {node.contractToNext && (
          <div className="p-3 rounded-none bg-canvas border border-hairline space-y-1">
            <span className="text-[10px] font-mono text-ink-muted uppercase tracking-wider block font-medium">
              {lang === 'es' ? 'Contrato de Interfaz & Protocolo' : 'Interface Contract & Protocol'}
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs font-mono">
              <span className="text-ink-primary font-medium">{node.contractToNext.label}</span>
              <span className="text-lens-arch bg-lens-arch-subtle px-2 py-0.5 rounded-[2px] border border-hairline text-[11px] self-start sm:self-auto">
                {node.contractToNext.protocol}
              </span>
            </div>
          </div>
        )}

        {node.resilienceFallback && (
          <div className="p-3 rounded-none bg-status-warn-subtle border border-hairline-strong space-y-1 text-xs">
            <span className="text-[10px] font-mono text-status-warn uppercase tracking-wider block font-medium">
              {lang === 'es' ? 'Estrategia de Resiliencia & Failover' : 'Resilience & Failover Strategy'}
            </span>
            <p className="text-ink-primary font-mono text-[11px] leading-relaxed">
              {node.resilienceFallback[lang]}
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
          <div
            className={`p-2.5 rounded-none border ${
              lens === 'product'
                ? 'bg-lens-product-subtle border-lens-product'
                : 'bg-canvas border-hairline'
            }`}
          >
            <span className="text-[9px] uppercase tracking-wider text-lens-product block mb-0.5 font-medium">
              {lang === 'es' ? 'Visión Producto' : 'Product View'}
            </span>
            <span className="text-ink-primary text-[11px]">
              {node.productBadge ? node.productBadge[lang] : '-'}
            </span>
          </div>
          <div
            className={`p-2.5 rounded-none border ${
              lens === 'arch'
                ? 'bg-lens-arch-subtle border-lens-arch'
                : 'bg-canvas border-hairline'
            }`}
          >
            <span className="text-[9px] uppercase tracking-wider text-lens-arch block mb-0.5 font-medium">
              {lang === 'es' ? 'Visión Arquitectura' : 'Arch View'}
            </span>
            <span className="text-ink-primary text-[11px]">
              {node.archBadge ? node.archBadge[lang] : '-'}
            </span>
          </div>
        </div>

        <div className="pt-2 border-t border-hairline flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] sm:min-h-[34px] px-4 py-1.5 rounded-[2px] bg-surface-2 border border-hairline-strong hover:border-accent-border text-ink-primary text-xs font-mono font-medium transition-colors cursor-pointer"
          >
            {lang === 'es' ? 'Cerrar Ficha' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  )
}

export function Connector({
  contract,
  bidirectional,
  isTransmitting,
  isSevered,
}: {
  contract: { label: string; protocol: string; bidirectional?: boolean }
  bidirectional?: boolean
  isTransmitting?: boolean
  isSevered?: boolean
}) {
  const isBidi = bidirectional ?? contract.bidirectional ?? false

  return (
    <div className="flex flex-col items-center justify-center py-2 px-1 relative my-0.5">
      <div
        className={`w-px h-5 transition-colors ${
          isSevered
            ? 'border-r border-dashed border-status-danger'
            : isTransmitting
              ? 'w-[2px] bg-accent'
              : 'bg-hairline-strong'
        }`}
      />

      <div
        className={`my-1 px-3 py-1 rounded-[2px] text-[10px] font-mono flex items-center gap-2 border transition-colors ${
          isSevered
            ? 'bg-status-danger-subtle border-status-danger text-status-danger'
            : isTransmitting
              ? 'bg-accent-subtle border-accent text-ink-primary'
              : 'bg-surface-1 border-hairline text-ink-secondary'
        }`}
      >
        <span
          className={`font-semibold ${
            isSevered
              ? 'text-status-danger'
              : isTransmitting
                ? 'text-accent'
                : 'text-ink-muted'
          }`}
        >
          {isSevered ? 'X' : isBidi ? '⇄' : '↓'}
        </span>
        <span className="font-medium text-ink-primary">{contract.label}</span>
        <span className="text-ink-muted hidden sm:inline">·</span>
        <span className="text-ink-muted hidden sm:inline">{contract.protocol}</span>
      </div>

      <div
        className={`w-px h-5 transition-colors ${
          isSevered
            ? 'border-r border-dashed border-status-danger'
            : isTransmitting
              ? 'w-[2px] bg-accent'
              : 'bg-hairline-strong'
        }`}
      />
    </div>
  )
}

const MINI_PIPELINES: Record<string, { nodes: string[]; sep: string }> = {
  gripm: {
    nodes: ['AI Host (MCP)', 'CLI Daemon', 'Git Repo + React UI'],
    sep: '⇄',
  },
  'gripm-playbook': {
    nodes: ['PM Spec', 'Principal Eng', 'QA Gate', 'UX Audit'],
    sep: '→',
  },
  c3admin: {
    nodes: ['Edge Ingress', 'RBAC Guard', 'Domain Logic', 'Multi-Schema DB'],
    sep: '→',
  },
  dom: {
    nodes: ['Browser UI', 'In-Memory AES', 'Ledger Engine', 'Local IDB'],
    sep: '→',
  },
}

export function MiniPipelinePreview({ systemId }: { systemId: string }) {
  const pipeline = MINI_PIPELINES[systemId] ?? MINI_PIPELINES.dom

  return (
    <div className="flex items-center justify-between gap-1.5 sm:gap-2 px-3 py-2 rounded-none bg-canvas border border-hairline text-[10px] font-mono overflow-x-auto">
      {pipeline.nodes.map((label, idx) => (
        <div key={label} className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <span className="px-2 py-0.5 rounded-[2px] bg-surface-1 text-ink-primary border border-hairline whitespace-nowrap">
            {label}
          </span>
          {idx < pipeline.nodes.length - 1 && (
            <span className="text-ink-muted font-medium shrink-0">{pipeline.sep}</span>
          )}
        </div>
      ))}
    </div>
  )
}
