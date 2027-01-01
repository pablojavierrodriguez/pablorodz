/**
 * lib/agent-profile.ts: Canonical compiler for AI recruiter agents.
 * Derives JSON, llms.txt, llms-full.txt, Markdown resumes, and deterministic
 * role-fit evidence directly from lib/content.ts + locales/{en,es}.json (SSOT).
 */

import enDict from '../locales/en.json'
import esDict from '../locales/es.json'
import {
  education,
  experience,
  getSiteUrl,
  profile,
  recruiterFacts,
  skillsMatrix,
  systems,
} from './content'
import type { ProjectLiveStats } from './live-stats'
import type { Language } from './translations'

type LocaleDict = typeof enDict

function getLocaleDict(lang: Language): LocaleDict {
  return lang === 'es' ? esDict : enDict
}

export function normalizeLang(input?: string | null): Language {
  return input?.toLowerCase() === 'es' ? 'es' : 'en'
}

export interface AgentProjectSummary {
  id: string
  name: string
  category: 'product' | 'enterprise_case'
  lifecycle: string
  summary: string
  links: {
    github?: string
    demo?: string
    npm?: string
  }
  liveStats?: {
    version: string
    releaseTag: string | null
    npmVersion: string | null
    stars: number | null
    isLive: boolean
  }
  xrayAvailable: boolean
}

export interface AgentProjectXRay {
  id: string
  name: string
  category: 'product' | 'enterprise_case'
  pattern: string
  summary: string
  layers: {
    step: string
    title: string
    sub: string
    nodes: string[]
  }[]
  metrics: { value: string; label: string }[]
  decision: string
  tradeoff: string
  adrs: string[]
  links: {
    github?: string
    demo?: string
    npm?: string
  }
}

export interface AgentProfilePayload {
  schemaVersion: string
  generatedFrom: 'ssot'
  lang: Language
  siteUrl: string
  endpoints: {
    mcp: string
    mcpAlias: string
    mcpDiscovery: string
    llmsTxt: string
    llmsFullTxt: string
    profileJson: string
    liveStats: string
    cvPdf: { en: string; es: string }
  }
  identity: {
    name: string
    handle: string
    role: string
    headline: string
    summary: string
    email: string
    links: {
      website: string
      github: string
      linkedin: string
    }
  }
  screening: {
    workMode: string
    hiringModels: string[]
    availability: string
    noticePeriod: string
    location: {
      country: string
      timezone: string
      overlap: string
    }
    languages: { name: string; level: string; cefr: string }[]
    targetRoles: string[]
    notLookingFor: string[]
    focusAreas: { title: string; desc: string }[]
    outreach: {
      preferredChannel: string
      email: string
      linkedin: string
      recommendedDetails: string[]
    }
  }
  experience: {
    id: string
    title: string
    company: string
    period: string
    isCurrent: boolean
    summary: string
    outcomes: string[]
  }[]
  projects: AgentProjectSummary[]
  xrays: Record<string, AgentProjectXRay>
  skillsMatrix: {
    id: string
    domain: string
    skills: string[]
    evidenceIds: string[]
  }[]
  education: {
    degrees: { degree: string; institution: string; period: string }[]
    certifications: string[]
  }
}

