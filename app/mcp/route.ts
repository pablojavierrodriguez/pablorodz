import { type NextRequest, NextResponse } from 'next/server'
import { getSiteUrl } from '@/lib/content'
import { handleMcpMessage, MAX_MCP_BODY_BYTES } from '@/lib/mcp-server'
import { logAgentAccess } from '@/lib/agent-telemetry'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version',
  'Access-Control-Expose-Headers': 'Mcp-Session-Id, MCP-Protocol-Version',
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: CORS_HEADERS,
  })
}

export async function GET() {
  const siteUrl = getSiteUrl()
  return NextResponse.json(
    {
      error: 'Method Not Allowed',
      message: 'This is a stateless Streamable HTTP MCP endpoint. Send JSON-RPC 2.0 requests via POST.',
      discovery: `${siteUrl}/.well-known/mcp.json`,
      llmsTxt: `${siteUrl}/llms.txt`,
    },
    {
      status: 405,
      headers: {
        ...CORS_HEADERS,
        Allow: 'POST, OPTIONS',
        'Cache-Control': 'no-store',
      },
    }
  )
}

export async function POST(request: NextRequest) {
  const start = Date.now()
  const userAgent = request.headers.get('user-agent')

  let rawText: string
  try {
    rawText = await request.text()
  } catch {
    return NextResponse.json(
      {
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error: unable to read request body.' },
      },
      {
        status: 400,
        headers: { ...CORS_HEADERS, 'Cache-Control': 'no-store' },
      }
    )
  }

  if (Buffer.byteLength(rawText, 'utf8') > MAX_MCP_BODY_BYTES) {
    return NextResponse.json(
      {
        jsonrpc: '2.0',
        id: null,
        error: { code: -32600, message: 'Payload too large (max 16 KB).' },
      },
      {
        status: 413,
        headers: { ...CORS_HEADERS, 'Cache-Control': 'no-store' },
      }
    )
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(rawText)
  } catch {
    return NextResponse.json(
      {
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error: invalid JSON.' },
      },
      {
        status: 400,
        headers: { ...CORS_HEADERS, 'Cache-Control': 'no-store' },
      }
    )
  }

  const rpcObj = parsed && typeof parsed === 'object' && !Array.isArray(parsed)
    ? (parsed as { method?: unknown; params?: Record<string, unknown> })
    : undefined
  const rpcMethod = typeof rpcObj?.method === 'string' ? rpcObj.method : undefined
  const rpcParams = rpcObj?.params && typeof rpcObj.params === 'object' ? rpcObj.params : undefined
  const tool = rpcMethod === 'tools/call' && typeof rpcParams?.name === 'string' ? rpcParams.name : undefined
  const resource = rpcMethod === 'resources/read' && typeof rpcParams?.uri === 'string' ? rpcParams.uri : undefined
  const prompt = rpcMethod === 'prompts/get' && typeof rpcParams?.name === 'string' ? rpcParams.name : undefined

  const response = await handleMcpMessage(parsed)
  if (response === null) {
    logAgentAccess({
      endpoint: '/mcp',
      httpMethod: 'POST',
      status: 202,
      rpcMethod,
      userAgent,
      durationMs: Date.now() - start,
    })
    return new NextResponse(null, {
      status: 202,
      headers: { ...CORS_HEADERS, 'Cache-Control': 'no-store' },
    })
  }

  logAgentAccess({
    endpoint: '/mcp',
    httpMethod: 'POST',
    status: 200,
    rpcMethod,
    tool,
    resource,
    prompt,
    userAgent,
    durationMs: Date.now() - start,
  })

  return NextResponse.json(response, {
    status: 200,
    headers: {
      ...CORS_HEADERS,
      'Cache-Control': 'no-store',
    },
  })
}
