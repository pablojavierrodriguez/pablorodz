/**
 * lib/live-stats.ts: The "Living" System Engine.
 * Fetches public metadata from GitHub and NPM registries with caching and graceful fallbacks.
 */

import { systems } from './content'
import pkg from '@/package.json'

export interface ProjectLiveStats {
  id: string
  name: string
  stars: number | null
  forks: number | null
  version: string
  releaseTag: string | null
  releaseUrl: string | null
  publishedAt: string | null
  npmVersion: string | null
  isLive: boolean
  lastUpdated: string | null
  sourceUrls?: {
    github?: string
    npm?: string
  }
}

export interface LiveProjectSource {
  id: string
  githubRepo?: string
  npmPackage?: string
  fallbackVersion: string
}

export const LIVE_PROJECT_SOURCES: Record<string, LiveProjectSource> = {
  pablorodz: {
    id: 'pablorodz',
    githubRepo: 'pablojavierrodriguez/pablorodz',
    fallbackVersion: pkg.version,
  },
  gripm: {
    id: 'gripm',
    githubRepo: 'pablojavierrodriguez/gripm',
    npmPackage: '@gripm/board',
    fallbackVersion: '1.16.0',
  },
  'gripm-playbook': {
    id: 'gripm-playbook',
    githubRepo: 'pablojavierrodriguez/gripm-playbook',
    npmPackage: '@gripm/playbook',
    fallbackVersion: '3.4.0',
  },
  dom: {
    id: 'dom',
    fallbackVersion: '0.29.3',
  },
  c3admin: {
    id: 'c3admin',
    fallbackVersion: '0.17.0',
  },
}

export function getFallbackVersion(id: string): string {
  return LIVE_PROJECT_SOURCES[id]?.fallbackVersion ?? '1.0.0'
}

export function isValidLiveProjectId(id: string): boolean {
  return Boolean(LIVE_PROJECT_SOURCES[id]) || systems.some((s) => s.id === id)
}

export function hasAllPublicLiveStats(allStats: Record<string, ProjectLiveStats>): boolean {
  const publicIds = Object.values(LIVE_PROJECT_SOURCES)
    .filter((source) => Boolean(source.githubRepo || source.npmPackage))
    .map((source) => source.id)

  return publicIds.every((id) => Boolean(allStats[id]?.isLive))
}

/**
 * In-memory cache for live stats to prevent duplicate fetches within the same runtime.
 */
interface CacheEntry {
  data: ProjectLiveStats
  timestamp: number
  ttl: number
}

const memoryCache = new Map<string, CacheEntry>()
const CACHE_TTL_MS = 60 * 60 * 1000 // 1 hour for live data
const FALLBACK_TTL_MS = 60 * 1000 // 60 seconds when upstream failed

export function clearLiveStatsCache(): void {
  memoryCache.clear()
}

/**
 * Return curated fallback data extracted from lib/content.ts.
 */
export function getFallbackStats(id: string): ProjectLiveStats {
  const sys = systems.find((s) => s.id === id)
  const source = LIVE_PROJECT_SOURCES[id]

  // Extract version from content.ts lifecycle if available, otherwise use source fallback
  let fallbackVersion = source?.fallbackVersion ?? '1.0.0'
  if (sys?.lifecycle?.en) {
    const match = sys.lifecycle.en.match(/v?([0-9]+\.[0-9]+(\.[0-9]+)?)/)
    if (match?.[1]) {
      fallbackVersion = match[1]
    }
  }

  return {
    id,
    name: sys?.name ?? id,
    stars: null,
    forks: null,
    version: fallbackVersion,
    releaseTag: fallbackVersion ? `v${fallbackVersion.replace(/^v/, '')}` : null,
    releaseUrl: source?.githubRepo ? `https://github.com/${source.githubRepo}/releases` : null,
    publishedAt: null,
    npmVersion: source?.npmPackage ? fallbackVersion : null,
    isLive: false,
    lastUpdated: null,
    sourceUrls: {
      github: sys?.links?.github ?? (source?.githubRepo ? `https://github.com/${source.githubRepo}` : undefined),
      npm: sys?.links?.npm,
    },
  }
}