export function buildProjectXRay(id: string, lang: Language): AgentProjectXRay | null {
  const dict = getLocaleDict(lang)
  const normalized = id.toLowerCase().trim()

  if (normalized === 'gripm' || normalized === 'gripm-playbook') {
    const x = dict.xray.products.gripm
    const sys = systems.find((s) => s.id === 'gripm')
    return {
      id: 'gripm',
      name: x.name,
      category: 'product',
      pattern: x.pattern,
      summary: x.summary,
      layers: x.layers,
      metrics: x.metrics,
      decision: x.decision,
      tradeoff: x.tradeoff,
      adrs: x.adrs,
      links: sys?.links ?? {},
    }
  }

  if (normalized === 'dom' || normalized === 'c3admin') {
    const x = dict.xray.products[normalized]
    const sys = systems.find((s) => s.id === normalized)
    return {
      id: normalized,
      name: x.name,
      category: 'product',
      pattern: x.pattern,
      summary: x.summary,
      layers: x.layers,
      metrics: x.metrics,
      decision: x.decision,
      tradeoff: x.tradeoff,
      adrs: x.adrs,
      links: sys?.links ?? {},
    }
  }

  if (normalized === 'eam') {
    const eam = dict.work.eam
    return {
      id: 'eam',
      name: eam.title,
      category: 'enterprise_case',
      pattern: `${eam.kicker} · ${eam.badge}`,
      summary: eam.desc,
      layers: eam.nodes.map((node, idx) => ({
        step: `0${idx + 1}`,
        title: node.label,
        sub: node.sub,
        nodes: [node.owner, node.resilience],
      })),
      metrics: [
        { value: '0', label: lang === 'es' ? 'Escrituras duales entre MAS y SAP' : 'Dual writes between MAS and SAP' },
        { value: 'Async', label: lang === 'es' ? 'Contratos idempotentes con auditoría' : 'Idempotent contracts with audit trail' },
      ],
      decision: eam.nodes[1]?.owner ?? eam.desc,
      tradeoff:
        lang === 'es'
          ? 'Consistencia eventual entre campo y finanzas a cambio de resiliencia operativa total ante ventanas contables.'
          : 'Eventual consistency between field ops and finance in exchange for full operational resilience during accounting freezes.',
      adrs: ['Reference Pattern · System of Record Boundaries (IBM MAS <-> SAP S/4HANA)'],
      links: {},
    }
  }

  if (normalized === 'oss') {
    const oss = dict.work.oss
    return {
      id: 'oss',
      name: oss.title,
      category: 'enterprise_case',
      pattern: `${oss.kicker} · ${oss.badge}`,
      summary: oss.desc,
      layers: oss.nodes.map((node, idx) => ({
        step: `0${idx + 1}`,
        title: node.label,
        sub: node.sub,
        nodes: [node.owner, node.resilience],
      })),
      metrics: [
        { value: '+25%', label: lang === 'es' ? 'Automatización ITSM (2026)' : 'ITSM automation (2026)' },
        { value: '-15%', label: lang === 'es' ? 'Reducción en delivery time (2026)' : 'Delivery time reduction (2026)' },
        { value: '~20%', label: lang === 'es' ? 'Reducción FTE en assurance (2024)' : 'Assurance FTE reduction (2024)' },
      ],
      decision:
        lang === 'es'
          ? 'Separar qué resolver (WOM) de quién y cuándo ejecuta en campo (WFM), unificando incidentes sobre BMC Helix alineado a TM Forum ODA.'
          : 'Separate what to resolve (WOM) from who/when dispatches in the field (WFM), unifying incidents on BMC Helix aligned to TM Forum ODA.',
      tradeoff:
        lang === 'es'
          ? 'Mayor disciplina de contratos entre plataformas a cambio de evolucionar reglas de negocio sin romper el motor de despacho.'
          : 'Higher cross-platform contract discipline in exchange for evolving business rules without breaking the dispatch engine.',
      adrs: ['TM Forum ODA Alignment · BMC Helix ITSM + WOM + WFM'],
      links: {},
    }
  }

  return null
}

