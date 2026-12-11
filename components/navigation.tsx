'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { MenuIcon, CloseIcon } from '@/components/icons'
import { useLanguage } from '@/lib/language-context'
import { t } from '@/lib/translations'
import { LanguageSwitcher } from '@/components/language-switcher'
import { profile } from '@/lib/content'

export function Navigation() {
  const { lang } = useLanguage()
  const [activeSection, setActiveSection] = useState<string>('')
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const links = [
    { href: '#cases', id: 'cases', label: lang === 'es' ? 'Casos ADR' : 'Case Studies' },
    { href: '#engineering', id: 'engineering', label: lang === 'es' ? 'Ingeniería' : 'Open Source' },
    { href: '#experience', id: 'experience', label: t(lang, 'nav.chronicle') },
    { href: '#principles', id: 'principles', label: t(lang, 'nav.principles') },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15)

      const sectionIds = ['cases', 'engineering', 'experience', 'principles', 'contact']
      const scrollPosition = window.scrollY + 120

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id)
            return
          }
        }
      }

      if (window.scrollY < 180) {
        setActiveSection('')
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, id: string) => {
    e.preventDefault()
    setActiveSection(id)
    setMobileMenuOpen(false)

    const target = document.querySelector(href) as HTMLElement | null
    if (target) {
      const heading = target.querySelector('h2') || target
      const topOffset = heading.getBoundingClientRect().top + window.scrollY - 96
      window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-canvas border-b transition-colors duration-150 ${
        scrolled ? 'border-hairline-strong' : 'border-hairline'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center shrink-0">
          <Link
            href="/"
            onClick={(e) => {
              if (typeof window !== 'undefined') {
                e.preventDefault()
                setActiveSection('')
                setMobileMenuOpen(false)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
            }}
            className="inline-flex items-center min-h-[44px] sm:min-h-0 py-1 font-mono text-sm font-medium text-ink-primary hover:text-accent transition-colors cursor-pointer"
            aria-label="Home"
          >
            /{profile.handle}
          </Link>
        </div>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const isActive = activeSection === l.id
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => handleLinkClick(e, l.href, l.id)}
                className={`px-3.5 py-1.5 text-xs font-mono rounded-[2px] border transition-colors cursor-pointer text-center min-w-[5.5rem] ${
                  isActive
                    ? 'text-ink-primary bg-surface-1 border-hairline-strong font-medium'
                    : 'text-ink-secondary border-transparent hover:text-ink-primary hover:bg-surface-1'
                }`}
              >
                {l.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <LanguageSwitcher />

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact', 'contact')}
            className={`hidden sm:inline-flex items-center justify-center px-3.5 py-1.5 rounded-[2px] text-xs font-mono font-medium transition-colors cursor-pointer whitespace-nowrap border ${
              activeSection === 'contact'
                ? 'bg-accent text-ink-inverse border-accent hover:bg-accent-hover'
                : 'bg-inverse text-ink-inverse border-inverse hover:bg-accent hover:border-accent'
            }`}
          >
            {t(lang, 'nav.contact')}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              lang === 'es'
                ? mobileMenuOpen
                  ? 'Cerrar menú'
                  : 'Abrir menú'
                : mobileMenuOpen
                  ? 'Close menu'
                  : 'Open menu'
            }
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-[2px] border border-hairline bg-surface-1 text-ink-secondary hover:text-ink-primary hover:border-hairline-strong transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <CloseIcon size={16} /> : <MenuIcon size={16} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-hairline bg-surface-1 px-5 py-4">
          <div className="flex flex-col divide-y divide-hairline border-y border-hairline">
            {links.map((l) => {
              const isActive = activeSection === l.id
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => handleLinkClick(e, l.href, l.id)}
                  className={`min-h-[44px] px-3 flex items-center text-sm font-mono transition-colors cursor-pointer ${
                    isActive
                      ? 'text-ink-primary bg-surface-2 font-medium border-l-2 border-l-accent'
                      : 'text-ink-secondary hover:text-ink-primary hover:bg-surface-2'
                  }`}
                >
                  {l.label}
                </a>
              )
            })}
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact', 'contact')}
              className={`min-h-[44px] px-3 flex items-center text-sm font-mono transition-colors cursor-pointer ${
                activeSection === 'contact'
                  ? 'text-accent bg-accent-subtle font-medium border-l-2 border-l-accent'
                  : 'text-ink-secondary hover:text-ink-primary hover:bg-surface-2'
              }`}
            >
              {t(lang, 'nav.contact')}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