/**
 * Returns default fallback stats for all registered systems and live sources.
 */
export function getAllFallbackStats(): Record<string, ProjectLiveStats> {
  const result: Record<string, ProjectLiveStats> = {}
  for (const id of Object.keys(LIVE_PROJECT_SOURCES)) {
    result[id] = getFallbackStats(id)
  }
  for (const sys of systems) {
    if (!result[sys.id]) {
      result[sys.id] = getFallbackStats(sys.id)
    }
  }
  return result
}

/**
 * Fetch GitHub repository stars and forks with timeout and cache.
 */
export async function fetchGitHubRepo(repo: string): Promise<{ stars: number; forks: number } | null> {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
  const timeoutId = controller ? setTimeout(() => controller.abort(), 4000) : null

  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'pablorodz-portfolio/1.0',
    }
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
    }

    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers,
      next: { revalidate: 3600 },
      signal: controller?.signal,
    })

    if (!res.ok) {
      return null
    }

    const data = await res.json()
    return {
      stars: typeof data.stargazers_count === 'number' ? data.stargazers_count : 0,
      forks: typeof data.forks_count === 'number' ? data.forks_count : 0,
    }
  } catch {
    return null
  } finally {
    if (timeoutId) clearTimeout(timeoutId)
  }
}

export interface GitHubReleaseInfo {
  tagName: string
  htmlUrl: string | null
  publishedAt: string | null
}

/**
 * Fetch latest release tag from GitHub releases or tags.
 */
export async function fetchLatestRelease(repo: string): Promise<GitHubReleaseInfo | null> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'pablorodz-portfolio/1.0',
  }
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  }

  // 1. Try releases/latest
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
  const timeoutId = controller ? setTimeout(() => controller.abort(), 4000) : null
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers,
      next: { revalidate: 3600 },
      signal: controller?.signal,
    })

    if (res.ok) {
      const data = await res.json()
      if (data?.tag_name) {
        return {
          tagName: String(data.tag_name),
          htmlUrl: typeof data.html_url === 'string' ? data.html_url : null,
          publishedAt: typeof data.published_at === 'string' ? data.published_at : null,
        }
      }
    }
  } catch {
    // Fall through to tags lookup
  } finally {
    if (timeoutId) clearTimeout(timeoutId)
  }

  // 2. Fallback: query tags list
  const tagsController = typeof AbortController !== 'undefined' ? new AbortController() : null
  const tagsTimeout = tagsController ? setTimeout(() => tagsController.abort(), 4000) : null
  try {
    const tagsRes = await fetch(`https://api.github.com/repos/${repo}/tags`, {
      headers,
      next: { revalidate: 3600 },
      signal: tagsController?.signal,
    })

    if (tagsRes.ok) {
      const tags = await tagsRes.json()
      if (Array.isArray(tags) && tags.length > 0 && tags[0]?.name) {
        const tagName = String(tags[0].name)
        return {
          tagName,
          htmlUrl: `https://github.com/${repo}/releases/tag/${encodeURIComponent(tagName)}`,
          publishedAt: null,
        }
      }
    }

    return null
  } catch {
    return null
  } finally {
    if (tagsTimeout) clearTimeout(tagsTimeout)
  }
}

/**
 * Fetch latest version from NPM registry.
 */