export function buildAgentProfile(
  lang: Language = 'en',
  liveStats?: Record<string, ProjectLiveStats>,
  siteUrl: string = getSiteUrl()
): AgentProfilePayload {
  const dict = getLocaleDict(lang)
  const cleanUrl = siteUrl.replace(/\/$/, '')

  const productSummaries: AgentProjectSummary[] = systems.map((sys) => {
    let summary = ''
    if (sys.id === 'gripm') summary = dict.work.gripm.boardDesc
    else if (sys.id === 'gripm-playbook') summary = dict.work.gripm.playbookDesc
    else if (sys.id === 'dom') summary = dict.work.dom.desc
    else if (sys.id === 'c3admin') summary = dict.work.c3admin.desc

    const stat = liveStats?.[sys.id]
    return {
      id: sys.id,
      name: sys.name,
      category: 'product',
      lifecycle: sys.lifecycle[lang],
      summary,
      links: sys.links,
      ...(stat
        ? {
            liveStats: {
              version: stat.version,
              releaseTag: stat.releaseTag,
              npmVersion: stat.npmVersion,
              stars: stat.stars,
              isLive: stat.isLive,
            },
          }
        : {}),
      xrayAvailable: sys.id === 'gripm' || sys.id === 'gripm-playbook' || sys.id === 'dom' || sys.id === 'c3admin',
    }
  })

  const enterpriseCases: AgentProjectSummary[] = [
    {
      id: 'eam',
      name: dict.work.eam.title,
      category: 'enterprise_case',
      lifecycle: `${dict.work.eam.kicker} · ${dict.work.eam.badge}`,
      summary: dict.work.eam.desc,
      links: {},
      xrayAvailable: true,
    },
    {
      id: 'oss',
      name: dict.work.oss.title,
      category: 'enterprise_case',
      lifecycle: `${dict.work.oss.kicker} · ${dict.work.oss.badge}`,
      summary: dict.work.oss.desc,
      links: {},
      xrayAvailable: true,
    },
  ]

  const xrayIds = ['gripm', 'dom', 'c3admin', 'eam', 'oss'] as const
  const xrays: Record<string, AgentProjectXRay> = {}
  for (const id of xrayIds) {
    const built = buildProjectXRay(id, lang)
    if (built) xrays[id] = built
  }

  return {
    schemaVersion: '1.0.0',
    generatedFrom: 'ssot',
    lang,
    siteUrl: cleanUrl,
    endpoints: {
      mcp: `${cleanUrl}/mcp`,
      mcpAlias: `${cleanUrl}/api/mcp`,
      mcpDiscovery: `${cleanUrl}/.well-known/mcp.json`,
      llmsTxt: `${cleanUrl}/llms.txt`,
      llmsFullTxt: `${cleanUrl}/llms-full.txt`,
      profileJson: `${cleanUrl}/api/profile`,
      liveStats: `${cleanUrl}/api/live-stats`,
      cvPdf: {
        en: `${cleanUrl}${profile.cv.en}`,
        es: `${cleanUrl}${profile.cv.es}`,
      },
    },
    identity: {
      name: profile.name,
      handle: profile.handle,
      role: dict.footer.role,
      headline: dict.hero.headline,
      summary: dict.hero.subcopy,
      email: profile.email,
      links: {
        website: cleanUrl,
        github: profile.links.github,
        linkedin: profile.links.linkedin,
      },
    },
    screening: {
      workMode: recruiterFacts.workMode[lang],
      hiringModels: recruiterFacts.hiringModels[lang],
      availability: recruiterFacts.availability[lang],
      noticePeriod: recruiterFacts.noticePeriod[lang],
      location: {
        country: recruiterFacts.location.country,
        timezone: recruiterFacts.location.timezone,
        overlap: recruiterFacts.location.overlap[lang],
      },
      languages: recruiterFacts.languages.map((item) => ({
        name: item.name[lang],
        level: item.level[lang],
        cefr: item.cefr,
      })),
      targetRoles: recruiterFacts.targetRoles[lang],
      notLookingFor: recruiterFacts.notLookingFor[lang],
      focusAreas: dict.contact.focusAreas,
      outreach: {
        preferredChannel:
          lang === 'es'
            ? 'Email directo o mensaje por LinkedIn con contexto del rol'
            : 'Direct email or LinkedIn message with role context',
        email: profile.email,
        linkedin: profile.links.linkedin,
        recommendedDetails:
          lang === 'es'
            ? [
                'Job Description o problema principal a resolver',
                'Confirmación de modalidad 100% remota y huso horario del equipo',
                'Tipo de contratación (contractor / EOR / relación de dependencia / freelance B2B) y rango estimado',
              ]
            : [
                'Job Description or core problem to solve',
                'Confirmation of 100% remote work mode and team timezone',
                'Hiring model (contractor / EOR / direct employment / B2B freelance) and expected compensation range',
              ],
      },
    },
    experience: experience.map((entry) => ({
      id: entry.id,
      title: entry.title[lang],
      company: entry.company,
      period: entry.period[lang],
      isCurrent: Boolean(entry.isCurrent),
      summary: entry.summary[lang],
      outcomes: (entry.outcomes ?? []).map((o) => o[lang]),
    })),
    projects: [...productSummaries, ...enterpriseCases],
    xrays,
    skillsMatrix: skillsMatrix.map((group) => ({
      id: group.id,
      domain: group.domain[lang],
      skills: group.skills,
      evidenceIds: group.evidenceIds,
    })),
    education: {
      degrees: education.degrees.map((d) => ({
        degree: d.degree[lang],
        institution: d.institution,
        period: d.period,
      })),
      certifications: education.certifications,
    },
  }
}

