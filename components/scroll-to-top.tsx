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
      setVisible(window.scrollY > 400)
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
      className="fixed bottom-6 right-6 z-40 h-[34px] px-3 rounded-md bg-surface-1/90 backdrop-blur-md border border-hairline-strong text-ink-secondary hover:text-ink-primary hover:bg-surface-2 transition-colors flex items-center gap-1.5 cursor-pointer font-mono text-[11px]"
    >
      <span>↑</span>
      <span className="hidden sm:inline">{dict.label}</span>
    </button>
  )
}