export async function fetchNpmLatestVersion(packageName: string): Promise<string | null> {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
  const timeoutId = controller ? setTimeout(() => controller.abort(), 4000) : null

  try {
    // NPM scoped package URLs work cleanly with raw path or encoded slash
    const url = `https://registry.npmjs.org/${packageName}/latest`

    const res = await fetch(url, {
      headers: {
        Accept: 'application/json',
      },
      next: { revalidate: 3600 },
      signal: controller?.signal,
    })

    if (!res.ok) {
      return null
    }

    const data = await res.json()
    return typeof data?.version === 'string' ? data.version : null
  } catch {
    return null
  } finally {
    if (timeoutId) clearTimeout(timeoutId)
  }
}

/**
 * Get live stats for a single project ID, with in-memory caching and fallback.
 */
export async function getProjectLiveStats(id: string): Promise<ProjectLiveStats> {
  const fallback = getFallbackStats(id)
  const source = LIVE_PROJECT_SOURCES[id]

  if (!source) {
    return fallback
  }

  // Check memory cache
  const cached = memoryCache.get(id)
  if (cached && Date.now() - cached.timestamp < cached.ttl) {
    return cached.data
  }

  try {
    const promises: [
      Promise<{ stars: number; forks: number } | null>,
      Promise<GitHubReleaseInfo | null>,
      Promise<string | null>,
    ] = [
      source.githubRepo ? fetchGitHubRepo(source.githubRepo) : Promise.resolve(null),
      source.githubRepo ? fetchLatestRelease(source.githubRepo) : Promise.resolve(null),
      source.npmPackage ? fetchNpmLatestVersion(source.npmPackage) : Promise.resolve(null),
    ]

    const [repoResult, releaseResult, npmResult] = await Promise.allSettled(promises)

    const repoData = repoResult.status === 'fulfilled' ? repoResult.value : null
    const releaseInfo = releaseResult.status === 'fulfilled' ? releaseResult.value : null
    const releaseTag = releaseInfo?.tagName ?? null
    const npmVersion = npmResult.status === 'fulfilled' ? npmResult.value : null

    const hasLiveData = repoData !== null || releaseTag !== null || npmVersion !== null

    let resolvedVersion = fallback.version
    if (npmVersion) {
      resolvedVersion = npmVersion
    } else if (releaseTag) {
      resolvedVersion = releaseTag.replace(/^v/, '')
    }

    const liveStats: ProjectLiveStats = {
      id,
      name: fallback.name,
      stars: repoData?.stars ?? null,
      forks: repoData?.forks ?? null,
      version: resolvedVersion,
      releaseTag: releaseTag ?? (resolvedVersion ? `v${resolvedVersion}` : null),
      releaseUrl: releaseInfo?.htmlUrl ?? fallback.releaseUrl,
      publishedAt: releaseInfo?.publishedAt ?? null,
      npmVersion: npmVersion ?? fallback.npmVersion,
      isLive: hasLiveData,
      lastUpdated: hasLiveData ? new Date().toISOString() : null,
      sourceUrls: fallback.sourceUrls,
    }

    memoryCache.set(id, {
      data: liveStats,
      timestamp: Date.now(),
      ttl: hasLiveData ? CACHE_TTL_MS : FALLBACK_TTL_MS,
    })
    return liveStats
  } catch (error) {
    console.warn(`[live-stats] Error fetching stats for ${id}, using fallback:`, error)
    return fallback
  }
}

/**
 * Get live stats for all systems, returning a record keyed by project ID.
 */
export async function getAllProjectsLiveStats(): Promise<Record<string, ProjectLiveStats>> {
  const result: Record<string, ProjectLiveStats> = {}
  const sourceKeys = Object.keys(LIVE_PROJECT_SOURCES)

  const entries = await Promise.all(
    sourceKeys.map(async (id) => {
      const stats = await getProjectLiveStats(id)
      return [id, stats] as const
    })
  )

  for (const [id, stats] of entries) {
    result[id] = stats
  }

  // Populate remaining systems that don't have public live sources
  for (const sys of systems) {
    if (!result[sys.id]) {
      result[sys.id] = getFallbackStats(sys.id)
    }
  }

  return result
}