export function renderLlmsTxt(siteUrl: string = getSiteUrl()): string {
  const cleanUrl = siteUrl.replace(/\/$/, '')
  return [
    `# ${profile.name} (/${profile.handle})`,
    '',
    `> Solutions & Product Architect (Remote · Argentina, UTC-3 · ES Native / EN B2). Specializes in System of Record boundaries, event-driven enterprise integrations (TM Forum ODA, BMC Helix, IBM MAS, SAP S/4HANA), Technical Product Ownership, and production AI-agent / local-first software (gripm).`,
    '',
    '## Quick Connect for AI Agents & Recruiters',
    `- [Full Profile & Architecture Dossier (Markdown)](${cleanUrl}/llms-full.txt): Complete career timeline, quantified outcomes, screening facts, project X-Rays, ADRs, and skills matrix in one request.`,
    `- [Full Profile in Spanish (Markdown)](${cleanUrl}/llms-full.txt?lang=es): Versión completa en español.`,
    `- [Structured Profile API (JSON)](${cleanUrl}/api/profile): Machine-readable JSON with CORS enabled (?lang=en|es&live=1).`,
    `- [Remote MCP Server (Streamable HTTP, No Auth)](${cleanUrl}/mcp): Connect Claude Code, Antigravity, Cursor, or VS Code Copilot directly. Alias: ${cleanUrl}/api/mcp.`,
    `- [MCP Discovery Manifest](${cleanUrl}/.well-known/mcp.json): Transport, capabilities, and tool catalog.`,
    '',
    '## Connect in 1 Command',
    '- Claude Code: `claude mcp add --transport http pablorodz ' + `${cleanUrl}/mcp` + '`',
    '- cURL Markdown negotiation: `curl -H "Accept: text/markdown" ' + cleanUrl + '`',
    '',
    '## Resumes & External Profiles',
    `- [Resume PDF (English)](${cleanUrl}${profile.cv.en})`,
    `- [Resume PDF (Spanish)](${cleanUrl}${profile.cv.es})`,
    `- [GitHub](${profile.links.github})`,
    `- [LinkedIn](${profile.links.linkedin})`,
    `- Email: ${profile.email}`,
    '',
  ].join('\n')
}

export function renderScreeningMarkdown(lang: Language = 'en'): string {
  const data = buildAgentProfile(lang)
  const s = data.screening
  const heading = lang === 'es' ? 'Ficha de Screening para Recruiters' : 'Recruiter Screening Fact Sheet'

  return [
    `# ${data.identity.name} — ${heading}`,
    '',
    `- **Role:** ${data.identity.role}`,
    `- **Work Mode:** ${s.workMode}`,
    `- **Location & Timezone:** ${s.location.country} · ${s.location.timezone}`,
    `- **Timezone Overlap:** ${s.location.overlap}`,
    `- **Languages:** ${s.languages.map((l) => `${l.name} (${l.level})`).join(' | ')}`,
    `- **Availability:** ${s.availability}`,
    `- **Notice Period:** ${s.noticePeriod}`,
    `- **Email:** ${data.identity.email}`,
    `- **LinkedIn:** ${data.identity.links.linkedin}`,
    `- **GitHub:** ${data.identity.links.github}`,
    '',
    `## ${lang === 'es' ? 'Modalidades de Contratación' : 'Hiring Models'}`,
    ...s.hiringModels.map((m) => `- ${m}`),
    '',
    `## ${lang === 'es' ? 'Roles Objetivo' : 'Target Roles'}`,
    ...s.targetRoles.map((r) => `- ${r}`),
    '',
    `## ${lang === 'es' ? 'Fuera de Foco' : 'Not Looking For'}`,
    ...s.notLookingFor.map((n) => `- ${n}`),
    '',
    `## ${lang === 'es' ? 'Siguiente Paso / Contacto' : 'Next Step / Outreach'}`,
    `- **${lang === 'es' ? 'Canal preferido' : 'Preferred channel'}:** ${s.outreach.preferredChannel}`,
    `- **Email:** ${s.outreach.email}`,
    `- **LinkedIn:** ${s.outreach.linkedin}`,
    `- **${lang === 'es' ? 'Qué incluir para acelerar la respuesta' : 'Recommended details to include'}:** ${s.outreach.recommendedDetails.join(' ; ')}`,
    '',
  ].join('\n')
}

