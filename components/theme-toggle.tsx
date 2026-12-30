'use client'

import { useSyncExternalStore } from 'react'
import { useTheme } from '@/lib/theme-context'
import { useLanguage } from '@/lib/language-context'

const emptySubscribe = () => () => {}

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { lang } = useLanguage()
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false)

  const isLight = mounted && theme === 'light'
  const label = isLight
    ? lang === 'es'
      ? 'Cambiar a tema oscuro'
      : 'Switch to dark theme'
    : lang === 'es'
      ? 'Cambiar a tema claro'
      : 'Switch to light theme'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="inline-flex items-center justify-center w-11 h-11 sm:w-8 sm:h-8 rounded-md border border-hairline bg-surface-1 text-ink-secondary hover:text-ink-primary hover:border-hairline-strong transition-colors cursor-pointer"
    >
      {isLight ? (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      ) : (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      )}
    </button>
  )
}
