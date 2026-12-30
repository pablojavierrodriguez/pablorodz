'use client'

import { useLanguage } from '@/lib/language-context'

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage()

  return (
    <button
      type="button"
      onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
      className="inline-flex items-center justify-center h-11 min-w-11 sm:h-8 sm:min-w-8 px-2.5 rounded-md text-xs font-mono font-medium border border-hairline bg-surface-1 text-ink-secondary hover:text-ink-primary hover:border-hairline-strong transition-colors cursor-pointer"
      aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
    >
      {lang === 'es' ? 'EN' : 'ES'}
    </button>
  )
}
