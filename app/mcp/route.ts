import { type NextRequest, NextResponse } from 'next/server'
import { getSiteUrl } from '@/lib/content'
import { handleMcpMessage, MAX_MCP_BODY_BYTES } from '@/lib/mcp-server'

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

  const response = await handleMcpMessage(parsed)
  if (response === null) {
    return new NextResponse(null, {
      status: 202,
      headers: { ...CORS_HEADERS, 'Cache-Control': 'no-store' },
    })
  }

  return NextResponse.json(response, {
    status: 200,
    headers: {
      ...CORS_HEADERS,
      'Cache-Control': 'no-store',
    },
  })
}
