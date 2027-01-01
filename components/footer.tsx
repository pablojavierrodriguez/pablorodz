'use client'

import { useLanguage } from '@/lib/language-context'
import { getDictionary } from '@/lib/i18n'
import { profile } from '@/lib/content'
import { SiteSpecsTrigger } from '@/components/site-specs-modal'
import { AgentConnectTrigger } from '@/components/agent-connect-modal'

export function Footer() {
  const { lang } = useLanguage()
  const dict = getDictionary(lang).footer

  return (
    <footer className="border-t border-hairline pt-6 pb-5 sm:py-6 bg-canvas">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-4 text-xs font-mono text-ink-muted">
        <div className="text-center sm:text-left">
          <p className="text-ink-secondary font-medium">{profile.name}</p>
          <p className="mt-0.5">{dict.role}</p>
        </div>
        <div className="flex items-center gap-3">
          <AgentConnectTrigger />
          <span>·</span>
          <SiteSpecsTrigger />
          <span>·</span>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  )
}
