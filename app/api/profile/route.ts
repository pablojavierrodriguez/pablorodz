import { type NextRequest, NextResponse } from 'next/server'
import { getSiteUrl } from '@/lib/content'
import { buildAgentProfile, normalizeLang } from '@/lib/agent-profile'
import { logAgentAccess } from '@/lib/agent-telemetry'
import {
  getAllFallbackStats,
  getAllProjectsLiveStats,
  hasAllPublicLiveStats,
} from '@/lib/live-stats'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: CORS_HEADERS,
  })
}

export async function GET(request: NextRequest) {
  const start = Date.now()
  const lang = normalizeLang(request.nextUrl.searchParams.get('lang'))
  const includeLive = request.nextUrl.searchParams.get('live') !== '0'
  const siteUrl = getSiteUrl()

  try {
    const liveStats = includeLive ? await getAllProjectsLiveStats() : getAllFallbackStats()
    const payload = buildAgentProfile(lang, liveStats, siteUrl)
    const cacheControl =
      !includeLive || hasAllPublicLiveStats(liveStats)
        ? 'public, s-maxage=3600, stale-while-revalidate=86400'
        : 'public, s-maxage=60, stale-while-revalidate=300'

    logAgentAccess({
      endpoint: '/api/profile',
      httpMethod: 'GET',
      status: 200,
      lang,
      userAgent: request.headers.get('user-agent'),
      durationMs: Date.now() - start,
    })

    return NextResponse.json(payload, {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        'Cache-Control': cacheControl,
        Vary: 'Accept-Language',
      },
    })
  } catch (error: unknown) {
    if (
      error &&
      typeof error === 'object' &&
      'digest' in error &&
      typeof (error as { digest: unknown }).digest === 'string' &&
      (error as { digest: string }).digest.startsWith('NEXT_')
    ) {
      throw error
    }

    const fallbackStats = getAllFallbackStats()
    const payload = buildAgentProfile(lang, fallbackStats, siteUrl)
    return NextResponse.json(payload, {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        'Cache-Control': 'no-store',
      },
    })
  }
}
