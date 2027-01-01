import { type NextRequest } from 'next/server'
import { getSiteUrl } from '@/lib/content'
import { renderLlmsTxt } from '@/lib/agent-profile'
import { logAgentAccess } from '@/lib/agent-telemetry'

export async function GET(request: NextRequest) {
  const start = Date.now()
  const body = renderLlmsTxt(getSiteUrl())
  logAgentAccess({
    endpoint: '/llms.txt',
    httpMethod: 'GET',
    status: 200,
    userAgent: request.headers.get('user-agent'),
    durationMs: Date.now() - start,
  })
  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      'Access-Control-Allow-Origin': '*',
      'X-Robots-Tag': 'all',
    },
  })
}
