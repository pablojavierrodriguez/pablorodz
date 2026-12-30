'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '@/lib/language-context'
import { getDictionary } from '@/lib/i18n'

export function ScrollToTop() {
  const { lang } = useLanguage()
  const dict = getDictionary(lang).scrollTop
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 700)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={dict.ariaLabel}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-11 h-11 sm:w-auto sm:h-[34px] sm:px-3 rounded-full sm:rounded-md bg-surface-1/90 backdrop-blur-md border border-hairline-strong text-ink-secondary hover:text-ink-primary hover:bg-surface-2 transition-colors flex items-center justify-center gap-1.5 cursor-pointer font-mono text-xs sm:text-[11px] shadow-md sm:shadow-none"
    >
      <span>↑</span>
      <span className="hidden sm:inline">{dict.label}</span>
    </button>
  )
}
