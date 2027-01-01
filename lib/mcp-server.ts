/**
 * lib/mcp-server.ts: Zero-dependency stateless Streamable HTTP MCP server.
 * Implements JSON-RPC 2.0 + Model Context Protocol (2025-06-18 / 2025-03-26 / 2024-11-05)
 * strictly read-only, grounded in lib/agent-profile.ts (SSOT).
 */

import pkg from '@/package.json'
import {
  buildAgentProfile,
  buildProjectXRay,
  evaluateRoleFit,
  normalizeLang,
  renderResumeMarkdown,
  renderScreeningMarkdown,
} from './agent-profile'
import { getSiteUrl, profile } from './content'
import { getAllProjectsLiveStats } from './live-stats'

export const SUPPORTED_PROTOCOL_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'] as const
export const DEFAULT_PROTOCOL_VERSION = '2025-03-26'
export const MAX_MCP_BODY_BYTES = 16 * 1024 // 16 KB

export interface JsonRpcRequest {
  jsonrpc: '2.0'
  id?: string | number | null
  method: string
  params?: Record<string, unknown>
}

export interface JsonRpcResponse {
  jsonrpc: '2.0'
  id: string | number | null
  result?: unknown
  error?: {
    code: number
    message: string
    data?: unknown
  }
}

const READ_ONLY_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
}

