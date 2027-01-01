/**
 * lib/agent-telemetry.ts: Zero-dependency structured server-side telemetry
 * for AI agent endpoints (/mcp, /llms.txt, /llms-full.txt, /api/profile).
 * Emits single-line JSON logs queryable in Vercel Runtime Logs without PII.
 */

export interface AgentAccessEvent {
  endpoint: '/mcp' | '/llms.txt' | '/llms-full.txt' | '/api/profile' | '/.well-known/mcp.json'
  httpMethod: string
  status: number
  lang?: string
  rpcMethod?: string
  tool?: string
  resource?: string
  prompt?: string
  userAgent?: string | null
  durationMs?: number
}

function sanitizeUserAgent(ua: string | null | undefined): string {
  if (!ua) return 'unknown'
  return ua.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 120) || 'unknown'
}

export function logAgentAccess(event: AgentAccessEvent): void {
  // Skip noisy stdout during node:test runs
  if (process.env.NODE_TEST_CONTEXT) return

  const payload = {
    event: 'agent_access',
    ts: new Date().toISOString(),
    endpoint: event.endpoint,
    httpMethod: event.httpMethod,
    status: event.status,
    ...(event.lang ? { lang: event.lang } : {}),
    ...(event.rpcMethod ? { rpcMethod: event.rpcMethod } : {}),
    ...(event.tool ? { tool: event.tool } : {}),
    ...(event.resource ? { resource: event.resource } : {}),
    ...(event.prompt ? { prompt: event.prompt } : {}),
    ...(typeof event.durationMs === 'number' ? { durationMs: Math.round(event.durationMs) } : {}),
    userAgent: sanitizeUserAgent(event.userAgent),
  }

  console.info(JSON.stringify(payload))
}
