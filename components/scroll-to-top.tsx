'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '@/lib/language-context'
import { ArrowUpIcon } from '@/components/icons'

export function ScrollToTop() {
  const { lang } = useLanguage()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={lang === 'es' ? 'Volver al inicio' : 'Return to top'}
      className="fixed bottom-14 right-5 sm:right-6 z-40 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 px-3 py-2 rounded-[2px] bg-surface-1 border border-hairline-strong text-ink-secondary hover:text-ink-primary hover:bg-surface-2 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
    >
      <ArrowUpIcon size={14} />
      <span className="text-[11px] font-mono hidden sm:inline">
        {lang === 'es' ? 'Inicio' : 'Top'}
      </span>
    </button>
  )
}