export const MCP_TOOLS = [
  {
    name: 'get_profile',
    description:
      'Get Pablo Javier Rodriguez executive profile, positioning, recruiter screening facts (remote-only, hiring models, notice period, Argentina UTC-3 overlap, ES Native / EN B2), target roles, education, certifications, and direct contact links.',
    inputSchema: {
      type: 'object',
      properties: {
        lang: {
          type: 'string',
          enum: ['en', 'es'],
          description: 'Response language (defaults to en).',
        },
      },
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'get_experience',
    description:
      'Get Pablo chronological career timeline with quantified outcomes, optionally filtered by company or topic keyword (e.g. "OSS", "BMC Helix", "Telecom", "migration").',
    inputSchema: {
      type: 'object',
      properties: {
        lang: {
          type: 'string',
          enum: ['en', 'es'],
          description: 'Response language (defaults to en).',
        },
        company: {
          type: 'string',
          description: 'Optional case-insensitive company substring filter.',
        },
        topic: {
          type: 'string',
          description: 'Optional case-insensitive keyword filter across role title, summary, and outcomes.',
        },
      },
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'get_projects',
    description:
      'List shipped software products (gripm, gripm-playbook, c3admin, DOM) and enterprise architecture case studies (EAM/SAP System of Record, OSS/TM Forum ODA), optionally enriched with live GitHub/npm release versions.',
    inputSchema: {
      type: 'object',
      properties: {
        lang: {
          type: 'string',
          enum: ['en', 'es'],
          description: 'Response language (defaults to en).',
        },
        includeLiveStats: {
          type: 'boolean',
          description: 'Include cached live GitHub/npm version telemetry (defaults to false for instant response).',
        },
      },
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'get_project_xray',
    description:
      'Inspect the deep architectural blueprint (layers, engineering metrics, core architectural decision, declared trade-off, and ADRs) for a specific product or enterprise case study.',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          enum: ['gripm', 'dom', 'c3admin', 'eam', 'oss'],
          description: 'Project or architecture case identifier.',
        },
        lang: {
          type: 'string',
          enum: ['en', 'es'],
          description: 'Response language (defaults to en).',
        },
      },
      required: ['id'],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'get_resume',
    description:
      'Get the complete resume in clean Markdown format (plus official 1-page PDF URL) in English or Spanish.',
    inputSchema: {
      type: 'object',
      properties: {
        lang: {
          type: 'string',
          enum: ['en', 'es'],
          description: 'Resume language (defaults to en).',
        },
      },
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'evaluate_role_fit',
    description:
      'Evaluate fit against a job description or list of role requirements using deterministic, evidence-backed matching against Pablo published experience, projects, ADRs, and hard screening constraints (e.g. remote-only).',
    inputSchema: {
      type: 'object',
      properties: {
        roleTitle: {
          type: 'string',
          description: 'Target role title (e.g. "Staff Solutions Architect").',
        },
        requirements: {
          type: 'array',
          items: { type: 'string' },
          description: 'List of role requirements or skills to check against published evidence.',
        },
        jobDescription: {
          type: 'string',
          description: 'Optional raw job description text.',
        },
        lang: {
          type: 'string',
          enum: ['en', 'es'],
          description: 'Response language (defaults to en).',
        },
      },
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
] as const

export const MCP_RESOURCES = [
  {
    uri: 'pablorodz://profile',
    name: 'Full Structured Profile (JSON)',
    description: 'Complete profile, screening facts, experience, projects, X-Rays, skills matrix, and education.',
    mimeType: 'application/json',
  },
  {
    uri: 'pablorodz://screening',
    name: 'Recruiter Screening Fact Sheet (Markdown)',
    description: 'Work mode, hiring models, notice period, timezone overlap, languages, and target roles.',
    mimeType: 'text/markdown',
  },
  {
    uri: 'pablorodz://cv/en',
    name: 'Resume — English (Markdown)',
    description: 'Clean Markdown version of Pablo Javier Rodriguez resume in English.',
    mimeType: 'text/markdown',
  },
  {
    uri: 'pablorodz://cv/es',
    name: 'CV — Español (Markdown)',
    description: 'Versión en Markdown limpio del CV de Pablo Javier Rodríguez en español.',
    mimeType: 'text/markdown',
  },
  {
    uri: 'pablorodz://projects',
    name: 'Projects & Architecture X-Rays (JSON)',
    description: 'All shipped products, enterprise cases, architecture layers, trade-offs, and ADRs.',
    mimeType: 'application/json',
  },
] as const

export const MCP_PROMPTS = [
  {
    name: 'recruiter_brief',
    description: 'Generate a 60-second executive recruiter brief for Pablo Javier Rodriguez.',
    arguments: [
      {
        name: 'lang',
        description: 'Output language: en or es (default en).',
        required: false,
      },
    ],
  },
  {
    name: 'evaluate_for_role',
    description: 'Evaluate Pablo Javier Rodriguez fit against a specific Job Description.',
    arguments: [
      {
        name: 'job_description',
        description: 'The Job Description or key requirements to evaluate.',
        required: true,
      },
      {
        name: 'lang',
        description: 'Output language: en or es (default en).',
        required: false,
      },
    ],
  },
  {
    name: 'architecture_deep_dive',
    description: 'Inspect architectural decisions, trade-offs, and ADRs for a specific project.',
    arguments: [
      {
        name: 'project_id',
        description: 'One of: gripm, dom, c3admin, eam, oss.',
        required: true,
      },
    ],
  },
] as const

function jsonRpcError(
  id: string | number | null,
  code: number,
  message: string,
  data?: unknown
): JsonRpcResponse {
  return {
    jsonrpc: '2.0',
    id,
    error: data !== undefined ? { code, message, data } : { code, message },
  }
}

function jsonRpcResult(id: string | number | null, result: unknown): JsonRpcResponse {
  return {
    jsonrpc: '2.0',
    id,
    result,
  }
}

async function handleToolCall(
  name: string,
  rawArgs: Record<string, unknown> | undefined
): Promise<{ content: { type: 'text'; text: string }[]; isError?: boolean }> {
  const args = rawArgs ?? {}
  const lang = normalizeLang(typeof args.lang === 'string' ? args.lang : 'en')
  const siteUrl = getSiteUrl()

  switch (name) {
    case 'get_profile': {
      const full = buildAgentProfile(lang, undefined, siteUrl)
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                identity: full.identity,
                screening: full.screening,
                skillsMatrix: full.skillsMatrix,
                education: full.education,
                endpoints: full.endpoints,
              },
              null,
              2
            ),
          },
        ],
      }
    }

    case 'get_experience': {
      const full = buildAgentProfile(lang, undefined, siteUrl)
      const companyFilter = typeof args.company === 'string' ? args.company.trim().toLowerCase() : ''
      const topicFilter = typeof args.topic === 'string' ? args.topic.trim().toLowerCase() : ''

      const filtered = full.experience.filter((entry) => {
        if (companyFilter && !entry.company.toLowerCase().includes(companyFilter)) {
          return false
        }
        if (topicFilter) {
          const haystack = [entry.title, entry.company, entry.summary, ...entry.outcomes]
            .join(' ')
            .toLowerCase()
          if (!haystack.includes(topicFilter)) {
            return false
          }
        }
        return true
      })

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                count: filtered.length,
                experience: filtered,
              },
              null,
              2
            ),
          },
        ],
      }
    }

    case 'get_projects': {
      const includeLiveStats = args.includeLiveStats === true
      const liveStats = includeLiveStats ? await getAllProjectsLiveStats() : undefined
      const full = buildAgentProfile(lang, liveStats, siteUrl)
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                count: full.projects.length,
                projects: full.projects,
                xrayIds: Object.keys(full.xrays),
              },
              null,
              2
            ),
          },
        ],
      }
    }

    case 'get_project_xray': {
      const id = typeof args.id === 'string' ? args.id.trim() : ''
      const xray = buildProjectXRay(id, lang)
      if (!xray) {
        return {
          isError: true,
          content: [
            {
              type: 'text',
              text: `Unknown project id "${id}". Valid ids: gripm, dom, c3admin, eam, oss.`,
            },
          ],
        }
      }
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(xray, null, 2),
          },
        ],
      }
    }

    case 'get_resume': {
      const md = renderResumeMarkdown(lang, siteUrl)
      return {
        content: [
          {
            type: 'text',
            text: md,
          },
        ],
      }
    }

    case 'evaluate_role_fit': {
      const roleTitle = typeof args.roleTitle === 'string' ? args.roleTitle : undefined
      const jobDescription = typeof args.jobDescription === 'string' ? args.jobDescription : undefined
      const requirements = Array.isArray(args.requirements)
        ? args.requirements.filter((item): item is string => typeof item === 'string')
        : undefined

      const evaluation = evaluateRoleFit({
        roleTitle,
        requirements,
        jobDescription,
        lang,
      })

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(evaluation, null, 2),
          },
        ],
      }
    }

    default:
      return {
        isError: true,
        content: [
          {
            type: 'text',
            text: `Unknown tool "${name}". Call tools/list to inspect available tools.`,
          },
        ],
      }
  }
}

