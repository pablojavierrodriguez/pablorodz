'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/lib/language-context'
import { useLens, type Lens } from '@/lib/lens-context'
import { t } from '@/lib/translations'
import { systems, type SystemProject } from '@/lib/content'
import { useLiveStats, type ProjectLiveStats } from '@/lib/use-live-stats'
import { SystemTopologyViewer } from '@/components/system-topology-viewer'
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
  GitHubIcon,
  MailIcon,
  StarIcon,
} from '@/components/icons'

const statusColors: Record<string, string> = {
  production: 'text-lens-product bg-lens-product-subtle border-hairline-strong',
  'active-oss': 'text-lens-arch bg-lens-arch-subtle border-hairline-strong',
  incubating: 'text-ink-secondary bg-surface-2 border-hairline',
  'private-teaser': 'text-status-warn bg-status-warn-subtle border-hairline-strong',
}

const visibilityLabel: Record<string, { es: string; en: string }> = {
  'open-source': { es: 'Open Source', en: 'Open Source' },
  private: { es: 'Privado', en: 'Private' },
  'private-upcoming-oss': { es: 'Privado -> Próximo OSS', en: 'Private -> Upcoming OSS' },
}

function SystemRow({
  system,
  isSelected,
  onSelect,
  lang,
  liveStats,
}: {
  system: SystemProject
  isSelected: boolean
  onSelect: () => void
  lang: 'es' | 'en'
  liveStats?: ProjectLiveStats
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-expanded={isSelected}
      aria-controls={isSelected ? 'system-spec' : undefined}
      className={`w-full min-h-[44px] text-left py-4 px-4 rounded-none transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 group cursor-pointer border-l-2 ${
        isSelected
          ? 'bg-surface-1 border-l-accent'
          : 'bg-transparent border-l-transparent hover:bg-surface-1'
      }`}
    >
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <span className="font-mono font-semibold text-sm text-ink-primary group-hover:text-accent transition-colors">
            {system.name}
          </span>
          <span
            className={`text-[10px] font-mono px-2 py-0.5 rounded-[2px] border ${
              statusColors[system.status]
            }`}
          >
            {visibilityLabel[system.visibility][lang]}
          </span>

          {liveStats?.isLive ? (
            <span
              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] text-[10px] font-mono bg-lens-product-subtle text-lens-product border border-hairline tabular-nums"
              title={lang === 'es' ? 'Versión sincronizada en vivo' : 'Live synchronized release'}
            >
              <span className="inline-block w-1.5 h-1.5 rounded-none bg-lens-product" />
              <span>v{liveStats.version}</span>
            </span>
          ) : (
            system.lifecycle[lang] && (
              <span className="text-[11px] font-mono text-ink-muted hidden sm:inline">
                · {system.lifecycle[lang]}
              </span>
            )
          )}

          {liveStats?.stars !== null && liveStats?.stars !== undefined && (
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] text-[10px] font-mono bg-surface-2 text-ink-secondary border border-hairline tabular-nums"
              title={
                lang === 'es'
                  ? `${liveStats.stars} estrellas en GitHub`
                  : `${liveStats.stars} stars on GitHub`
              }
            >
              <StarIcon size={11} className="text-accent" />
              <span>{liveStats.stars}</span>
            </span>
          )}
        </div>

        <p className="text-xs text-ink-secondary leading-relaxed line-clamp-2">
          {system.tagline[lang]}
        </p>
      </div>

      <div className="flex items-center justify-end gap-1.5 font-mono text-xs shrink-0">
        <span
          className={`transition-colors ${
            isSelected ? 'text-accent font-medium' : 'text-ink-muted group-hover:text-ink-primary'
          }`}
        >
          {isSelected
            ? lang === 'es'
              ? 'Cerrar'
              : 'Close'
            : lang === 'es'
              ? 'Ver detalle'
              : 'View details'}
        </span>
        <ArrowRightIcon
          size={13}
          className={isSelected ? 'text-accent' : 'text-ink-muted group-hover:text-ink-primary'}
        />
      </div>
    </button>
  )
}

interface ProductSpec {
  audience: { es: string; en: string }
  value: { es: string; en: string }
  delivery: { es: string; en: string }
  highlight: { es: string; en: string }
}

