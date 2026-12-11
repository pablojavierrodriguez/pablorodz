'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useLens, type Lens } from '@/lib/lens-context'
import { TOPOLOGIES, type ArchitectureNode } from '@/lib/system-topologies'
import { ArrowUpRightIcon, DiagramIcon, PlayIcon } from '@/components/icons'
import { MiniPipelinePreview } from '@/components/topology/topology-parts'
import { TopologyFullscreenModal } from '@/components/topology/topology-fullscreen-modal'

export function SystemTopologyViewer({
  systemId,
  rawTopology,
  lang,
  lens: propLens,
}: {
  systemId: string
  rawTopology: string
  lang: 'es' | 'en'
  lens?: Lens
}) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [viewMode, setViewMode] = useState<'visual' | 'raw'>('visual')
  const [copied, setCopied] = useState(false)
  const [zoomLevel, setZoomLevel] = useState<number>(1.0)
  const [inspectedNode, setInspectedNode] = useState<ArchitectureNode | null>(null)
  const [traceStatus, setTraceStatus] = useState<'idle' | 'running' | 'paused' | 'completed'>('idle')
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(-1)
  const [chaosMode, setChaosMode] = useState<boolean>(false)
  const [failedNodeIds, setFailedNodeIds] = useState<string[]>([])
  const traceTimerRef = useRef<NodeJS.Timeout | null>(null)

  const { lens: contextLens } = useLens()
  const effectiveLens: Lens = propLens ?? contextLens ?? 'arch'

  const structured = TOPOLOGIES[systemId]
  const traceSteps = structured?.traceSteps ?? []

  const stopTraceTimer = useCallback(() => {
    if (traceTimerRef.current) {
      clearInterval(traceTimerRef.current)
      traceTimerRef.current = null
    }
  }, [])

  useEffect(() => {
    return () => stopTraceTimer()
  }, [stopTraceTimer])

  const [prevSysId, setPrevSysId] = useState(systemId)
  if (prevSysId !== systemId) {
    setPrevSysId(systemId)
    setTraceStatus('idle')
    setCurrentStepIndex(-1)
    setFailedNodeIds([])
  }

  useEffect(() => {
    stopTraceTimer()
  }, [systemId, stopTraceTimer])

  const getAllNodes = useCallback((): ArchitectureNode[] => {
    if (!structured) return []
    const list = [...structured.nodes]
    if (structured.bifurcation) {
      for (const branch of structured.bifurcation.branches) {
        list.push(branch.node)
      }
    }
    return list
  }, [structured])

  const handleCanvasWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault()
      const delta = e.deltaY < 0 ? 0.1 : -0.1
      setZoomLevel((prev) => Math.min(1.5, Math.max(0.7, parseFloat((prev + delta).toFixed(2)))))
    }
  }

  const handleStartTrace = () => {
    if (traceSteps.length === 0) return
    stopTraceTimer()
    setTraceStatus('running')

    const nextStep =
      currentStepIndex < 0 || currentStepIndex >= traceSteps.length - 1 ? 0 : currentStepIndex + 1
    setCurrentStepIndex(nextStep)

    traceTimerRef.current = setInterval(() => {
      setCurrentStepIndex((prev) => {
        const next = prev + 1
        if (next >= traceSteps.length) {
          stopTraceTimer()
          setTraceStatus('completed')
          return prev
        }
        return next
      })
    }, 1300)
  }

  const handlePauseTrace = () => {
    stopTraceTimer()
    setTraceStatus('paused')
  }

  const handleResetTrace = () => {
    stopTraceTimer()
    setTraceStatus('idle')
    setCurrentStepIndex(-1)
  }

  const handleToggleFault = (nodeId: string) => {
    setFailedNodeIds((prev) =>
      prev.includes(nodeId) ? prev.filter((id) => id !== nodeId) : [...prev, nodeId]
    )
  }

  const handleToggleChaosMode = () => {
    setChaosMode((prev) => {
      if (prev) setFailedNodeIds([])
      return !prev
    })
  }

  useEffect(() => {
    if (!isModalOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalOverflow
    }
  }, [isModalOpen])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawTopology)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const currentStepDef =
    currentStepIndex >= 0 && currentStepIndex < traceSteps.length
      ? traceSteps[currentStepIndex]
      : null
  const activeTraversedNodeIds = currentStepDef
    ? Array.isArray(currentStepDef.nodeId)
      ? currentStepDef.nodeId
      : [currentStepDef.nodeId]
    : []

  const activeTelemetryLogs = traceSteps.slice(0, currentStepIndex + 1)
  const failedNodes = getAllNodes().filter((n) => failedNodeIds.includes(n.id))

  return (
    <>
      <div className="rounded-none border border-hairline bg-canvas p-3.5 space-y-3">
        {structured && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-3 py-2 bg-surface-1 border border-hairline text-[10px] font-mono">
            <div className="text-ink-muted">
              <span>PATTERN: </span>
              <span className="text-ink-primary font-medium">{structured.pattern[lang]}</span>
            </div>
            <div className="text-ink-muted">
              <span>BOUNDARY: </span>
              <span className="text-lens-product font-medium">{structured.boundary[lang]}</span>
            </div>
            <div className="text-ink-muted">
              <span>LATENCY: </span>
              <span className="text-lens-arch font-medium">{structured.latency[lang]}</span>
            </div>
          </div>
        )}

        <MiniPipelinePreview systemId={systemId} />

        <div className="flex flex-col sm:flex-row items-center gap-2">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex-1 w-full min-h-[44px] py-2 px-3 rounded-[2px] border border-accent-border bg-accent-subtle hover:bg-surface-2 text-ink-primary text-xs font-mono font-medium transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            <DiagramIcon size={14} className="text-accent shrink-0" />
            <span>
              {lang === 'es'
                ? 'Inspeccionar Blueprint & Simulación'
                : 'Inspect Blueprint & Simulation'}
            </span>
            <ArrowUpRightIcon size={13} className="text-accent shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => {
              setIsModalOpen(true)
              setTimeout(() => handleStartTrace(), 250)
            }}
            className="w-full sm:w-auto min-h-[44px] py-2 px-3.5 rounded-[2px] border border-hairline-strong bg-surface-1 hover:bg-surface-2 text-ink-primary text-xs font-mono font-medium transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            title={
              lang === 'es'
                ? 'Abrir e iniciar simulador de paquetes'
                : 'Open and start packet simulator'
            }
          >
            <PlayIcon size={13} className="text-lens-arch shrink-0" />
            <span>Packet Trace</span>
          </button>
        </div>
      </div>

      {isModalOpen && (
        <TopologyFullscreenModal
          systemId={systemId}
          rawTopology={rawTopology}
          lang={lang}
          effectiveLens={effectiveLens}
          structured={structured}
          viewMode={viewMode}
          setViewMode={setViewMode}
          copied={copied}
          onCopy={handleCopy}
          zoomLevel={zoomLevel}
          setZoomLevel={setZoomLevel}
          onCanvasWheel={handleCanvasWheel}
          traceStatus={traceStatus}
          currentStepIndex={currentStepIndex}
          traceSteps={traceSteps}
          activeTraversedNodeIds={activeTraversedNodeIds}
          activeTelemetryLogs={activeTelemetryLogs}
          onStartTrace={handleStartTrace}
          onPauseTrace={handlePauseTrace}
          onResetTrace={handleResetTrace}
          chaosMode={chaosMode}
          onToggleChaosMode={handleToggleChaosMode}
          failedNodeIds={failedNodeIds}
          failedNodes={failedNodes}
          onToggleFault={handleToggleFault}
          onRestoreAllNodes={() => setFailedNodeIds([])}
          inspectedNode={inspectedNode}
          setInspectedNode={setInspectedNode}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  )
}
