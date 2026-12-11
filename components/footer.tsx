'use client'

import { useLanguage } from '@/lib/language-context'
import { t } from '@/lib/translations'
import { profile } from '@/lib/content'

export function Footer() {
  const { lang } = useLanguage()

  return (
    <footer className="border-t border-hairline pt-10 pb-24 sm:pb-20 bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-ink-muted">
        <div>
          <p className="text-ink-primary font-medium">{profile.name}</p>
          <p className="text-ink-secondary mt-0.5">{t(lang, 'footer.role')}</p>
        </div>
        <div className="flex flex-col items-start sm:items-end gap-1.5">
          <div className="flex items-center gap-4">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] sm:min-h-0 text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer"
            >
              GitHub
            </a>
            <span className="text-hairline-strong">/</span>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] sm:min-h-0 text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer"
            >
              LinkedIn
            </a>
          </div>
          <p>{t(lang, 'footer.copyright')}</p>
        </div>
      </div>
    </footer>
  )
}