const PRODUCT_SPECS: Record<string, ProductSpec> = {
  gripm: {
    audience: { es: 'Devs & Agentes de IA', en: 'Devs & AI Agents' },
    value: { es: 'Control Soberano en Git', en: 'Sovereign Git Control' },
    delivery: { es: 'Localhost · CLI & Web', en: 'Localhost · CLI & Web' },
    highlight: {
      es: 'Soberanía total de datos e integración nativa con agentes mediante MCP.',
      en: 'Complete data sovereignty and native agent integration via MCP.',
    },
  },
  'gripm-playbook': {
    audience: { es: 'Tech Leads & Devs', en: 'Tech Leads & Devs' },
    value: { es: 'Entrega Determinística', en: 'Deterministic Delivery' },
    delivery: { es: 'Markdown + Gherkin AC', en: 'Markdown + Gherkin AC' },
    highlight: {
      es: 'Gobernanza con compuertas de QA estáticas y contratos tipados entre roles.',
      en: 'Governance with static QA gates and typed contracts between roles.',
    },
  },
  c3admin: {
    audience: { es: 'Empresas B2B & Ops', en: 'B2B Companies & Ops' },
    value: { es: 'Aislamiento & Auditoría', en: 'Isolation & Audit Trail' },
    delivery: { es: 'Web SaaS Multi-Tenant', en: 'Multi-Tenant Web SaaS' },
    highlight: {
      es: 'Control administrativo integral sin fricción y cumplimiento estricto.',
      en: 'Frictionless administrative control with strict compliance.',
    },
  },
  dom: {
    audience: { es: 'Soberanía & Privacidad', en: 'Sovereignty & Privacy' },
    value: { es: 'Zero-Knowledge Crypto', en: 'Zero-Knowledge Crypto' },
    delivery: { es: 'Offline-first Web App', en: 'Offline-first Web App' },
    highlight: {
      es: 'Contabilidad de partida doble con encriptación AES-GCM en el dispositivo.',
      en: 'Double-entry bookkeeping with AES-GCM encryption on your device.',
    },
  },
}

