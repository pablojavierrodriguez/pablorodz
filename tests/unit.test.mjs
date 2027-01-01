import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { createRequire } from 'node:module'
import ts from 'typescript'

const require = createRequire(import.meta.url)
const ROOT = process.cwd()

function loadTsModule(relPath, mocks = {}) {
  const fullPath = path.resolve(ROOT, relPath)
  const source = fs.readFileSync(fullPath, 'utf8')
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
    fileName: fullPath,
  })

  const mod = { exports: {} }
  const customRequire = (spec) => {
    if (Object.prototype.hasOwnProperty.call(mocks, spec)) {
      return mocks[spec]
    }
    if (spec === '@/package.json') {
      return JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
    }
    if (spec.startsWith('./') || spec.startsWith('../')) {
      if (spec.endsWith('.json')) {
        const jsonCandidate = path.resolve(path.dirname(fullPath), spec)
        if (fs.existsSync(jsonCandidate)) {
          return JSON.parse(fs.readFileSync(jsonCandidate, 'utf8'))
        }
      }
      const candidate = path.resolve(path.dirname(fullPath), `${spec}.ts`)
      if (fs.existsSync(candidate)) {
        return loadTsModule(path.relative(ROOT, candidate), mocks)
      }
    }
    return require(spec)
  }

  const fn = vm.runInThisContext(
    `(function (exports, require, module, __filename, __dirname) {\n${outputText}\n})`,
    { filename: fullPath }
  )
  fn(mod.exports, customRequire, mod, fullPath, path.dirname(fullPath))
  return mod.exports
}

test('lockBodyScroll uses reference counting across overlapping overlays', () => {
  const fakeDoc = { body: { style: { overflow: 'auto' } } }
  const prevDoc = globalThis.document
  globalThis.document = fakeDoc

  try {
    const { lockBodyScroll } = loadTsModule('lib/modal-utils.ts')

    const unlockMenu = lockBodyScroll()
    assert.equal(fakeDoc.body.style.overflow, 'hidden')

    // Simulate opening Site Specs before mobile menu cleanup runs
    const unlockSpecs = lockBodyScroll()
    assert.equal(fakeDoc.body.style.overflow, 'hidden')

    // Mobile menu unmounts; body must stay locked while Site Specs is open
    unlockMenu()
    assert.equal(fakeDoc.body.style.overflow, 'hidden')

    // Idempotent second call must not underflow
    unlockMenu()
    assert.equal(fakeDoc.body.style.overflow, 'hidden')

    // Site Specs closes; previous overflow is restored
    unlockSpecs()
    assert.equal(fakeDoc.body.style.overflow, 'auto')
  } finally {
    if (prevDoc === undefined) delete globalThis.document
    else globalThis.document = prevDoc
  }
})

test('live-stats validates known project IDs and returns clean fallbacks for private repos', async () => {
  const liveStats = loadTsModule('lib/live-stats.ts')
  liveStats.clearLiveStatsCache()

  assert.equal(liveStats.isValidLiveProjectId('gripm'), true)
  assert.equal(liveStats.isValidLiveProjectId('dom'), true)
  assert.equal(liveStats.isValidLiveProjectId('c3admin'), true)
  assert.equal(liveStats.isValidLiveProjectId('nonexistent-id'), false)

  // Private repos should not issue network requests
  let fetchCalls = 0
  const origFetch = globalThis.fetch
  globalThis.fetch = async () => {
    fetchCalls += 1
    throw new Error('Unexpected fetch for private repo')
  }

  try {
    const domStats = await liveStats.getProjectLiveStats('dom')
    const c3Stats = await liveStats.getProjectLiveStats('c3admin')

    assert.equal(fetchCalls, 0)
    assert.equal(domStats.version, liveStats.getFallbackVersion('dom'))
    assert.equal(c3Stats.version, liveStats.getFallbackVersion('c3admin'))
    assert.equal(domStats.isLive, false)
    assert.equal(c3Stats.isLive, false)
  } finally {
    globalThis.fetch = origFetch
  }
})

test('live-stats does not pin failed fetches for 1 hour', async () => {
  const liveStats = loadTsModule('lib/live-stats.ts')
  liveStats.clearLiveStatsCache()

  const origFetch = globalThis.fetch
  const origNow = Date.now
  let now = 1_000_000
  let callCount = 0

  Date.now = () => now
  globalThis.fetch = async () => {
    callCount += 1
    return { ok: false, status: 503, json: async () => ({}) }
  }

  try {
    const first = await liveStats.getProjectLiveStats('pablorodz')
    assert.equal(first.isLive, false)
    const callsAfterFirst = callCount
    assert.ok(callsAfterFirst > 0)

    // Within 60s fallback TTL, uses cached fallback without hammering upstream
    now += 30_000
    await liveStats.getProjectLiveStats('pablorodz')
    assert.equal(callCount, callsAfterFirst)

    // After 61s, retries upstream instead of staying frozen for 1 hour
    now += 31_000
    await liveStats.getProjectLiveStats('pablorodz')
    assert.ok(callCount > callsAfterFirst)
  } finally {
    globalThis.fetch = origFetch
    Date.now = origNow
  }
})