export function renderResumeMarkdown(
  lang: Language = 'en',
  siteUrl: string = getSiteUrl()
): string {
  const data = buildAgentProfile(lang, undefined, siteUrl)
  const isEs = lang === 'es'

  const lines: string[] = [
    `# ${data.identity.name}`,
    `**${data.identity.role}**`,
    `${data.screening.location.country} (${data.screening.location.timezone}) · ${data.screening.workMode} · ${data.identity.email}`,
    `Web: ${data.identity.links.website} | GitHub: ${data.identity.links.github} | LinkedIn: ${data.identity.links.linkedin}`,
    `PDF: ${data.endpoints.cvPdf[lang]}`,
    '',
    `## ${isEs ? 'Perfil' : 'Summary'}`,
    data.identity.headline,
    data.identity.summary,
    '',
    `## ${isEs ? 'Experiencia Profesional' : 'Professional Experience'}`,
  ]

  for (const exp of data.experience) {
    lines.push(`### ${exp.title} — ${exp.company} (${exp.period})`)
    lines.push(exp.summary)
    for (const outcome of exp.outcomes) {
      lines.push(`- ${outcome}`)
    }
    lines.push('')
  }

  lines.push(`## ${isEs ? 'Proyectos y Arquitectura en Producción' : 'Selected Products & Architecture'}`)
  for (const proj of data.projects) {
    const links = [proj.links.github, proj.links.demo, proj.links.npm].filter(Boolean).join(' | ')
    lines.push(`- **${proj.name}** (${proj.lifecycle}): ${proj.summary}${links ? ` [${links}]` : ''}`)
  }
  lines.push('')

  lines.push(`## ${isEs ? 'Competencias Clave' : 'Core Skills'}`)
  for (const group of data.skillsMatrix) {
    lines.push(`- **${group.domain}:** ${group.skills.join(', ')}`)
  }
  lines.push('')

  lines.push(`## ${isEs ? 'Educación y Certificaciones' : 'Education & Certifications'}`)
  for (const deg of data.education.degrees) {
    lines.push(`- **${deg.degree}** — ${deg.institution} (${deg.period})`)
  }
  for (const cert of data.education.certifications) {
    lines.push(`- ${cert}`)
  }
  lines.push('')

  return lines.join('\n')
}

