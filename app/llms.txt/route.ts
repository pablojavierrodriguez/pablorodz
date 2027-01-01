import { getSiteUrl } from '@/lib/content'
import { renderLlmsTxt } from '@/lib/agent-profile'

export async function GET() {
  const body = renderLlmsTxt(getSiteUrl())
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