test('live-stats route lowers CDN Cache-Control on aggregate endpoint when any public upstream fails', async () => {
  const liveStats = loadTsModule('lib/live-stats.ts')
  const makeRoute = () =>
    loadTsModule('app/api/live-stats/route.ts', {
      '@/lib/live-stats': liveStats,
      'next/server': {
        NextResponse: {
          json(body, init = {}) {
            return {
              status: init.status ?? 200,
              headers: init.headers ?? {},
              body,
            }
          },
        },
      },
    })

  const route = makeRoute()
  const req = { nextUrl: new URL('http://localhost/api/live-stats') }
  const origFetch = globalThis.fetch

  try {
    // 1. All public upstreams fail -> must NOT cache for 1 hour on CDN
    liveStats.clearLiveStatsCache()
    globalThis.fetch = async () => ({ ok: false, status: 503, json: async () => ({}) })

    const degradedRes = await route.GET(req)
    assert.equal(degradedRes.status, 200)
    assert.equal(degradedRes.headers['Cache-Control'], 'public, s-maxage=60, stale-while-revalidate=300')

    // 2. All public upstreams succeed (private repos stay isLive=false) -> 1h CDN cache
    liveStats.clearLiveStatsCache()
    globalThis.fetch = async (url) => {
      if (String(url).includes('registry.npmjs.org')) {
        return { ok: true, status: 200, json: async () => ({ version: '1.16.0' }) }
      }
      if (String(url).includes('/releases/latest')) {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            tag_name: 'v1.1.0',
            html_url: 'https://github.com/pablojavierrodriguez/pablorodz/releases/tag/v1.1.0',
            published_at: '2026-12-29T00:00:00Z',
          }),
        }
      }
      return {
        ok: true,
        status: 200,
        json: async () => ({ stargazers_count: 1, forks_count: 0 }),
      }
    }

    const healthyRes = await route.GET(req)
    assert.equal(healthyRes.status, 200)
    assert.equal(healthyRes.headers['Cache-Control'], 'public, s-maxage=3600, stale-while-revalidate=86400')
    assert.equal(healthyRes.body.dom.isLive, false)
    assert.equal(healthyRes.body.gripm.isLive, true)
  } finally {
    globalThis.fetch = origFetch
  }
})

test('agent-profile compiles SSOT into JSON, llms.txt, llms-full.txt, and deterministic role-fit evidence', () => {
  const agentProfile = loadTsModule('lib/agent-profile.ts')

  const enData = agentProfile.buildAgentProfile('en', undefined, 'https://pablorodz.vercel.app')
  assert.equal(enData.identity.handle, 'pablorodz')
  assert.equal(enData.screening.workMode, '100% Remote')
  assert.ok(enData.screening.languages.some((l) => l.cefr === 'B2'))
  assert.ok(enData.xrays.gripm.adrs.length > 0)
  assert.ok(enData.xrays.eam)
  assert.ok(enData.xrays.oss)

  const llms = agentProfile.renderLlmsTxt('https://pablorodz.vercel.app')
  assert.match(llms, /https:\/\/pablorodz\.vercel\.app\/mcp/)
  assert.match(llms, /https:\/\/pablorodz\.vercel\.app\/llms-full\.txt/)

  const llmsFull = agentProfile.renderLlmsFullTxt('en', 'https://pablorodz.vercel.app')
  assert.match(llmsFull, /ADR-0001/)
  assert.match(llmsFull, /BMC Helix/)
  assert.match(llmsFull, /Upper-Intermediate \(B2\)/)

  const fit = agentProfile.evaluateRoleFit({
    roleTitle: 'Staff Solutions Architect',
    requirements: ['TM Forum ODA', 'MCP', 'Quantum Computing'],
    jobDescription: 'Onsite role in Madrid requiring enterprise integrations',
    lang: 'en',
  })
  assert.ok(fit.hardConstraintFlags.length === 1)
  assert.ok(fit.matchedCompetencies.some((c) => c.id === 'telecom-oss-itsm'))
  assert.ok(fit.matchedCompetencies.some((c) => c.id === 'ai-mcp-agents'))
  assert.deepEqual(fit.unmatchedOrUnverifiedRequirements, ['Quantum Computing'])
})

