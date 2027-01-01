import { type NextRequest } from 'next/server'
import { getSiteUrl } from '@/lib/content'
import { normalizeLang, renderLlmsFullTxt } from '@/lib/agent-profile'
import { logAgentAccess } from '@/lib/agent-telemetry'

export async function GET(request: NextRequest) {
  const start = Date.now()
  const langParam = request.nextUrl.searchParams.get('lang')
  const lang = normalizeLang(langParam)
  const body = renderLlmsFullTxt(lang, getSiteUrl())

  logAgentAccess({
    endpoint: '/llms-full.txt',
    httpMethod: 'GET',
    status: 200,
    lang,
    userAgent: request.headers.get('user-agent'),
    durationMs: Date.now() - start,
  })

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      'Access-Control-Allow-Origin': '*',
      Vary: 'Accept, Accept-Language',
      'X-Robots-Tag': 'all',
    },
  })
}
