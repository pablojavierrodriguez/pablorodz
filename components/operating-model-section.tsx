'use client'

import { useLanguage } from '@/lib/language-context'

export function OperatingModelSection() {
  const { lang } = useLanguage()

  const pillars = [
    {
      num: '01',
      title: {
        es: 'Límites claros de Sistema de Registro',
        en: 'Strict System of Record Boundaries',
      },
      body: {
        es: 'Definir con precisión dónde termina un estado operativo y dónde nace una transacción financiera o un evento externo, evitando duplicación de datos y acoplamientos frágiles.',
        en: 'Knowing where an operational state ends and where a financial transaction or external notification begins—avoiding duplicate master data and brittle point-to-point coupling.',
      },
    },
    {
      num: '02',
      title: {
        es: 'De caos operativo a especificaciones de producto',
        en: 'Operational Chaos to Product Specs',
      },
      body: {
        es: 'Traducir fricción entre equipos de negocio, operaciones y usuarios finales en flujos claros, contratos de datos y criterios de aceptación verificables.',
        en: 'Translating friction across business teams, operations, and end users into clear workflows, explicit data contracts, and verifiable acceptance criteria.',
      },
    },
    {
      num: '03',
      title: {
        es: 'Código por encima de presentaciones',
        en: 'Code Over Slideware',
      },
      body: {
        es: 'Mantener cercanía real con la implementación: escribir TypeScript, diseñar APIs y construir herramientas deterministas como gripm en lugar de quedarse en diagramas.',
        en: 'Staying close to real execution: writing TypeScript, designing APIs, and shipping deterministic tooling like gripm rather than stopping at architecture decks.',
      },
    },
  ]

  return (
    <section id="approach" className="py-16 sm:py-20 border-b border-hairline scroll-mt-16 bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-2">
            {lang === 'es' ? '02 / Modelo Operativo' : '02 / Operating Model'}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-primary tracking-tight">
            {lang === 'es' ? 'Cómo trabajo' : 'How I work'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pillars.map((p) => (
            <div
              key={p.num}
              className="rounded-lg border border-hairline-strong bg-surface-1 p-5 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <span className="font-mono text-[11px] font-semibold text-accent">
                  {p.num}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-ink-primary tracking-tight">
                  {p.title[lang]}
                </h3>
                <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">
                  {p.body[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 font-mono text-xs text-ink-muted">
          {lang === 'es'
            ? 'Experiencia en infraestructura crítica de alta escala, integraciones enterprise y herramientas open-source para desarrolladores.'
            : 'Background across high-scale critical infrastructure, enterprise integrations, and open-source developer tooling.'}
        </p>
      </div>
    </section>
  )
}
