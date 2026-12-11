'use client'

import { useLanguage } from '@/lib/language-context'
import { profile } from '@/lib/content'
import { SiteSpecsTrigger } from '@/components/site-specs-modal'

export function Footer() {
  const { lang } = useLanguage()

  return (
    <footer className="border-t border-hairline py-10 bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-ink-muted">
        <div>
          <p className="text-ink-secondary font-medium">{profile.name}</p>
          <p className="mt-0.5">
            {lang === 'es'
              ? 'Solutions Architect & Product Builder'
              : 'Solutions Architect & Product Builder'}
          </p>
        </div>
        <div className="flex flex-col items-center sm:items-end gap-1">
          <div className="flex items-center gap-3">
            <SiteSpecsTrigger />
            <span>·</span>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink-primary transition-colors cursor-pointer"
            >
              GitHub
            </a>
            <span>·</span>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink-primary transition-colors cursor-pointer"
            >
              LinkedIn
            </a>
          </div>
          <p>© 2026 · Remote (UTC-3)</p>
        </div>
      </div>
    </footer>
  )
}
