import { NextResponse, type NextRequest } from 'next/server'

const DISCOVERY_LINK_HEADER = [
  '</llms.txt>; rel="describedby"; type="text/markdown"',
  '</mcp>; rel="service"; type="application/json"',
  '</api/profile>; rel="alternate"; type="application/json"',
].join(', ')

function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false
  const lower = acceptHeader.toLowerCase()
  return lower.includes('text/markdown') || lower.includes('text/x-markdown')
}

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl
  const urlLang = searchParams.get('lang')
  const cookieLang = request.cookies.get('lang')?.value

  let resolvedLang: 'es' | 'en' = 'en'

  if (urlLang === 'es' || urlLang === 'en') {
    resolvedLang = urlLang
  } else if (cookieLang === 'es' || cookieLang === 'en') {
    resolvedLang = cookieLang
  } else {
    const accept = request.headers.get('accept-language')
    if (accept) {
      const lower = accept.toLowerCase()
      const enPos = lower.indexOf('en')
      const esPos = lower.indexOf('es')
      if (esPos !== -1 && (enPos === -1 || esPos < enPos)) {
        resolvedLang = 'es'
      }
    }
  }

  // Content negotiation for AI agents requesting Markdown directly from /
  if (pathname === '/' && prefersMarkdown(request.headers.get('accept'))) {
    const rewriteUrl = request.nextUrl.clone()
    rewriteUrl.pathname = '/llms-full.txt'
    if (resolvedLang === 'es') {
      rewriteUrl.searchParams.set('lang', 'es')
    }
    const mdResponse = NextResponse.rewrite(rewriteUrl)
    mdResponse.headers.set('Vary', 'Accept, Accept-Language')
    mdResponse.headers.set('Link', DISCOVERY_LINK_HEADER)
    return mdResponse
  }

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-lang', resolvedLang)

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })

  if (pathname === '/') {
    response.headers.set('Link', DISCOVERY_LINK_HEADER)
    response.headers.set('Vary', 'Accept')
  }

  // Keep cookie in sync so future reloads immediately have the preference
  if (cookieLang !== resolvedLang) {
    response.cookies.set('lang', resolvedLang, {
      path: '/',
      maxAge: 31536000,
      sameSite: 'lax',
    })
  }

  return response
}

export const config = {
  matcher: [
    '/((?!api|mcp|llms\\.txt|llms-full\\.txt|\\.well-known|_next/static|_next/image|images|cv|favicon.ico|apple-icon|icon|opengraph-image|twitter-image|robots.txt|sitemap.xml).*)',
  ],
}