test('mcp-server handles JSON-RPC 2.0 lifecycle, tools, resources, prompts, and errors', async () => {
  const mcp = loadTsModule('lib/mcp-server.ts')

  // 1. Initialize & protocol negotiation
  const initRes = await mcp.handleMcpMessage({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '1.0' } },
  })
  assert.equal(initRes.id, 1)
  assert.equal(initRes.result.protocolVersion, '2025-06-18')
  assert.equal(initRes.result.serverInfo.name, 'pablorodz')

  // 2. Notification returns null (-> HTTP 202)
  const notifRes = await mcp.handleMcpMessage({
    jsonrpc: '2.0',
    method: 'notifications/initialized',
  })
  assert.equal(notifRes, null)

  // 3. Tools list & call
  const toolsList = await mcp.handleMcpMessage({ jsonrpc: '2.0', id: 2, method: 'tools/list' })
  assert.equal(toolsList.result.tools.length, 6)

  const xrayCall = await mcp.handleMcpMessage({
    jsonrpc: '2.0',
    id: 3,
    method: 'tools/call',
    params: { name: 'get_project_xray', arguments: { id: 'gripm', lang: 'en' } },
  })
  const parsedXray = JSON.parse(xrayCall.result.content[0].text)
  assert.equal(parsedXray.id, 'gripm')
  assert.ok(parsedXray.adrs.length >= 4)

  const expCall = await mcp.handleMcpMessage({
    jsonrpc: '2.0',
    id: 4,
    method: 'tools/call',
    params: { name: 'get_experience', arguments: { topic: 'BMC Helix', lang: 'en' } },
  })
  const parsedExp = JSON.parse(expCall.result.content[0].text)
  assert.equal(parsedExp.count, 1)

  // 4. Resources & Prompts
  const resRead = await mcp.handleMcpMessage({
    jsonrpc: '2.0',
    id: 5,
    method: 'resources/read',
    params: { uri: 'pablorodz://screening' },
  })
  assert.match(resRead.result.contents[0].text, /100% Remote/)

  const promptGet = await mcp.handleMcpMessage({
    jsonrpc: '2.0',
    id: 6,
    method: 'prompts/get',
    params: { name: 'recruiter_brief', arguments: { lang: 'es' } },
  })
  assert.equal(promptGet.result.messages.length, 1)

  // 5. Method not found (-32601) and invalid params (-32602)
  const unknownMethod = await mcp.handleMcpMessage({ jsonrpc: '2.0', id: 7, method: 'unknown/method' })
  assert.equal(unknownMethod.error.code, -32601)

  const badResource = await mcp.handleMcpMessage({
    jsonrpc: '2.0',
    id: 8,
    method: 'resources/read',
    params: { uri: 'pablorodz://does-not-exist' },
  })
  assert.equal(badResource.error.code, -32602)
})

test('proxy negotiates Accept: text/markdown on / and attaches Link discovery headers', () => {
  const rewriteCalls = []
  const proxyMod = loadTsModule('proxy.ts', {
    'next/server': {
      NextResponse: {
        rewrite(url) {
          const headers = new Map()
          const res = {
            type: 'rewrite',
            url: String(url),
            headers: {
              set: (k, v) => headers.set(k, v),
              get: (k) => headers.get(k),
            },
          }
          rewriteCalls.push(res)
          return res
        },
        next() {
          const headers = new Map()
          return {
            type: 'next',
            headers: {
              set: (k, v) => headers.set(k, v),
              get: (k) => headers.get(k),
            },
            cookies: { set() {} },
          }
        },
      },
    },
  })

  const makeUrl = (raw) => {
    const u = new URL(raw)
    u.clone = () => makeUrl(u.toString())
    return u
  }

  // 1. Agent requesting Markdown on /
  const mdRes = proxyMod.proxy({
    nextUrl: makeUrl('https://pablorodz.vercel.app/'),
    headers: new Headers({ accept: 'text/markdown', 'accept-language': 'es-AR' }),
    cookies: { get: () => undefined },
  })
  assert.equal(mdRes.type, 'rewrite')
  assert.equal(mdRes.url, 'https://pablorodz.vercel.app/llms-full.txt?lang=es')
  assert.match(mdRes.headers.get('Link'), /\/llms\.txt/)

  // 2. Normal browser request on /
  const htmlRes = proxyMod.proxy({
    nextUrl: makeUrl('https://pablorodz.vercel.app/'),
    headers: new Headers({ accept: 'text/html' }),
    cookies: { get: () => undefined },
  })
  assert.equal(htmlRes.type, 'next')
  assert.match(htmlRes.headers.get('Link'), /\/mcp/)
  assert.equal(htmlRes.headers.get('Vary'), 'Accept')
})