function SpecSheet({
  system,
  lens,
  lang,
  liveStats,
  onClose,
}: {
  system: SystemProject
  lens: Lens
  lang: 'es' | 'en'
  liveStats?: ProjectLiveStats
  onClose: () => void
}) {
  const prodSpec = PRODUCT_SPECS[system.id]

  return (
    <div
      id="system-spec"
      className="scroll-mt-24 p-5 sm:p-6 rounded-none bg-surface-1 border border-hairline"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-hairline">
        <div>
          <h3 className="font-mono font-semibold text-lg text-ink-primary flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span>{system.name}</span>
            <span className="text-xs font-normal text-ink-muted font-sans">
              {system.domain[lang]}
            </span>
          </h3>

          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span
              className={`text-[10px] font-mono px-2 py-0.5 rounded-[2px] border ${
                statusColors[system.status]
              }`}
            >
              {system.lifecycle[lang]}
            </span>

            {liveStats?.isLive && (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] text-[10px] font-mono bg-lens-product-subtle text-lens-product border border-hairline tabular-nums">
                <span className="w-1.5 h-1.5 rounded-none bg-lens-product" />
                <span>v{liveStats.version}</span>
              </span>
            )}

            {liveStats?.stars !== null && liveStats?.stars !== undefined && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] text-[10px] font-mono bg-canvas text-ink-secondary border border-hairline tabular-nums">
                <StarIcon size={11} className="text-accent" />
                <span>
                  {liveStats.stars} {liveStats.stars === 1 ? 'star' : 'stars'}
                </span>
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 self-start shrink-0">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[2px] border border-hairline bg-canvas text-xs font-mono">
            <span
              className={`w-1.5 h-1.5 rounded-none ${
                lens === 'product' ? 'bg-lens-product' : 'bg-lens-arch'
              }`}
            />
            <span className="text-ink-muted">
              {lang === 'es' ? 'Perspectiva:' : 'Perspective:'}
            </span>
            <span className="font-medium text-ink-primary">
              {lens === 'product' ? t(lang, 'systems.lens_product') : t(lang, 'systems.lens_arch')}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'es' ? 'Cerrar ficha técnica' : 'Close spec sheet'}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-[34px] sm:min-h-[34px] rounded-[2px] border border-hairline bg-canvas hover:bg-surface-2 hover:border-hairline-strong text-ink-muted hover:text-ink-primary transition-colors cursor-pointer"
          >
            <CloseIcon size={14} />
          </button>
        </div>
      </div>

      {/* Real Screenshot Plate (only when real public screenshot exists) */}
      {system.previewImage && (
        <figure className="mt-5 rounded-none border border-hairline bg-canvas">
          <div className="relative w-full aspect-[16/10] overflow-hidden bg-canvas">
            <Image
              src={system.previewImage.src}
              alt={system.previewImage.alt[lang]}
              fill
              sizes="(max-width: 1024px) 100vw, 1080px"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="px-3.5 py-2 border-t border-hairline font-mono text-[11px] text-ink-muted">
            {system.previewImage.caption[lang]}
          </figcaption>
        </figure>
      )}

      {/* Narrative */}
      <div className="py-4">
        <p className="text-sm text-ink-primary leading-relaxed font-normal">
          {lens === 'product' ? system.productView[lang] : system.archView[lang]}
        </p>
      </div>

      {/* Dual-Lens Body */}
      <div>
        {lens === 'product' ? (
          <div className="rounded-none border border-hairline bg-canvas p-4 space-y-3">
            {prodSpec && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 px-3 py-2.5 bg-surface-1 border border-hairline text-[11px] font-mono">
                <div>
                  <span className="text-ink-muted block text-[10px]">
                    {lang === 'es' ? 'AUDIENCIA' : 'AUDIENCE'}
                  </span>
                  <span className="text-ink-primary font-medium">{prodSpec.audience[lang]}</span>
                </div>
                <div>
                  <span className="text-ink-muted block text-[10px]">
                    {lang === 'es' ? 'VALOR' : 'VALUE'}
                  </span>
                  <span className="text-lens-product font-medium">{prodSpec.value[lang]}</span>
                </div>
                <div>
                  <span className="text-ink-muted block text-[10px]">
                    {lang === 'es' ? 'ENTREGA' : 'DELIVERY'}
                  </span>
                  <span className="text-lens-arch font-medium">{prodSpec.delivery[lang]}</span>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5 px-3 py-2.5 rounded-none bg-surface-1 border border-hairline text-xs">
              <span className="font-mono text-[10px] text-accent uppercase tracking-wider font-medium shrink-0">
                {lang === 'es' ? 'Diferencial clave:' : 'Key Advantage:'}
              </span>
              <span className="text-ink-primary leading-relaxed flex-1">
                {prodSpec ? prodSpec.highlight[lang] : system.tagline[lang]}
              </span>
            </div>

            {system.links.demo ? (
              <a
                href={system.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] py-2.5 px-4 rounded-[2px] border border-accent-border bg-accent-subtle hover:bg-surface-2 text-ink-primary text-xs font-mono font-medium transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <span>
                  {lang === 'es'
                    ? 'Explorar Experiencia en Vivo (Demo)'
                    : 'Launch Live Product Demo'}
                </span>
                <ArrowUpRightIcon size={14} className="text-accent" />
              </a>
            ) : system.links.github ? (
              <a
                href={system.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] py-2.5 px-4 rounded-[2px] border border-hairline-strong bg-surface-1 hover:bg-surface-2 text-ink-primary text-xs font-mono font-medium transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <GitHubIcon size={14} className="text-ink-secondary" />
                <span>
                  {lang === 'es'
                    ? 'Inspeccionar Repositorio & Documentación'
                    : 'Inspect Repository & Documentation'}
                </span>
                <ArrowUpRightIcon size={14} className="text-ink-muted" />
              </a>
            ) : (
              <a
                href="#contact"
                className="w-full min-h-[44px] py-2.5 px-4 rounded-[2px] border border-hairline-strong bg-surface-1 hover:bg-surface-2 text-ink-primary text-xs font-mono font-medium transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <MailIcon size={14} className="text-status-warn" />
                <span>
                  {lang === 'es'
                    ? 'Consultar por Implementación y Alcance'
                    : 'Inquire for Implementation & Scope'}
                </span>
                <ArrowRightIcon size={14} className="text-ink-muted" />
              </a>
            )}
          </div>
        ) : (
          <SystemTopologyViewer
            systemId={system.id}
            rawTopology={system.topology}
            lang={lang}
            lens={lens}
          />
        )}
      </div>

      {/* Technology Stack */}
      <div className="pt-4 mt-4 border-t border-hairline">
        <span className="text-[10px] font-mono text-ink-muted uppercase tracking-wider block mb-2.5">
          {lang === 'es' ? 'Stack Tecnológico' : 'Full Technology Stack'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {system.stack.map((s) => (
            <span
              key={s}
              className="px-2.5 py-1 rounded-[2px] bg-canvas border border-hairline text-ink-secondary font-mono text-xs"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Actions Row */}
      <div className="pt-5 mt-5 border-t border-hairline flex flex-wrap items-center gap-3">
        {system.links.demo && (
          <a
            href={system.links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-[2px] bg-inverse text-ink-inverse text-xs font-mono font-medium hover:bg-accent transition-colors cursor-pointer"
          >
            <span>{t(lang, 'systems.launch_demo').replace(' →', '')}</span>
            <ArrowUpRightIcon size={13} />
          </a>
        )}

        {system.links.github && (
          <a
            href={system.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-[2px] border border-hairline-strong bg-canvas hover:bg-surface-2 text-ink-primary text-xs font-mono font-medium transition-colors cursor-pointer"
          >
            <GitHubIcon size={14} />
            <span>GitHub</span>
            {liveStats?.stars !== null && liveStats?.stars !== undefined && (
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-[2px] bg-surface-1 border border-hairline text-accent tabular-nums flex items-center gap-1">
                <StarIcon size={10} />
                {liveStats.stars}
              </span>
            )}
          </a>
        )}

        {system.links.npm && (
          <a
            href={system.links.npm}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-[2px] border border-hairline-strong bg-canvas hover:bg-surface-2 text-ink-secondary hover:text-ink-primary text-xs font-mono font-medium transition-colors cursor-pointer"
          >
            <span>npm</span>
            <span className="text-ink-muted">·</span>
            <span className="text-ink-primary">
              {system.name === 'gripm' ? '@gripm/board' : '@gripm/playbook'}
            </span>
            {liveStats?.version && (
              <span className="text-[10px] px-1.5 py-0.5 rounded-[2px] bg-surface-1 text-accent border border-hairline tabular-nums">
                v{liveStats.version}
              </span>
            )}
          </a>
        )}

        {system.visibility === 'private' && (
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-[2px] border border-hairline-strong bg-status-warn-subtle text-status-warn text-xs font-mono font-medium hover:bg-surface-2 transition-colors cursor-pointer"
          >
            <span>{t(lang, 'systems.request_teaser').replace(' →', '')}</span>
            <ArrowRightIcon size={13} />
          </a>
        )}
      </div>
    </div>
  )
}

export function SystemsSection() {
  const { lang } = useLanguage()
  const [selected, setSelected] = useState<string | null>(null)
  const { lens } = useLens()
  const { getStats, isLive: hasAnyLiveSync } = useLiveStats()

  const selectedSystem = selected ? systems.find((s) => s.id === selected) : undefined
  const selectedLiveStats = selectedSystem ? getStats(selectedSystem.id) : undefined

  useEffect(() => {
    if (!selected) return
    document.getElementById('system-spec')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [selected])

  return (
    <section id="systems" className="pt-16 pb-24 scroll-mt-20 bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink-primary tracking-tight">
              {t(lang, 'systems.title')}
            </h2>
            <p className="text-sm text-ink-secondary mt-2 max-w-xl whitespace-pre-line leading-relaxed">
              {t(lang, 'systems.subtitle')}
            </p>
          </div>

          {hasAnyLiveSync && (
            <div className="inline-flex items-center gap-2 font-mono text-[11px] text-ink-muted shrink-0">
              <span className="w-1.5 h-1.5 rounded-none bg-lens-product" />
              <span>{lang === 'es' ? 'Sincronización en vivo' : 'Live sync active'}</span>
            </div>
          )}
        </div>

        <div className="divide-y divide-hairline border-y border-hairline mb-8">
          {systems.map((s) => (
            <SystemRow
              key={s.id}
              system={s}
              isSelected={s.id === selected}
              onSelect={() => setSelected((current) => (current === s.id ? null : s.id))}
              lang={lang}
              liveStats={getStats(s.id)}
            />
          ))}
        </div>

        {selectedSystem && (
          <SpecSheet
            system={selectedSystem}
            lens={lens}
            lang={lang}
            liveStats={selectedLiveStats}
            onClose={() => setSelected(null)}
          />
        )}
      </div>
    </section>
  )
}
