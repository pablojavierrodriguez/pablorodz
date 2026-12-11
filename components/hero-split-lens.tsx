'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/lib/language-context'
import { useLens, type Lens } from '@/lib/lens-context'
import { useLiveStats } from '@/lib/use-live-stats'
import { systems } from '@/lib/content'
import { ArrowUpRightIcon, SplitHandleIcon } from '@/components/icons'

function clampSplit(value: number): number {
  return Math.min(100, Math.max(0, Math.round(value)))
}

export function HeroSplitLens() {
  const { lang } = useLanguage()
  const { lens, setLens } = useLens()
  const { getStats } = useLiveStats()
  const gripmVersion = (getStats('gripm')?.version ?? '1.12.0').replace(/^v/, '')

  const [split, setSplit] = useState<number>(50)
  const [trackedLens, setTrackedLens] = useState<Lens>(lens)
  const [isDragging, setIsDragging] = useState(false)
  const [imgError, setImgError] = useState(false)

  const stageRef = useRef<HTMLDivElement>(null)

  // Synchronize external lens changes (LensSwitcher / CommandPalette) without useEffect bounce
  if (lens !== trackedLens) {
    const nextSplit = lens === 'product' ? 100 : 0
    setTrackedLens(lens)
    setSplit(nextSplit)
  }

  const syncToLens = (target: Lens) => {
    setTrackedLens(target)
    if (lens !== target) {
      setLens(target)
    }
  }

  const commitSplitLens = (value: number) => {
    if (value >= 85) {
      syncToLens('product')
    } else if (value <= 15) {
      syncToLens('arch')
    }
  }

  const updateSplitFromClientX = (clientX: number): number => {
    const stage = stageRef.current
    if (!stage) return split
    const rect = stage.getBoundingClientRect()
    if (rect.width <= 0) return split
    const next = clampSplit(((clientX - rect.left) / rect.width) * 100)
    setSplit(next)
    return next
  }

  const handlePreset = (preset: 'product' | 'dual' | 'arch') => {
    if (preset === 'product') {
      setSplit(100)
      syncToLens('product')
      return
    }
    if (preset === 'arch') {
      setSplit(0)
      syncToLens('arch')
      return
    }
    setSplit(50)
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    setIsDragging(true)
    updateSplitFromClientX(e.clientX)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    updateSplitFromClientX(e.clientX)
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    const finalSplit = updateSplitFromClientX(e.clientX)
    setIsDragging(false)
    commitSplitLens(finalSplit)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 15 : 5
    let next: number | null = null

    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      next = clampSplit(split - step)
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      next = clampSplit(split + step)
    } else if (e.key === 'Home') {
      next = 0
    } else if (e.key === 'End') {
      next = 100
    }

    if (next === null) return
    e.preventDefault()
    setSplit(next)
    commitSplitLens(next)
  }

  const roundedSplit = Math.round(split)
  const archPercent = 100 - roundedSplit
  const gripmSystem = systems[0]

  const isProductActive = roundedSplit >= 85
  const isArchActive = roundedSplit <= 15
  const isDualActive = !isProductActive && !isArchActive

  const footerDescription =
    roundedSplit > 70
      ? lang === 'es'
        ? 'Vista Producto: tablero Kanban local-first en producción sobre Git.'
        : 'Product view: local-first Kanban workspace running over Git.'
      : roundedSplit < 30
        ? lang === 'es'
          ? 'Vista Arquitectura: servidor MCP stdio, FS watcher y cero base cloud.'
          : 'Architecture view: stdio MCP server, FS watcher, and zero cloud DB.'
        : lang === 'es'
          ? 'Vista dual: arrastrá el divisor para inspeccionar interfaz y arquitectura.'
          : 'Dual view: drag the divider to inspect live UI and system architecture.'

  return (
    <div className="rounded-none border border-hairline bg-surface-1 w-full">
      {/* Top Bar */}
      <div className="px-3.5 py-2 border-b border-hairline flex flex-wrap items-center justify-between gap-2">
        <div className="font-mono text-[11px] text-ink-secondary flex items-center gap-1.5">
          <span className="text-ink-primary font-medium">gripm</span>
          <span className="text-hairline-strong">/</span>
          <span className="text-ink-muted">v{gripmVersion}</span>
        </div>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={lang === 'es' ? 'Presets de vista del visor' : 'Viewer lens presets'}
            className="inline-flex items-center gap-1"
          >
            <button
              type="button"
              onClick={() => handlePreset('product')}
              aria-pressed={isProductActive}
              className={`inline-flex items-center justify-center min-h-[44px] sm:min-h-[36px] px-2.5 rounded-[2px] border font-mono text-[11px] transition-colors cursor-pointer ${
                isProductActive
                  ? 'bg-lens-product-subtle border-lens-product text-ink-primary'
                  : 'bg-canvas border-hairline text-ink-muted hover:text-ink-primary'
              }`}
            >
              {lang === 'es' ? 'Producto' : 'Product'}
            </button>

            <button
              type="button"
              onClick={() => handlePreset('dual')}
              aria-pressed={isDualActive}
              className={`inline-flex items-center justify-center min-h-[44px] sm:min-h-[36px] px-2.5 rounded-[2px] border font-mono text-[11px] tabular-nums transition-colors cursor-pointer ${
                isDualActive
                  ? 'bg-accent-subtle border-accent-border text-ink-primary'
                  : 'bg-canvas border-hairline text-ink-muted hover:text-ink-primary'
              }`}
            >
              50/50
            </button>

            <button
              type="button"
              onClick={() => handlePreset('arch')}
              aria-pressed={isArchActive}
              className={`inline-flex items-center justify-center min-h-[44px] sm:min-h-[36px] px-2.5 rounded-[2px] border font-mono text-[11px] transition-colors cursor-pointer ${
                isArchActive
                  ? 'bg-lens-arch-subtle border-lens-arch text-ink-primary'
                  : 'bg-canvas border-hairline text-ink-muted hover:text-ink-primary'
              }`}
            >
              {lang === 'es' ? 'Arquitectura' : 'Architecture'}
            </button>
          </div>

          <span
            aria-hidden="true"
            className="hidden sm:inline-block font-mono text-[11px] text-ink-muted tabular-nums w-9 text-right"
          >
            {roundedSplit}%
          </span>
        </div>
      </div>

      {/* Overlaid Split Stage */}
      <div
        ref={stageRef}
        className="relative w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-blueprint select-none"
        style={{ touchAction: 'pan-y' }}
      >
        {/* Base Layer (z-0): ARCHITECTURE */}
        <div className="absolute inset-0 z-0 bg-blueprint">
          {/* Technical L-ticks in corners */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 left-2 w-2 h-2 border-t border-l border-blueprint-line"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-2 w-2 h-2 border-t border-r border-blueprint-line"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-2 w-2 h-2 border-b border-l border-blueprint-line"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 right-2 w-2 h-2 border-b border-r border-blueprint-line"
          />

          {/* Top-right fixed Architecture badge */}
          <div className="pointer-events-none absolute top-3 right-3 z-10 px-2 py-0.5 rounded-[2px] bg-blueprint border border-blueprint-line font-mono text-[10px] uppercase tracking-wider text-lens-arch">
            {lang === 'es' ? 'ARQUITECTURA / MCP + LOCAL-FIRST' : 'ARCHITECTURE / MCP + LOCAL-FIRST'}
          </div>

          {/* Vector SVG Schematic */}
          <svg
            viewBox="0 0 640 400"
            className="w-full h-full block"
            role="img"
            aria-label={
              lang === 'es'
                ? 'Esquemático arquitectónico de gripm: IDE y agente de IA conectados por JSON-RPC stdio al daemon MCP, sincronizado por FS Watcher con el repositorio Git local y el Web Cockpit en puerto 4100'
                : 'Architectural schematic of gripm: IDE and AI agent connected via JSON-RPC stdio to the MCP daemon, synced via FS Watcher with the local Git repository and Web Cockpit on port 4100'
            }
          >
            <defs>
              <marker
                id="arch-arrow-end"
                viewBox="0 0 8 8"
                refX="7"
                refY="4"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M1 1.5L7 4L1 6.5" fill="none" stroke="var(--lens-arch)" strokeWidth="1.2" />
              </marker>
              <marker
                id="arch-arrow-start"
                viewBox="0 0 8 8"
                refX="1"
                refY="4"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M7 1.5L1 4L7 6.5" fill="none" stroke="var(--lens-arch)" strokeWidth="1.2" />
              </marker>
            </defs>

            {/* Orthogonal Connectors */}
            {/* Node 1 <-> Node 2 */}
            <line
              x1="266"
              y1="105"
              x2="374"
              y2="105"
              stroke="var(--lens-arch)"
              strokeWidth="1"
              markerStart="url(#arch-arrow-start)"
              markerEnd="url(#arch-arrow-end)"
            />
            <rect x="276" y="95" width="88" height="20" fill="var(--bg-blueprint)" />
            <text
              x="320"
              y="108"
              textAnchor="middle"
              fill="var(--lens-arch)"
              fontSize="9"
              fontFamily="var(--font-mono)"
            >
              JSON-RPC / stdio
            </text>

            {/* Node 2 -> Node 3 */}
            <path
              d="M489 144 V166 H320 V188"
              fill="none"
              stroke="var(--lens-arch)"
              strokeWidth="1"
              markerEnd="url(#arch-arrow-end)"
            />
            <rect x="358" y="156" width="104" height="18" fill="var(--bg-blueprint)" />
            <text
              x="410"
              y="168"
              textAnchor="middle"
              fill="var(--fg-muted)"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
            >
              tool calls / fs events
            </text>

            {/* Node 3 -> Node 4 & Node 5 */}
            <path
              d="M320 236 V258 H151 V282"
              fill="none"
              stroke="var(--lens-arch)"
              strokeWidth="1"
              markerEnd="url(#arch-arrow-end)"
            />
            <path
              d="M320 258 H489 V282"
              fill="none"
              stroke="var(--lens-arch)"
              strokeWidth="1"
              markerEnd="url(#arch-arrow-end)"
            />
            <rect x="172" y="248" width="90" height="18" fill="var(--bg-blueprint)" />
            <text
              x="217"
              y="260"
              textAnchor="middle"
              fill="var(--fg-muted)"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
            >
              read / write .md
            </text>
            <rect x="378" y="248" width="90" height="18" fill="var(--bg-blueprint)" />
            <text
              x="423"
              y="260"
              textAnchor="middle"
              fill="var(--fg-muted)"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
            >
              live state push
            </text>

            {/* Node 4 <-> Node 5 */}
            <line
              x1="266"
              y1="321"
              x2="374"
              y2="321"
              stroke="var(--lens-arch)"
              strokeWidth="1"
              strokeDasharray="3 3"
              markerStart="url(#arch-arrow-start)"
              markerEnd="url(#arch-arrow-end)"
            />
            <rect x="278" y="311" width="84" height="20" fill="var(--bg-blueprint)" />
            <text
              x="320"
              y="324"
              textAnchor="middle"
              fill="var(--lens-arch)"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
            >
              Markdown Sync
            </text>

            {/* Node 1: IDE / AI AGENT */}
            <g>
              <rect
                x="36"
                y="66"
                width="230"
                height="78"
                rx="0"
                fill="var(--bg-surface-1)"
                stroke="var(--border-blueprint)"
                strokeWidth="1"
              />
              <line x1="36" y1="66" x2="266" y2="66" stroke="var(--lens-arch)" strokeWidth="1.5" />
              <text
                x="50"
                y="88"
                fill="var(--fg-primary)"
                fontSize="11"
                fontWeight="600"
                fontFamily="var(--font-mono)"
              >
                IDE / AI AGENT
              </text>
              <text
                x="50"
                y="108"
                fill="var(--fg-secondary)"
                fontSize="9.5"
                fontFamily="var(--font-mono)"
              >
                Cursor · Claude · Antigravity
              </text>
              <text
                x="50"
                y="128"
                fill="var(--lens-arch)"
                fontSize="9"
                fontFamily="var(--font-mono)"
              >
                stdio client
              </text>
            </g>

            {/* Node 2: GRIPM CLI DAEMON */}
            <g>
              <rect
                x="374"
                y="66"
                width="230"
                height="78"
                rx="0"
                fill="var(--bg-surface-1)"
                stroke="var(--border-blueprint)"
                strokeWidth="1"
              />
              <line x1="374" y1="66" x2="604" y2="66" stroke="var(--lens-arch)" strokeWidth="1.5" />
              <text
                x="388"
                y="88"
                fill="var(--fg-primary)"
                fontSize="11"
                fontWeight="600"
                fontFamily="var(--font-mono)"
              >
                GRIPM CLI DAEMON
              </text>
              <text
                x="388"
                y="108"
                fill="var(--fg-secondary)"
                fontSize="9.5"
                fontFamily="var(--font-mono)"
              >
                MCP Server · Tool Router
              </text>
              <text
                x="388"
                y="128"
                fill="var(--lens-arch)"
                fontSize="9"
                fontFamily="var(--font-mono)"
              >
                JSON-RPC 2.0
              </text>
            </g>

            {/* Node 3: FS WATCHER + SYNC ENGINE */}
            <g>
              <rect
                x="150"
                y="188"
                width="340"
                height="48"
                rx="0"
                fill="var(--bg-surface-1)"
                stroke="var(--lens-arch)"
                strokeWidth="1"
              />
              <text
                x="320"
                y="210"
                textAnchor="middle"
                fill="var(--fg-primary)"
                fontSize="11"
                fontWeight="600"
                fontFamily="var(--font-mono)"
              >
                FS WATCHER + SYNC ENGINE
              </text>
              <text
                x="320"
                y="226"
                textAnchor="middle"
                fill="var(--fg-muted)"
                fontSize="9"
                fontFamily="var(--font-mono)"
              >
                Deterministic Event Bus · Local Filesystem
              </text>
            </g>

            {/* Node 4: LOCAL GIT REPO (.md) */}
            <g>
              <rect
                x="36"
                y="282"
                width="230"
                height="78"
                rx="0"
                fill="var(--bg-surface-1)"
                stroke="var(--border-blueprint)"
                strokeWidth="1"
              />
              <line x1="36" y1="282" x2="266" y2="282" stroke="var(--accent)" strokeWidth="1.5" />
              <text
                x="50"
                y="304"
                fill="var(--fg-primary)"
                fontSize="11"
                fontWeight="600"
                fontFamily="var(--font-mono)"
              >
                LOCAL GIT REPO (.md)
              </text>
              <text
                x="50"
                y="324"
                fill="var(--fg-secondary)"
                fontSize="9.5"
                fontFamily="var(--font-mono)"
              >
                backlog/tasks/*.md · Git Diff
              </text>
              <text
                x="50"
                y="344"
                fill="var(--accent)"
                fontSize="9"
                fontFamily="var(--font-mono)"
              >
                Zero Cloud DB
              </text>
            </g>

            {/* Node 5: WEB COCKPIT :4100 */}
            <g>
              <rect
                x="374"
                y="282"
                width="230"
                height="78"
                rx="0"
                fill="var(--bg-surface-1)"
                stroke="var(--border-blueprint)"
                strokeWidth="1"
              />
              <line x1="374" y1="282" x2="604" y2="282" stroke="var(--lens-arch)" strokeWidth="1.5" />
              <text
                x="388"
                y="304"
                fill="var(--fg-primary)"
                fontSize="11"
                fontWeight="600"
                fontFamily="var(--font-mono)"
              >
                WEB COCKPIT :4100
              </text>
              <text
                x="388"
                y="324"
                fill="var(--fg-secondary)"
                fontSize="9.5"
                fontFamily="var(--font-mono)"
              >
                React 18 · Vite · Local State
              </text>
              <text
                x="388"
                y="344"
                fill="var(--lens-arch)"
                fontSize="9"
                fontFamily="var(--font-mono)"
              >
                HTTP / Local Sync
              </text>
            </g>
          </svg>
        </div>

        {/* Top Layer (z-10): PRODUCT */}
        <div
          className={`absolute inset-0 z-10 bg-canvas overflow-hidden ${
            !isDragging ? 'transition-[clip-path] duration-200 ease-out' : ''
          }`}
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          {!imgError ? (
            <Image
              src="/images/projects/gripm-board.png"
              alt={
                lang === 'es'
                  ? 'Captura real en producción del tablero Kanban local-first de gripm'
                  : 'Live production screenshot of the gripm local-first Kanban workspace'
              }
              fill
              sizes="(max-width: 1024px) 100vw, 660px"
              className="object-cover object-top"
              priority
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full bg-surface-1 p-6 flex flex-col justify-center">
              <p className="font-mono text-[11px] uppercase tracking-wider text-lens-product mb-2">
                gripm · {gripmSystem.lifecycle[lang]}
              </p>
              <p className="text-sm text-ink-primary max-w-md leading-relaxed">
                {gripmSystem.productView[lang]}
              </p>
            </div>
          )}

          {/* Top-left opaque Product badge */}
          <div className="pointer-events-none absolute top-3 left-3 z-10 px-2 py-0.5 rounded-[2px] bg-canvas border border-hairline-strong font-mono text-[10px] uppercase tracking-wider text-lens-product">
            {lang === 'es' ? 'PRODUCTO / EN PRODUCCION' : 'PRODUCT / IN PRODUCTION'}
          </div>

          {/* Bottom-left metadata strip */}
          <div className="pointer-events-none absolute bottom-3 left-3 z-10 px-2.5 py-1 rounded-[2px] bg-canvas border border-hairline-strong font-mono text-[10px] sm:text-[11px] text-ink-secondary">
            Local-first · npx @gripm/board · &lt; 1 min setup
          </div>
        </div>

        {/* Divider Line (z-20) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 bottom-0 z-20 w-px bg-accent ${
            !isDragging ? 'transition-[left] duration-200 ease-out' : ''
          }`}
          style={{ left: `${split}%` }}
        />

        {/* Interactive Slider Handle (z-20) */}
        <div
          role="slider"
          tabIndex={0}
          aria-label={
            lang === 'es'
              ? 'Divisor interactivo entre vista de Producto y Arquitectura de gripm'
              : 'Interactive divider between Product and Architecture views of gripm'
          }
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={roundedSplit}
          aria-valuetext={
            lang === 'es'
              ? `${roundedSplit}% Producto, ${archPercent}% Arquitectura`
              : `${roundedSplit}% Product, ${archPercent}% Architecture`
          }
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          style={{ left: `${split}%`, touchAction: 'none' }}
          className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center cursor-ew-resize ${
            !isDragging ? 'transition-[left] duration-200 ease-out' : ''
          }`}
        >
          <span className="w-8 h-9 rounded-[2px] bg-canvas border border-accent text-ink-primary flex items-center justify-center">
            <SplitHandleIcon size={14} />
          </span>
        </div>
      </div>

      {/* Viewer Footer */}
      <div className="px-3.5 py-2.5 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p className="font-mono text-[11px] text-ink-secondary leading-snug">
          {footerDescription}
        </p>

        <a
          href="https://gripm.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[32px] font-mono text-[11px] text-accent hover:text-accent-hover transition-colors shrink-0 self-start sm:self-auto cursor-pointer"
        >
          <span>gripm.vercel.app</span>
          <ArrowUpRightIcon size={13} />
        </a>
      </div>
    </div>
  )
}
