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
        <div className="flex items-center gap-3">
          <SiteSpecsTrigger />
          <span>·</span>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  )
}