function handleResourceRead(uri: string) {
  const siteUrl = getSiteUrl()
  switch (uri) {
    case 'pablorodz://profile':
      return {
        contents: [
          {
            uri,
            mimeType: 'application/json',
            text: JSON.stringify(buildAgentProfile('en', undefined, siteUrl), null, 2),
          },
        ],
      }
    case 'pablorodz://screening':
      return {
        contents: [
          {
            uri,
            mimeType: 'text/markdown',
            text: renderScreeningMarkdown('en'),
          },
        ],
      }
    case 'pablorodz://cv/en':
      return {
        contents: [
          {
            uri,
            mimeType: 'text/markdown',
            text: renderResumeMarkdown('en', siteUrl),
          },
        ],
      }
    case 'pablorodz://cv/es':
      return {
        contents: [
          {
            uri,
            mimeType: 'text/markdown',
            text: renderResumeMarkdown('es', siteUrl),
          },
        ],
      }
    case 'pablorodz://projects': {
      const full = buildAgentProfile('en', undefined, siteUrl)
      return {
        contents: [
          {
            uri,
            mimeType: 'application/json',
            text: JSON.stringify({ projects: full.projects, xrays: full.xrays }, null, 2),
          },
        ],
      }
    }
    default:
      return null
  }
}

function handlePromptGet(name: string, args: Record<string, unknown> | undefined) {
  const lang = normalizeLang(typeof args?.lang === 'string' ? args.lang : 'en')

  switch (name) {
    case 'recruiter_brief':
      return {
        description: '60-second executive recruiter brief for Pablo Javier Rodriguez',
        messages: [
          {
            role: 'user',
            content: {
              type: 'text',
              text:
                lang === 'es'
                  ? 'Usá las tools get_profile y get_experience (lang: "es") para armar un briefing ejecutivo de 60 segundos sobre Pablo Javier Rodríguez: posicionamiento, resultados medibles clave, datos de screening (remoto, UTC-3, inglés B2, modalidades) y mejores roles donde encaja.'
                  : 'Use get_profile and get_experience (lang: "en") to build a concise 60-second recruiter brief for Pablo Javier Rodriguez: positioning, quantified outcomes, screening facts (remote-only, UTC-3, EN B2, hiring models), and best-fit roles.',
            },
          },
        ],
      }

    case 'evaluate_for_role': {
      const jd = typeof args?.job_description === 'string' ? args.job_description : ''
      if (!jd.trim()) return null
      return {
        description: 'Evidence-backed role fit evaluation against a Job Description',
        messages: [
          {
            role: 'user',
            content: {
              type: 'text',
              text:
                lang === 'es'
                  ? `Evaluá el fit de Pablo Javier Rodríguez para el siguiente JD usando evaluate_role_fit y get_project_xray si corresponde. Sé transparente con requisitos no verificados y respetá sus restricciones declaradas (solo remoto).\n\nJD:\n${jd}`
                  : `Evaluate Pablo Javier Rodriguez fit for the following JD using evaluate_role_fit and get_project_xray where relevant. Be transparent about unverified requirements and respect declared constraints (remote-only).\n\nJD:\n${jd}`,
            },
          },
        ],
      }
    }

    case 'architecture_deep_dive': {
      const projectId = typeof args?.project_id === 'string' ? args.project_id.trim() : 'gripm'
      return {
        description: `Architecture deep dive for ${projectId}`,
        messages: [
          {
            role: 'user',
            content: {
              type: 'text',
              text: `Call get_project_xray with id "${projectId}" and explain Pablo's architectural layers, core decision, declared trade-offs, ADRs, and what this signals for a Solutions / Product Architect role.`,
            },
          },
        ],
      }
    }

    default:
      return null
  }
}

