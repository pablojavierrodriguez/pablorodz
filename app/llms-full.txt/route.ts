import { type NextRequest } from 'next/server'
import { getSiteUrl } from '@/lib/content'
import { normalizeLang, renderLlmsFullTxt } from '@/lib/agent-profile'

export async function GET(request: NextRequest) {
  const langParam = request.nextUrl.searchParams.get('lang')
  const lang = normalizeLang(langParam)
  const body = renderLlmsFullTxt(lang, getSiteUrl())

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
