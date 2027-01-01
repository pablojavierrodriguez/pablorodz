import { type NextRequest, NextResponse } from 'next/server'
import { getSiteUrl, profile } from '@/lib/content'
import { logAgentAccess } from '@/lib/agent-telemetry'
import pkg from '@/package.json'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS })
}

export async function GET(request: NextRequest) {
  const start = Date.now()
  const siteUrl = getSiteUrl()

  logAgentAccess({
    endpoint: '/.well-known/mcp.json',
    httpMethod: 'GET',
    status: 200,
    userAgent: request.headers.get('user-agent'),
    durationMs: Date.now() - start,
  })

  return NextResponse.json(
    {
      name: 'pablorodz',
      version: pkg.version,
      description: `Read-only recruiter & architecture profile MCP server for ${profile.name} (Solutions & Product Architect).`,
      transport: 'streamable-http',
      endpoint: `${siteUrl}/mcp`,
      aliasEndpoint: `${siteUrl}/api/mcp`,
      authentication: {
        type: 'none',
        readOnly: true,
      },
      protocolVersions: ['2025-06-18', '2025-03-26', '2024-11-05'],
      capabilities: {
        tools: [
          'get_profile',
          'get_experience',
          'get_projects',
          'get_project_xray',
          'get_resume',
          'evaluate_role_fit',
        ],
        resources: [
          'pablorodz://profile',
          'pablorodz://screening',
          'pablorodz://cv/en',
          'pablorodz://cv/es',
          'pablorodz://projects',
        ],
        prompts: ['recruiter_brief', 'evaluate_for_role', 'architecture_deep_dive'],
      },
      alternates: {
        llmsTxt: `${siteUrl}/llms.txt`,
        llmsFullTxt: `${siteUrl}/llms-full.txt`,
        profileJson: `${siteUrl}/api/profile`,
      },
    },
    {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    }
  )
}
