import type { Metadata } from 'next'
import { IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google'
import { cookies, headers } from 'next/headers'
import './globals.css'
import { LanguageProvider } from '@/lib/language-context'
import { ThemeProvider } from '@/lib/theme-context'
import { getSiteUrl, profile } from '@/lib/content'
import type { Language } from '@/lib/translations'
import { Analytics } from '@vercel/analytics/next'

const ibmPlexSans = IBM_Plex_Sans({
  variable: '--font-ibm-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  variable: '--font-ibm-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
})

const siteUrl = getSiteUrl()
const metaDescription =
  'Solutions Architect & Product Builder. API-first workflows, System of Record boundaries, event-driven enterprise integrations, and open-source developer tooling (gripm).'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} · Solutions Architect & Product Builder`,
    template: `%s | ${profile.name}`,
  },
  description: metaDescription,
  keywords: [
    'Pablo Javier Rodríguez',
    'pablorodz',
    'Solutions Architect',
    'Integration Architect',
    'Product Builder',
    'API-First Workflows',
    'Event-Driven Integrations',
    'System of Record',
    'Model Context Protocol',
    'MCP',
    'Local-First Software',
    'TypeScript',
    'gripm',
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/',
      'es-AR': '/?lang=es',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['es_AR'],
    url: siteUrl,
    siteName: `${profile.name} · Solutions Architect & Product Builder`,
    title: `${profile.name} · Solutions Architect & Product Builder`,
    description: metaDescription,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} · Solutions Architect & Product Builder`,
    description: metaDescription,
    creator: '@pablitorodz',
    site: '@pablitorodz',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: `${profile.name} · Solutions Architect & Product Builder`,
      description: metaDescription,
      publisher: {
        '@id': `${siteUrl}/#person`,
      },
      inLanguage: ['en-US', 'es-AR'],
    },
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: profile.name,
      alternateName: ['Pablo Rodríguez', profile.handle],
      jobTitle: 'Solutions Architect & Product Builder',
      description: metaDescription,
      url: siteUrl,
      image: `${siteUrl}${profile.avatar}`,
      email: `mailto:${profile.email}`,
      sameAs: [
        profile.links.github,
        profile.links.linkedin,
        profile.links.x,
        profile.links.instagram,
      ],
      worksFor: {
        '@type': 'Organization',
        name: 'Personal (Telecom Argentina)',
        url: 'https://institucional.telecom.com.ar',
      },
      alumniOf: [
        {
          '@type': 'CollegeOrUniversity',
          name: 'Universidad Nacional de Lomas de Zamora (UNLZ)',
        },
      ],
      knowsAbout: [
        'Solutions Architecture',
        'Enterprise Integrations',
        'Event-Driven Architecture',
        'API-First Workflows',
        'System of Record Boundaries',
        'Model Context Protocol (MCP)',
        'Local-First Software',
        'TypeScript',
        'Next.js',
      ],
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'AR',
      },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: `${profile.name} · Profile`,
      isPartOf: {
        '@id': `${siteUrl}/#website`,
      },
      mainEntity: {
        '@id': `${siteUrl}/#person`,
      },
    },
  ],
}

export const instant = false

async function resolveInitialLang(): Promise<Language> {
  try {
    const headersList = await headers()
    const headerLang = headersList.get('x-lang') as Language | null
    if (headerLang === 'es' || headerLang === 'en') return headerLang

    const cookieStore = await cookies()
    const cookieLang = cookieStore.get('lang')?.value as Language | undefined
    if (cookieLang === 'es' || cookieLang === 'en') return cookieLang

    const accept = headersList.get('accept-language')
    if (accept) {
      const lower = accept.toLowerCase()
      const enPos = lower.indexOf('en')
      const esPos = lower.indexOf('es')
      if (enPos !== -1 && (esPos === -1 || enPos < esPos)) {
        return 'en'
      }
      if (esPos !== -1) {
        return 'es'
      }
    }
  } catch {
    // Fallback during static generation
  }
  return 'en'
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const initialLang = await resolveInitialLang()

  return (
    <html
      lang={initialLang}
      suppressHydrationWarning
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink-primary font-sans selection:bg-accent-subtle selection:text-ink-primary overflow-x-hidden">
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('pablorodz_theme')==='light'){document.documentElement.dataset.theme='light'}}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <LanguageProvider initialLang={initialLang}>{children}</LanguageProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
