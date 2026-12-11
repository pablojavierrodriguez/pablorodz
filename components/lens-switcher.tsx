'use client'

import { useState } from 'react'
import { useLens, type Lens } from '@/lib/lens-context'
import { useLanguage } from '@/lib/language-context'

interface LensSwitcherProps {
  className?: string
  compact?: boolean
}

export function LensSwitcher({ className = '', compact = false }: LensSwitcherProps) {
  const { lens, setLens, toggleLens } = useLens()
  const { lang } = useLanguage()
  const [hoveredLens, setHoveredLens] = useState<Lens | null>(null)

  const tooltips = {
    product: {
      es: 'Perspectiva de Producto: Visión PM, impacto en negocio y problemas resueltos',
      en: 'Product Perspective: PM view, business impact & problems solved',
    },
    arch: {
      es: 'Perspectiva de Arquitectura: Protocolos, contratos, resiliencia y esquemas técnicos',
      en: 'Architecture Perspective: Protocols, contracts, resilience & technical schemas',
    },
  }

  const labels = {
    product: {
      es: compact ? 'Prod' : 'Producto',
      en: compact ? 'PM' : 'Product',
    },
    arch: {
      es: compact ? 'Arq' : 'Arquitectura',
      en: compact ? 'Arch' : 'Architecture',
    },
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      toggleLens()
    } else if (e.key === '1') {
      e.preventDefault()
      setLens('product')
    } else if (e.key === '2') {
      e.preventDefault()
      setLens('arch')
    }
  }

  const currentHover = hoveredLens || lens

  return (
    <div
      className={`relative flex-col items-center group/switcher ${
        className.includes('hidden') ? className : `inline-flex ${className}`
      }`}
    >
      <div
        role="radiogroup"
        aria-label={
          lang === 'es'
            ? 'Selector de perspectiva: Producto o Arquitectura'
            : 'Lens Selector: Product or Architecture'
        }
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="relative inline-flex items-center p-0.5 rounded-[2px] bg-canvas border border-hairline select-none"
      >
        <button
          type="button"
          role="radio"
          aria-checked={lens === 'product'}
          onClick={() => setLens('product')}
          onMouseEnter={() => setHoveredLens('product')}
          onMouseLeave={() => setHoveredLens(null)}
          className={`inline-flex items-center gap-1.5 min-h-[36px] sm:min-h-0 px-2 sm:px-2.5 py-1 rounded-[2px] text-[11px] sm:text-xs font-mono transition-colors cursor-pointer border ${
            lens === 'product'
              ? 'bg-lens-product-subtle text-ink-primary font-medium border-lens-product'
              : 'text-ink-muted hover:text-ink-primary border-transparent'
          }`}
          title={tooltips.product[lang]}
        >
          <span
            className={`w-1.5 h-1.5 rounded-none shrink-0 ${
              lens === 'product' ? 'bg-lens-product' : 'bg-ink-muted'
            }`}
          />
          <span className="sm:hidden">
            {compact ? labels.product[lang] : lang === 'es' ? 'Prod' : 'PM'}
          </span>
          <span className="hidden sm:inline">{labels.product[lang]}</span>
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={lens === 'arch'}
          onClick={() => setLens('arch')}
          onMouseEnter={() => setHoveredLens('arch')}
          onMouseLeave={() => setHoveredLens(null)}
          className={`inline-flex items-center gap-1.5 min-h-[36px] sm:min-h-0 px-2 sm:px-2.5 py-1 rounded-[2px] text-[11px] sm:text-xs font-mono transition-colors cursor-pointer border ${
            lens === 'arch'
              ? 'bg-lens-arch-subtle text-ink-primary font-medium border-lens-arch'
              : 'text-ink-muted hover:text-ink-primary border-transparent'
          }`}
          title={tooltips.arch[lang]}
        >
          <span
            className={`w-1.5 h-1.5 rounded-none shrink-0 ${
              lens === 'arch' ? 'bg-lens-arch' : 'bg-ink-muted'
            }`}
          />
          <span className="sm:hidden">
            {compact ? labels.arch[lang] : lang === 'es' ? 'Arq' : 'Arch'}
          </span>
          <span className="hidden sm:inline">{labels.arch[lang]}</span>
        </button>
      </div>

      <div
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover/switcher:opacity-100 transition-opacity duration-150 z-50 whitespace-nowrap hidden sm:block"
      >
        <div className="px-2.5 py-1 rounded-none bg-surface-2 border border-hairline-strong text-[11px] font-sans text-ink-secondary shadow-[var(--shadow-overlay)] flex items-center gap-1.5">
          <span
            className={`w-1.5 h-1.5 rounded-none ${
              currentHover === 'product' ? 'bg-lens-product' : 'bg-lens-arch'
            }`}
          />
          <span>{tooltips[currentHover][lang]}</span>
        </div>
      </div>
    </div>
  )
}