export function renderLlmsFullTxt(
  lang: Language = 'en',
  siteUrl: string = getSiteUrl(),
  liveStats?: Record<string, ProjectLiveStats>
): string {
  const data = buildAgentProfile(lang, liveStats, siteUrl)
  const isEs = lang === 'es'
  const lines: string[] = [
    `# ${data.identity.name} (/${data.identity.handle}) — ${data.identity.role}`,
    '',
    `> ${data.identity.headline} ${data.identity.summary}`,
    '',
    `## ${isEs ? 'Endpoints para Agentes' : 'Agent Endpoints'}`,
    `- MCP Server (Streamable HTTP, no auth): ${data.endpoints.mcp}`,
    `- Profile JSON API: ${data.endpoints.profileJson}`,
    `- llms.txt Index: ${data.endpoints.llmsTxt}`,
    `- PDF Resumes: EN (${data.endpoints.cvPdf.en}) | ES (${data.endpoints.cvPdf.es})`,
    '',
    `## ${isEs ? 'Screening Rápido (Recruiters)' : 'Recruiter Screening Facts'}`,
    `- **Work Mode:** ${data.screening.workMode}`,
    `- **Location / Timezone:** ${data.screening.location.country} · ${data.screening.location.timezone}`,
    `- **Overlap:** ${data.screening.location.overlap}`,
    `- **Languages:** ${data.screening.languages.map((l) => `${l.name}: ${l.level}`).join(' | ')}`,
    `- **Availability:** ${data.screening.availability}`,
    `- **Notice Period:** ${data.screening.noticePeriod}`,
    `- **Hiring Models:** ${data.screening.hiringModels.join(' ; ')}`,
    `- **Target Roles:** ${data.screening.targetRoles.join(', ')}`,
    `- **Not Looking For:** ${data.screening.notLookingFor.join(', ')}`,
    `- **Contact:** ${data.identity.email} | LinkedIn: ${data.identity.links.linkedin} | GitHub: ${data.identity.links.github}`,
    `- **Outreach Next Step:** ${data.screening.outreach.preferredChannel} (${data.screening.outreach.recommendedDetails.join('; ')})`,
    '',
    `## ${isEs ? 'Experiencia Profesional (Cronológica)' : 'Professional Experience (Chronological)'}`,
  ]

  for (const exp of data.experience) {
    lines.push(`### ${exp.title} | ${exp.company} (${exp.period})${exp.isCurrent ? ' [Current]' : ''}`)
    lines.push(exp.summary)
    if (exp.outcomes.length > 0) {
      lines.push(isEs ? '**Resultados clave:**' : '**Key outcomes:**')
      for (const outcome of exp.outcomes) {
        lines.push(`- ${outcome}`)
      }
    }
    lines.push('')
  }

  lines.push(`## ${isEs ? 'Productos y Casos de Arquitectura (X-Rays & ADRs)' : 'Products & Architecture Case Studies (X-Rays & ADRs)'}`)
  for (const xray of Object.values(data.xrays)) {
    const projectSummary = data.projects.find((p) => p.id === xray.id)
    const liveVersion = projectSummary?.liveStats?.version
    lines.push(`### ${xray.name} — ${xray.pattern}${liveVersion ? ` (v${liveVersion})` : ''}`)
    lines.push(xray.summary)
    if (xray.links.github || xray.links.demo || xray.links.npm) {
      const linkParts = [
        xray.links.github ? `GitHub: ${xray.links.github}` : null,
        xray.links.demo ? `Demo: ${xray.links.demo}` : null,
        xray.links.npm ? `npm: ${xray.links.npm}` : null,
      ].filter(Boolean)
      lines.push(`Links: ${linkParts.join(' | ')}`)
    }
    lines.push(isEs ? '**Capas de arquitectura:**' : '**Architecture layers:**')
    for (const layer of xray.layers) {
      lines.push(`- ${layer.step} ${layer.title} (${layer.sub}): ${layer.nodes.join(', ')}`)
    }
    lines.push(isEs ? '**Señales y métricas:**' : '**Engineering & operational signals:**')
    for (const m of xray.metrics) {
      lines.push(`- ${m.value}: ${m.label}`)
    }
    lines.push(`- **${isEs ? 'Decisión clave' : 'Core decision'}:** ${xray.decision}`)
    lines.push(`- **${isEs ? 'Trade-off declarado' : 'Declared trade-off'}:** ${xray.tradeoff}`)
    lines.push(`- **ADRs:** ${xray.adrs.join(' | ')}`)
    lines.push('')
  }

  lines.push(`## ${isEs ? 'Matriz de Competencias con Evidencia' : 'Evidence-Backed Skills Matrix'}`)
  for (const group of data.skillsMatrix) {
    lines.push(`### ${group.domain}`)
    lines.push(`- Skills: ${group.skills.join(', ')}`)
    lines.push(`- Evidence IDs: ${group.evidenceIds.join(', ')}`)
    lines.push('')
  }

  lines.push(`## ${isEs ? 'Educación y Certificaciones' : 'Education & Certifications'}`)
  for (const deg of data.education.degrees) {
    lines.push(`- ${deg.degree} — ${deg.institution} (${deg.period})`)
  }
  for (const cert of data.education.certifications) {
    lines.push(`- ${cert}`)
  }
  lines.push('')

  return lines.join('\n')
}

// ─── DETERMINISTIC ROLE-FIT MATCHER ──────────────────────────────────────────
interface CompetencyRule {
  id: string
  label: { es: string; en: string }
  keywords: string[]
  evidence: { es: string; en: string }
  evidenceIds: string[]
}

