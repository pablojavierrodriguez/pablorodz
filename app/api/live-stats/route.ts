import { type NextRequest, NextResponse } from 'next/server'
import {
  getAllProjectsLiveStats,
  getProjectLiveStats,
  getAllFallbackStats,
  getFallbackStats,
  isValidLiveProjectId,
  hasAllPublicLiveStats,
} from '@/lib/live-stats'

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get('id')

  try {
    if (id !== null) {
      if (!isValidLiveProjectId(id)) {
        return NextResponse.json(
          { error: 'Unknown project id' },
          {
            status: 404,
            headers: {
              'Cache-Control': 'no-store',
            },
          }
        )
      }

      const stats = await getProjectLiveStats(id)
      return NextResponse.json(stats, {
        headers: {
          'Cache-Control': stats.isLive
            ? 'public, s-maxage=3600, stale-while-revalidate=86400'
            : 'public, s-maxage=60, stale-while-revalidate=300',
        },
      })
    }

    const allStats = await getAllProjectsLiveStats()
    const allPublicLive = hasAllPublicLiveStats(allStats)
    return NextResponse.json(allStats, {
      headers: {
        'Cache-Control': allPublicLive
          ? 'public, s-maxage=3600, stale-while-revalidate=86400'
          : 'public, s-maxage=60, stale-while-revalidate=300',
      },
    })
  } catch (error: unknown) {
    // Rethrow Next.js internal control flow errors (prerender bailouts, redirects)
    if (
      error &&
      typeof error === 'object' &&
      'digest' in error &&
      typeof (error as { digest: unknown }).digest === 'string' &&
      (error as { digest: string }).digest.startsWith('NEXT_')
    ) {
      throw error
    }

    console.error('Error in /api/live-stats route handler:', error)
    const fallbackBody = id && isValidLiveProjectId(id) ? getFallbackStats(id) : getAllFallbackStats()
    return NextResponse.json(fallbackBody, {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
      },
    })
  }
}
