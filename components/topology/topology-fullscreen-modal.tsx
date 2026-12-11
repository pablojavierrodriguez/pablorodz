'use client'

import type { Lens } from '@/lib/lens-context'
import {
  CATEGORY_STYLES,
  type ArchitectureNode,
  type SystemArchitecture,
  type TraceStepDefinition,
} from '@/lib/system-topologies'
import {
  AlertTriangleIcon,
  BoltIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  PauseIcon,
  PlayIcon,
  ResetIcon,
  ShieldIcon,
} from '@/components/icons'
import { Connector, NodeCard, NodeInspectorModal } from '@/components/topology/topology-parts'

interface TopologyFullscreenModalProps {
  systemId: string
  rawTopology: string
  lang: 'es' | 'en'
  effectiveLens: Lens
  structured?: SystemArchitecture
  viewMode: 'visual' | 'raw'
  setViewMode: (mode: 'visual' | 'raw') => void
  copied: boolean
  onCopy: () => void
  zoomLevel: number
  setZoomLevel: React.Dispatch<React.SetStateAction<number>>
  onCanvasWheel: (e: React.WheelEvent<HTMLDivElement>) => void
  traceStatus: 'idle' | 'running' | 'paused' | 'completed'
  currentStepIndex: number
  traceSteps: TraceStepDefinition[]
  activeTraversedNodeIds: string[]
  activeTelemetryLogs: TraceStepDefinition[]
  onStartTrace: () => void
  onPauseTrace: () => void
  onResetTrace: () => void
  chaosMode: boolean
  onToggleChaosMode: () => void
  failedNodeIds: string[]
  failedNodes: ArchitectureNode[]
  onToggleFault: (nodeId: string) => void
  onRestoreAllNodes: () => void
  inspectedNode: ArchitectureNode | null
  setInspectedNode: (node: ArchitectureNode | null) => void
  onClose: () => void
}