/**
 * Process a single JSON-RPC 2.0 MCP message.
 * Returns null for notifications (which must receive HTTP 202 Accepted with no body).
 */
export async function handleMcpMessage(payload: unknown): Promise<JsonRpcResponse | null> {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return jsonRpcError(null, -32600, 'Invalid Request: expected a JSON-RPC 2.0 object.')
  }

  const req = payload as Partial<JsonRpcRequest>
  const hasId = Object.prototype.hasOwnProperty.call(req, 'id')
  const id = hasId ? (req.id ?? null) : null

  if (req.jsonrpc !== '2.0' || typeof req.method !== 'string') {
    return jsonRpcError(id, -32600, 'Invalid Request: jsonrpc must be "2.0" and method must be a string.')
  }

  // Notifications have no id and require no JSON-RPC response body
  if (!hasId) {
    return null
  }

  const params = req.params && typeof req.params === 'object' ? req.params : undefined

  switch (req.method) {
    case 'initialize': {
      const requestedVersion =
        typeof params?.protocolVersion === 'string' ? params.protocolVersion : DEFAULT_PROTOCOL_VERSION
      const negotiatedVersion = (SUPPORTED_PROTOCOL_VERSIONS as readonly string[]).includes(requestedVersion)
        ? requestedVersion
        : DEFAULT_PROTOCOL_VERSION

      return jsonRpcResult(id, {
        protocolVersion: negotiatedVersion,
        capabilities: {
          tools: { listChanged: false },
          resources: { subscribe: false, listChanged: false },
          prompts: { listChanged: false },
        },
        serverInfo: {
          name: 'pablorodz',
          version: pkg.version,
        },
        instructions: `Public read-only profile server for ${profile.name} (Solutions & Product Architect). All data is verified ground truth; never fabricate skills or experience not returned by these tools.`,
      })
    }

    case 'ping':
      return jsonRpcResult(id, {})

    case 'tools/list':
      return jsonRpcResult(id, { tools: MCP_TOOLS })

    case 'tools/call': {
      const toolName = typeof params?.name === 'string' ? params.name : ''
      if (!toolName) {
        return jsonRpcError(id, -32602, 'Invalid params: "name" is required for tools/call.')
      }
      const toolArgs =
        params?.arguments && typeof params.arguments === 'object'
          ? (params.arguments as Record<string, unknown>)
          : undefined
      const result = await handleToolCall(toolName, toolArgs)
      return jsonRpcResult(id, result)
    }

    case 'resources/list':
      return jsonRpcResult(id, { resources: MCP_RESOURCES })

    case 'resources/read': {
      const uri = typeof params?.uri === 'string' ? params.uri : ''
      if (!uri) {
        return jsonRpcError(id, -32602, 'Invalid params: "uri" is required for resources/read.')
      }
      const readResult = handleResourceRead(uri)
      if (!readResult) {
        return jsonRpcError(id, -32602, `Unknown resource URI: "${uri}".`)
      }
      return jsonRpcResult(id, readResult)
    }

    case 'prompts/list':
      return jsonRpcResult(id, { prompts: MCP_PROMPTS })

    case 'prompts/get': {
      const promptName = typeof params?.name === 'string' ? params.name : ''
      if (!promptName) {
        return jsonRpcError(id, -32602, 'Invalid params: "name" is required for prompts/get.')
      }
      const promptArgs =
        params?.arguments && typeof params.arguments === 'object'
          ? (params.arguments as Record<string, unknown>)
          : undefined
      const promptResult = handlePromptGet(promptName, promptArgs)
      if (!promptResult) {
        return jsonRpcError(id, -32602, `Unknown prompt or missing required arguments for "${promptName}".`)
      }
      return jsonRpcResult(id, promptResult)
    }

    default:
      return jsonRpcError(id, -32601, `Method not found: "${req.method}".`)
  }
}