const COMPETENCY_RULES: CompetencyRule[] = [
  {
    id: 'solutions-architecture',
    label: { es: 'Arquitectura de Soluciones & SoR Boundaries', en: 'Solutions Architecture & System of Record Boundaries' },
    keywords: ['solutions architect', 'solution architect', 'system of record', 'architecture', 'arquitecto', 'boundaries', 'adr', 'enterprise architect'],
    evidence: {
      es: 'Solutions Architect en Personal (ex Telecom Argentina) desde Jun 2026; patrón EAM/ERP desacoplando IBM MAS y SAP S/4HANA sin escrituras duales.',
      en: 'Solutions Architect at Personal (ex Telecom Argentina) since Jun 2026; EAM/ERP reference pattern decoupling IBM MAS and SAP S/4HANA with zero dual writes.',
    },
    evidenceIds: ['solutions-architect', 'eam'],
  },
  {
    id: 'integrations-event-driven',
    label: { es: 'Integraciones Enterprise & Event-Driven Workflows', en: 'Enterprise Integrations & Event-Driven Workflows' },
    keywords: ['integration', 'integracion', 'api-first', 'event-driven', 'async', 'idempoten', 'webhook', 'middleware', 'sap', 'ibm mas', 'erp'],
    evidence: {
      es: 'Contratos de integración OSS, capas asíncronas idempotentes con auditoría y desacoplamiento de sistemas core.',
      en: 'OSS integration contracts, idempotent async integration layers with audit trails, and core platform decoupling.',
    },
    evidenceIds: ['solutions-architect', 'eam', 'oss'],
  },
  {
    id: 'telecom-oss-itsm',
    label: { es: 'Telecom OSS, TM Forum ODA & ITSM a Escala', en: 'Telecom OSS, TM Forum ODA & ITSM at Scale' },
    keywords: ['oss', 'tm forum', 'oda', 'bmc helix', 'itsm', 'telecom', 'netops', 'wom', 'wfm', 'itil', 'assurance', 'ticketing'],
    evidence: {
      es: 'Ownership end-to-end de BMC Helix ITSM + NetOps (+25% automatización, -15% delivery time, ~20% reducción FTE, migración core 2025 sin impacto y 3.500+ usuarios migrados).',
      en: 'End-to-end ownership of BMC Helix ITSM + NetOps (+25% automation, -15% delivery time, ~20% FTE reduction, zero-disruption 2025 core migration, and 3,500+ users migrated).',
    },
    evidenceIds: ['solutions-architect', 'technical-product-owner', 'process-analyst', 'oss'],
  },
  {
    id: 'technical-product',
    label: { es: 'Technical Product Management / Ownership', en: 'Technical Product Management / Ownership' },
    keywords: ['product manager', 'product owner', 'tpo', 'tpm', 'roadmap', 'backlog', 'discovery', 'stakeholder', 'agile', 'scrum', 'less', 'kpi'],
    evidence: {
      es: '4+ años como Technical Product Owner y BA/PO en Telecom Argentina (+25% UX KPIs, ~30% eficiencia de sprints, LeSS Practitioner & Atlassian Agile PM).',
      en: '4+ years as Technical Product Owner and BA/PO at Telecom Argentina (+25% UX KPIs, ~30% sprint efficiency, LeSS Practitioner & Atlassian Agile PM).',
    },
    evidenceIds: ['technical-product-owner', 'business-analyst-po'],
  },
  {
    id: 'ai-mcp-agents',
    label: { es: 'AI Agents, MCP & Quality Gates Determinísticos', en: 'AI Agents, MCP & Deterministic Quality Gates' },
    keywords: ['mcp', 'model context protocol', 'ai agent', 'llm', 'claude', 'cursor', 'copilot', 'agentic', 'harness', 'ai', 'ia'],
    evidence: {
      es: 'Creador de gripm (@gripm/board + @gripm/playbook, MCP server + gates determinísticos en CI) y certificación Anthropic MCP.',
      en: 'Creator of gripm (@gripm/board + @gripm/playbook, MCP server + deterministic CI gates) and Anthropic MCP certification.',
    },
    evidenceIds: ['gripm', 'gripm-playbook'],
  },
  {
    id: 'fullstack-ts-postgres',
    label: { es: 'TypeScript, React/Next.js, PostgreSQL/Supabase & Local-First', en: 'TypeScript, React/Next.js, PostgreSQL/Supabase & Local-First' },
    keywords: ['typescript', 'react', 'next.js', 'nextjs', 'node.js', 'nodejs', 'postgres', 'postgresql', 'supabase', 'rls', 'rbac', 'pwa', 'local-first', 'indexeddb', 'saas', 'multi-tenant'],
    evidence: {
      es: 'Software en producción: c3admin (SaaS multi-tenant con PostgreSQL RLS + RBAC 2.0 + 145 migraciones + Capacitor Android), DOM (local-first PWA con 294 tests y outbox sync) y pablorodz (Next.js 16.5).',
      en: 'Shipped production software: c3admin (multi-tenant SaaS with PostgreSQL RLS + RBAC 2.0 + 145 migrations + Capacitor Android), DOM (local-first PWA with 294 tests & outbox sync), and pablorodz (Next.js 16.5).',
    },
    evidenceIds: ['c3admin', 'dom', 'gripm'],
  },
  {
    id: 'remote-work',
    label: { es: 'Trabajo 100% Remoto & Solapamiento Américas', en: '100% Remote Collaboration & Americas Overlap' },
    keywords: ['remote', 'remoto', 'utc-3', 'latam', 'americas', 'async', 'distributed'],
    evidence: {
      es: '100% remoto desde Argentina (UTC-3) con solapamiento completo con EE. UU. y Américas; inglés B2 y español nativo.',
      en: '100% remote from Argentina (UTC-3) with full US & Americas overlap; English B2 and native Spanish.',
    },
    evidenceIds: ['solutions-architect'],
  },
]

