'use client'

import { useLanguage } from '@/lib/language-context'
import { getDictionary } from '@/lib/i18n'

export function SkipLink() {
  const { lang } = useLanguage()
  const dict = getDictionary(lang).nav

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-3 focus:py-2 focus:rounded-md focus:bg-inverse focus:text-ink-inverse focus:font-mono focus:text-xs"
    >
      {dict.skipToContent}
    </a>
  )
}