export function TopologyFullscreenModal({
  systemId,
  rawTopology,
  lang,
  effectiveLens,
  structured,
  viewMode,
  setViewMode,
  copied,
  onCopy,
  zoomLevel,
  setZoomLevel,
  onCanvasWheel,
  traceStatus,
  currentStepIndex,
  traceSteps,
  activeTraversedNodeIds,
  activeTelemetryLogs,
  onStartTrace,
  onPauseTrace,
  onResetTrace,
  chaosMode,
  onToggleChaosMode,
  failedNodeIds,
  failedNodes,
  onToggleFault,
  onRestoreAllNodes,
  inspectedNode,
  setInspectedNode,
  onClose,
}: TopologyFullscreenModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-canvas/85"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-surface-1 border border-hairline-strong rounded-none shadow-[var(--shadow-overlay)] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-hairline bg-surface-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
          <div>
            {structured && (
              <h3 className="text-base sm:text-lg font-semibold text-ink-primary tracking-tight font-mono">
                {structured.title[lang]}
              </h3>
            )}
            {structured && (
              <p className="text-xs text-ink-secondary mt-1 max-w-xl">
                {structured.description[lang]}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <div className="flex items-center gap-1 p-0.5 rounded-[2px] border border-hairline bg-canvas">
              <button
                type="button"
                onClick={() => setViewMode('visual')}
                className={`min-h-[44px] sm:min-h-[32px] px-3 py-1 rounded-[2px] text-xs font-mono transition-colors cursor-pointer ${
                  viewMode === 'visual'
                    ? 'bg-inverse text-ink-inverse font-medium'
                    : 'text-ink-muted hover:text-ink-primary'
                }`}
              >
                {lang === 'es' ? 'Esquema Visual' : 'Visual Blueprint'}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('raw')}
                className={`min-h-[44px] sm:min-h-[32px] px-3 py-1 rounded-[2px] text-xs font-mono transition-colors cursor-pointer ${
                  viewMode === 'raw'
                    ? 'bg-inverse text-ink-inverse font-medium'
                    : 'text-ink-muted hover:text-ink-primary'
                }`}
              >
                Terminal RAW
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-[34px] sm:min-h-[34px] rounded-[2px] border border-hairline hover:border-hairline-strong bg-canvas text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer"
              title={lang === 'es' ? 'Cerrar (Esc)' : 'Close (Esc)'}
              aria-label={lang === 'es' ? 'Cerrar modal' : 'Close modal'}
            >
              <CloseIcon size={16} />
            </button>
          </div>
        </div>

        {/* Control Deck */}
        {viewMode === 'visual' && structured && (
          <div className="px-4 py-2.5 bg-canvas border-b border-hairline flex flex-wrap items-center justify-between gap-3 text-xs font-mono shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              {traceStatus === 'running' ? (
                <button
                  type="button"
                  onClick={onPauseTrace}
                  className="min-h-[44px] sm:min-h-[34px] px-3 py-1.5 rounded-[2px] bg-status-warn-subtle text-status-warn border border-status-warn font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <PauseIcon size={13} />
                  <span>{lang === 'es' ? 'Pausar Trace' : 'Pause Trace'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onStartTrace}
                  className="min-h-[44px] sm:min-h-[34px] px-3 py-1.5 rounded-[2px] bg-accent hover:bg-accent-hover text-ink-inverse font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <PlayIcon size={13} />
                  <span>
                    {traceStatus === 'paused'
                      ? lang === 'es'
                        ? 'Continuar Trace'
                        : 'Resume Trace'
                      : 'Run Packet Trace'}
                  </span>
                </button>
              )}

              {(traceStatus !== 'idle' || currentStepIndex >= 0) && (
                <button
                  type="button"
                  onClick={onResetTrace}
                  className="min-h-[44px] sm:min-h-[34px] px-2.5 py-1.5 rounded-[2px] border border-hairline bg-surface-1 text-ink-secondary hover:text-ink-primary hover:bg-surface-2 transition-colors cursor-pointer flex items-center gap-1.5"
                  title={lang === 'es' ? 'Reiniciar simulación' : 'Reset simulation'}
                >
                  <ResetIcon size={13} />
                  <span className="hidden sm:inline">{lang === 'es' ? 'Reiniciar' : 'Reset'}</span>
                </button>
              )}

              {traceStatus === 'running' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-surface-1 text-accent border border-accent-border text-[11px] tabular-nums">
                  <span className="w-1.5 h-1.5 rounded-none bg-accent" />
                  <span>
                    {lang === 'es'
                      ? `Paso ${currentStepIndex + 1}/${traceSteps.length}`
                      : `Step ${currentStepIndex + 1}/${traceSteps.length}`}
                  </span>
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onToggleChaosMode}
                className={`min-h-[44px] sm:min-h-[34px] px-3 py-1.5 rounded-[2px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer border ${
                  chaosMode
                    ? 'bg-status-danger-subtle border-status-danger text-status-danger'
                    : 'bg-surface-1 border-hairline text-ink-secondary hover:text-ink-primary hover:border-hairline-strong'
                }`}
              >
                <BoltIcon size={13} />
                <span>
                  {chaosMode
                    ? lang === 'es'
                      ? 'Chaos Activo'
                      : 'Chaos Active'
                    : lang === 'es'
                      ? 'Chaos Mode'
                      : 'Fault Injection'}
                </span>
              </button>

              {chaosMode && failedNodeIds.length > 0 && (
                <button
                  type="button"
                  onClick={onRestoreAllNodes}
                  className="min-h-[44px] sm:min-h-[34px] px-2.5 py-1.5 rounded-[2px] border border-lens-product bg-lens-product-subtle text-lens-product text-[11px] font-medium transition-colors cursor-pointer flex items-center gap-1"
                >
                  <CheckIcon size={12} />
                  <span>{lang === 'es' ? 'Restaurar Nodos' : 'Restore All'}</span>
                </button>
              )}

              <div className="flex items-center gap-0.5 p-0.5 rounded-[2px] border border-hairline bg-surface-1">
                <button
                  type="button"
                  onClick={() =>
                    setZoomLevel((prev) => Math.max(0.7, parseFloat((prev - 0.1).toFixed(2))))
                  }
                  disabled={zoomLevel <= 0.7}
                  className="min-w-[36px] min-h-[36px] sm:min-w-[28px] sm:min-h-[28px] rounded-[2px] text-xs font-mono text-ink-secondary hover:text-ink-primary disabled:opacity-30 cursor-pointer"
                  title={lang === 'es' ? 'Alejar zoom (-10%)' : 'Zoom Out (-10%)'}
                >
                  -
                </button>
                <button
                  type="button"
                  onClick={() => setZoomLevel(1.0)}
                  className="px-2 min-h-[36px] sm:min-h-[28px] rounded-[2px] text-[10px] font-mono text-ink-primary tabular-nums cursor-pointer"
                  title={lang === 'es' ? 'Restablecer zoom a 100%' : 'Reset zoom to 100%'}
                >
                  {Math.round(zoomLevel * 100)}%
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setZoomLevel((prev) => Math.min(1.5, parseFloat((prev + 0.1).toFixed(2))))
                  }
                  disabled={zoomLevel >= 1.5}
                  className="min-w-[36px] min-h-[36px] sm:min-w-[28px] sm:min-h-[28px] rounded-[2px] text-xs font-mono text-ink-secondary hover:text-ink-primary disabled:opacity-30 cursor-pointer"
                  title={lang === 'es' ? 'Acercar zoom (+10%)' : 'Zoom In (+10%)'}
                >
                  +
                </button>
              </div>

              <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-[2px] border border-hairline bg-surface-1 text-[10px] font-mono text-ink-secondary">
                <span
                  className={`w-1.5 h-1.5 rounded-none ${
                    effectiveLens === 'product' ? 'bg-lens-product' : 'bg-lens-arch'
                  }`}
                />
                <span>
                  {effectiveLens === 'product'
                    ? lang === 'es'
                      ? 'Producto'
                      : 'Product'
                    : lang === 'es'
                      ? 'Arquitectura'
                      : 'Arch'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Attributes Strip */}
        {structured && (
          <div className="px-4 py-2 bg-surface-1 border-b border-hairline grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] font-mono shrink-0">
            <div className="flex items-center gap-1.5 text-ink-muted">
              <span>PATTERN:</span>
              <span className="text-ink-primary truncate">{structured.pattern[lang]}</span>
            </div>
            <div className="flex items-center gap-1.5 text-ink-muted">
              <span>BOUNDARY:</span>
              <span className="text-lens-product truncate">{structured.boundary[lang]}</span>
            </div>
            <div className="flex items-center gap-1.5 text-ink-muted">
              <span>LATENCY:</span>
              <span className="text-lens-arch truncate">{structured.latency[lang]}</span>
            </div>
          </div>
        )}

        {/* Body Canvas (Flat matte, zero dot-grid) */}
        <div
          onWheel={onCanvasWheel}
          className="p-4 sm:p-6 bg-canvas overflow-y-auto flex-1 space-y-5"
        >
          {viewMode === 'visual' && structured ? (
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-none bg-surface-1 border border-hairline text-[11px] font-mono text-ink-muted">
                <span>
                  {lang === 'es'
                    ? `Zoom: ${Math.round(zoomLevel * 100)}% (Ctrl + Rueda)`
                    : `Zoom: ${Math.round(zoomLevel * 100)}% (Ctrl + Scroll)`}
                </span>
                <span className="text-[10px]">
                  {lang === 'es'
                    ? 'Click en nodos para inspeccionar contratos'
                    : 'Click nodes to inspect contracts'}
                </span>
              </div>

              {chaosMode && (
                <div className="mb-4 p-3 rounded-none border border-status-warn bg-status-warn-subtle text-xs font-mono flex items-start gap-2.5">
                  <BoltIcon size={15} className="text-status-warn shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-semibold text-status-warn">
                      {lang === 'es'
                        ? 'Chaos Testing / Inyección de Fallos Activa'
                        : 'Chaos Testing / Fault Injection Mode Active'}
                    </p>
                    <p className="text-[11px] text-ink-primary mt-0.5">
                      {lang === 'es'
                        ? 'Hacé click en cualquier nodo para simular una caída o conexión cortada y observar el protocolo de resiliencia.'
                        : 'Click any topology node to simulate failure or severed connection and observe the resilience fallback protocol.'}
                    </p>
                  </div>
                </div>
              )}

              {failedNodes.length > 0 && (
                <div className="mb-4 p-4 rounded-none border border-status-danger bg-status-danger-subtle text-xs font-mono space-y-2">
                  <div className="flex items-center justify-between border-b border-hairline pb-2 gap-2">
                    <div className="flex items-center gap-2">
                      <ShieldIcon size={15} className="text-status-danger shrink-0" />
                      <span className="font-semibold text-status-danger uppercase tracking-wider text-[11px]">
                        {lang === 'es'
                          ? 'Protocolo de Resiliencia Activado'
                          : 'Resilience Fallback Protocol Engaged'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={onRestoreAllNodes}
                      className="min-h-[36px] sm:min-h-0 px-2.5 py-1 rounded-[2px] bg-surface-1 text-lens-product border border-lens-product text-[10px] font-medium cursor-pointer"
                    >
                      {lang === 'es' ? 'Restaurar Todo' : 'Restore All'}
                    </button>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    {failedNodes.map((fn) => (
                      <div key={fn.id} className="flex items-start gap-2 text-ink-primary">
                        <AlertTriangleIcon size={13} className="text-status-danger shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <span className="font-semibold mr-1.5">[{fn.title}]:</span>
                          <span className="text-ink-secondary">
                            {fn.resilienceFallback
                              ? fn.resilienceFallback[lang]
                              : lang === 'es'
                                ? 'Aislamiento de fallo activo. Circuit breaker activado para prevenir cascada.'
                                : 'Fault isolated. Circuit breaker tripped to prevent cascade.'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div
                className="origin-top transition-transform duration-150"
                style={{ transform: `scale(${zoomLevel})` }}
              >
                {structured.layout === 'pipeline' ? (
                  <div className="max-w-2xl mx-auto space-y-1">
                    {structured.nodes.map((node) => {
                      const isTraversed = activeTraversedNodeIds.includes(node.id)
                      const isFailed = failedNodeIds.includes(node.id)
                      return (
                        <div key={node.id}>
                          <NodeCard
                            node={node}
                            lang={lang}
                            lens={effectiveLens}
                            isTraversed={isTraversed}
                            isFailed={isFailed}
                            chaosMode={chaosMode}
                            onNodeClick={() => onToggleFault(node.id)}
                            onInspectNode={(n) => setInspectedNode(n)}
                          />
                          {node.contractToNext && (
                            <Connector
                              contract={node.contractToNext}
                              isTransmitting={isTraversed}
                              isSevered={isFailed}
                            />
                          )}
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <div className="max-w-2xl mx-auto space-y-1">
                    <NodeCard
                      node={structured.nodes[0]}
                      lang={lang}
                      lens={effectiveLens}
                      isTraversed={activeTraversedNodeIds.includes(structured.nodes[0].id)}
                      isFailed={failedNodeIds.includes(structured.nodes[0].id)}
                      chaosMode={chaosMode}
                      onNodeClick={() => onToggleFault(structured.nodes[0].id)}
                      onInspectNode={(n) => setInspectedNode(n)}
                    />

                    {structured.nodes[0].contractToNext && (
                      <Connector
                        contract={structured.nodes[0].contractToNext}
                        isTransmitting={
                          activeTraversedNodeIds.includes(structured.nodes[0].id) ||
                          activeTraversedNodeIds.includes(structured.nodes[1].id)
                        }
                        isSevered={
                          failedNodeIds.includes(structured.nodes[0].id) ||
                          failedNodeIds.includes(structured.nodes[1].id)
                        }
                      />
                    )}

                    <NodeCard
                      node={structured.nodes[1]}
                      lang={lang}
                      lens={effectiveLens}
                      isTraversed={activeTraversedNodeIds.includes(structured.nodes[1].id)}
                      isFailed={failedNodeIds.includes(structured.nodes[1].id)}
                      chaosMode={chaosMode}
                      onNodeClick={() => onToggleFault(structured.nodes[1].id)}
                      onInspectNode={(n) => setInspectedNode(n)}
                    />

                    <div className="flex flex-col items-center justify-center py-2 px-1 relative my-0.5">
                      <div
                        className={`w-px h-5 ${
                          failedNodeIds.includes(structured.nodes[1].id)
                            ? 'bg-status-danger'
                            : 'bg-hairline-strong'
                        }`}
                      />
                      <div className="my-1 px-3 py-1 rounded-[2px] bg-surface-1 border border-hairline text-ink-secondary text-[10px] font-mono flex items-center gap-1.5">
                        <span className="text-accent font-semibold">⇄</span>
                        <span>
                          {lang === 'es'
                            ? 'Bifurcación de Estados Concurrente'
                            : 'Concurrent State Bifurcation'}
                        </span>
                      </div>
                      <div
                        className={`w-px h-5 ${
                          failedNodeIds.includes(structured.nodes[1].id)
                            ? 'bg-status-danger'
                            : 'bg-hairline-strong'
                        }`}
                      />
                    </div>

                    {structured.bifurcation && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        {structured.bifurcation.branches.map((b) => {
                          const isBranchTraversed = activeTraversedNodeIds.includes(b.node.id)
                          const isBranchFailed = failedNodeIds.includes(b.node.id)
                          return (
                            <div key={b.node.id} className="space-y-2">
                              <div
                                className={`px-2.5 py-1 rounded-[2px] text-[10px] font-mono text-center truncate border ${
                                  isBranchFailed
                                    ? 'bg-status-danger-subtle border-status-danger text-status-danger'
                                    : isBranchTraversed
                                      ? 'bg-accent-subtle border-accent-border text-ink-primary font-medium'
                                      : 'bg-surface-1 border-hairline text-ink-muted'
                                }`}
                              >
                                {b.contract}
                              </div>
                              <NodeCard
                                node={b.node}
                                lang={lang}
                                lens={effectiveLens}
                                isTraversed={isBranchTraversed}
                                isFailed={isBranchFailed}
                                chaosMode={chaosMode}
                                onNodeClick={() => onToggleFault(b.node.id)}
                                onInspectNode={(n) => setInspectedNode(n)}
                              />
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Trace Telemetry Log Bar */}
              <div className="mt-8 border border-hairline rounded-none bg-surface-1 p-3.5 font-mono text-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-hairline pb-2.5 mb-2.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-none ${
                        traceStatus === 'running'
                          ? 'bg-accent'
                          : traceStatus === 'completed'
                            ? 'bg-lens-product'
                            : 'bg-ink-muted'
                      }`}
                    />
                    <span className="text-[11px] font-semibold text-ink-primary uppercase tracking-wider">
                      {lang === 'es'
                        ? 'Telemetría de Tráfico (Trace Telemetry)'
                        : 'Live Trace Telemetry Stream'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-[10px] text-ink-muted tabular-nums">
                    {currentStepIndex >= 0 && (
                      <span>
                        {lang === 'es' ? 'Latencia acumulada:' : 'Accumulated latency:'}{' '}
                        <span className="text-accent font-semibold">
                          {traceSteps[currentStepIndex]?.timeOffset ?? '+0ms'}
                        </span>
                      </span>
                    )}
                    <span className="text-hairline-strong hidden sm:inline">·</span>
                    <span>
                      {traceStatus === 'running'
                        ? lang === 'es'
                          ? 'Transfiriendo paquetes...'
                          : 'Streaming packets...'
                        : traceStatus === 'completed'
                          ? lang === 'es'
                            ? 'Trace completado (0 paquetes perdidos)'
                            : 'Trace completed (0 packets dropped)'
                          : lang === 'es'
                            ? 'Listo para simular'
                            : 'Ready to simulate'}
                    </span>
                  </div>
                </div>

                {activeTelemetryLogs.length === 0 ? (
                  <div className="py-3 text-center text-ink-muted text-[11px]">
                    {lang === 'es'
                      ? 'Presioná "Run Packet Trace" para despachar una secuencia de eventos y visualizar latencias paso a paso.'
                      : 'Press "Run Packet Trace" to dispatch event telemetry sequence and inspect step micro-latencies.'}
                  </div>
                ) : (
                  <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                    {activeTelemetryLogs.map((log) => {
                      const isCurrent = log.step === currentStepIndex
                      const catBadge = CATEGORY_STYLES[log.category].badge
                      return (
                        <div
                          key={log.step}
                          className={`p-2 rounded-none border text-[11px] flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                            isCurrent
                              ? 'bg-surface-2 border-accent-border text-ink-primary'
                              : 'bg-canvas border-hairline text-ink-secondary'
                          }`}
                        >
                          <div className="flex items-start sm:items-center gap-2 min-w-0">
                            <span className="font-semibold text-accent shrink-0 tabular-nums">
                              [{log.timeOffset}]
                            </span>
                            <span className={`px-1.5 py-0.5 rounded-[2px] text-[9px] border shrink-0 ${catBadge}`}>
                              {log.action[lang]}
                            </span>
                            <span className="text-ink-secondary truncate">{log.detail[lang]}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] shrink-0">
                            <span className="text-lens-product">ACK 200</span>
                            {isCurrent && <span className="w-1.5 h-1.5 rounded-none bg-accent" />}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Legend */}
              <div className="mt-6 pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3 text-[10px] font-mono text-ink-muted">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-none bg-lens-arch" />
                    {lang === 'es' ? 'Superficie / Cliente' : 'Client Surface'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-none bg-accent" />
                    {lang === 'es' ? 'Motor & Gateway' : 'Core Engine'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-none bg-status-warn" />
                    {lang === 'es' ? 'Compuerta / Seguridad' : 'Gate & Security'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-none bg-lens-product" />
                    {lang === 'es' ? 'Persistencia Soberana' : 'Sovereign Storage'}
                  </span>
                </div>
                <span>
                  {lang === 'es' ? 'Contratos estáticos verificables' : 'Verifiable static contracts'}
                </span>
              </div>
            </div>
          ) : (
            <div className="rounded-none overflow-hidden border border-hairline bg-surface-1">
              <div className="px-3 py-2 bg-canvas border-b border-hairline flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-ink-muted">
                  {systemId}-topology.spec
                </span>
                <button
                  type="button"
                  onClick={onCopy}
                  className="min-h-[36px] sm:min-h-0 px-2.5 py-1 rounded-[2px] bg-surface-1 border border-hairline hover:border-hairline-strong text-ink-secondary hover:text-ink-primary font-mono text-[10px] transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  {copied ? (
                    <>
                      <CheckIcon size={12} className="text-lens-product" />
                      <span>{lang === 'es' ? 'Copiado' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon size={12} />
                      <span>{lang === 'es' ? 'Copiar Spec' : 'Copy Spec'}</span>
                    </>
                  )}
                </button>
              </div>
              <div className="p-4 overflow-x-auto bg-canvas">
                <pre className="font-mono text-xs text-ink-primary whitespace-pre leading-relaxed select-all">
                  {rawTopology}
                </pre>
              </div>
              <div className="px-3 py-1.5 bg-surface-1 border-t border-hairline text-[10px] font-mono text-ink-muted text-right">
                {lang === 'es'
                  ? 'Representación canónica del sistema'
                  : 'Canonical system representation'}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-4 py-3 bg-surface-1 border-t border-hairline flex items-center justify-between text-xs font-mono text-ink-muted shrink-0">
          <span className="hidden sm:inline">
            {lang === 'es'
              ? 'Presioná Esc o hacé click afuera para cerrar'
              : 'Press Esc or click outside to close'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] sm:min-h-[34px] px-4 py-1.5 rounded-[2px] bg-surface-2 border border-hairline-strong hover:border-accent-border text-ink-primary font-medium transition-colors ml-auto cursor-pointer"
          >
            {lang === 'es' ? 'Cerrar' : 'Close'}
          </button>
        </div>
      </div>

      {inspectedNode && (
        <NodeInspectorModal
          node={inspectedNode}
          lang={lang}
          lens={effectiveLens}
          onClose={() => setInspectedNode(null)}
        />
      )}
    </div>
  )
}