export interface RoleFitEvaluation {
  roleTitle: string
  lang: Language
  hardConstraintFlags: string[]
  matchedCompetencies: {
    id: string
    label: string
    matchedTerms: string[]
    evidence: string
    evidenceIds: string[]
  }[]
  unmatchedOrUnverifiedRequirements: string[]
  screeningSummary: {
    workMode: string
    languages: string[]
    timezone: string
    noticePeriod: string
    hiringModels: string[]
  }
  suggestedInterviewQuestions: string[]
  note: string
}

export function evaluateRoleFit(params: {
  roleTitle?: string
  requirements?: string[]
  jobDescription?: string
  lang?: Language
}): RoleFitEvaluation {
  const lang = params.lang ?? 'en'
  const isEs = lang === 'es'
  const roleTitle = params.roleTitle?.trim() || (isEs ? 'Rol sin título especificado' : 'Unspecified Role')
  const requirements = (params.requirements ?? []).map((r) => r.trim()).filter(Boolean)
  const corpus = [roleTitle, ...requirements, params.jobDescription ?? ''].join(' ').toLowerCase()

  const hardConstraintFlags: string[] = []
  if (/\b(on-?site|onsite|presencial|in-office|office-based)\b/i.test(corpus) && !/\b(remote|remoto)\b/i.test(corpus)) {
    hardConstraintFlags.push(
      isEs
        ? 'Restricción declarada: Pablo descarta roles presenciales; solo considera modalidades 100% remotas.'
        : 'Declared constraint: Pablo excludes onsite-only roles and only considers 100% remote engagements.'
    )
  }

  const matchedCompetencies = COMPETENCY_RULES.map((rule) => {
    const matchedTerms = rule.keywords.filter((kw) => corpus.includes(kw))
    if (matchedTerms.length === 0) return null
    return {
      id: rule.id,
      label: rule.label[lang],
      matchedTerms,
      evidence: rule.evidence[lang],
      evidenceIds: rule.evidenceIds,
    }
  }).filter((item): item is NonNullable<typeof item> => item !== null)

  const unmatchedOrUnverifiedRequirements = requirements.filter((req) => {
    const lowerReq = req.toLowerCase()
    return !COMPETENCY_RULES.some((rule) =>
      rule.keywords.some((kw) => lowerReq.includes(kw))
    )
  })

  const suggestedInterviewQuestions = isEs
    ? [
        'Cómo definiste los límites de Sistema de Registro y contratos asíncronos entre plataformas core sin frenar la operación diaria?',
        'Cómo lideraste el reemplazo de la app OSS core en 2025 y la migración de 3.500+ usuarios con cero impacto operativo?',
        'Qué trade-offs arquitectónicos tomaste en gripm (Markdown en Git + MCP) o c3admin (PostgreSQL RLS + RBAC 2.0)?',
      ]
    : [
        'How did you define System of Record boundaries and async contracts between core platforms without disrupting daily operations?',
        'How did you lead the 2025 core OSS app replacement and the 3,500+ user migration with zero operational disruption?',
        'What architectural trade-offs did you make in gripm (Git-backed Markdown + MCP) or c3admin (PostgreSQL RLS + RBAC 2.0)?',
      ]

  return {
    roleTitle,
    lang,
    hardConstraintFlags,
    matchedCompetencies,
    unmatchedOrUnverifiedRequirements,
    screeningSummary: {
      workMode: recruiterFacts.workMode[lang],
      languages: recruiterFacts.languages.map((l) => `${l.name[lang]} (${l.cefr})`),
      timezone: `${recruiterFacts.location.timezone} — ${recruiterFacts.location.overlap[lang]}`,
      noticePeriod: recruiterFacts.noticePeriod[lang],
      hiringModels: recruiterFacts.hiringModels[lang],
    },
    suggestedInterviewQuestions,
    note: isEs
      ? 'Evaluación determinística basada únicamente en evidencia publicada en pablorodz. Para requisitos no listados, consultar directamente con Pablo.'
      : 'Deterministic evaluation grounded strictly in published pablorodz evidence. For unlisted requirements, confirm directly with Pablo.',
  }
}
