'use client'

import { profile } from '@/lib/content'
import { SiteSpecsTrigger } from '@/components/site-specs-modal'

export function Footer() {
  return (
    <footer className="border-t border-hairline py-6 bg-canvas">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-ink-muted">
        <p className="text-ink-secondary">{profile.name}</p>
        <div className="flex items-center gap-3">
          <SiteSpecsTrigger />
          <span>·</span>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  )
}
