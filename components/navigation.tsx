'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { MenuIcon, CloseIcon, DownloadIcon } from '@/components/icons'
import { useLanguage } from '@/lib/language-context'
import { getDictionary } from '@/lib/i18n'
import { LanguageSwitcher } from '@/components/language-switcher'
import { ThemeToggle } from '@/components/theme-toggle'
import { CommandPaletteTrigger } from '@/components/command-palette'
import { profile } from '@/lib/content'

export function Navigation() {
  const { lang } = useLanguage()
  const dict = getDictionary(lang).nav
  const [activeSection, setActiveSection] = useState<string>('')
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const cvHref = profile.cv[lang]

  const links = [
    { href: '#work', id: 'work', label: dict.work },
    { href: '#experience', id: 'experience', label: dict.trajectory },
    { href: '#contact', id: 'contact', label: dict.contact },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15)

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        setActiveSection('contact')
        return
      }

      const sectionIds = ['work', 'experience', 'contact']
      const scrollPosition = window.scrollY + 140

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

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('keydown', handleKeyDown)
    handleScroll()
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, id: string) => {
    e.preventDefault()
    setActiveSection(id)
    setMobileMenuOpen(false)

    const target = document.querySelector(href) as HTMLElement | null
    if (target) {
      const topOffset = target.getBoundingClientRect().top + window.scrollY - 72
      window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-canvas/85 backdrop-blur-md border-b transition-colors duration-150 ${
        scrolled ? 'border-hairline-strong' : 'border-hairline'
      }`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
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
          className="inline-flex items-center min-h-[44px] sm:min-h-0 font-mono text-sm font-medium text-ink-primary hover:text-accent transition-colors cursor-pointer"
          aria-label={dict.home}
        >
          <span>/{profile.handle}</span>
        </Link>

        <nav aria-label={dict.primaryNav} className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const isActive = activeSection === l.id
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleLinkClick(e, l.href, l.id)}
                className={`px-3 py-1.5 text-xs font-mono rounded-md transition-colors cursor-pointer ${
                  isActive
                    ? 'text-ink-primary bg-surface-1 font-medium'
                    : 'text-ink-secondary hover:text-ink-primary hover:bg-surface-1/60'
                }`}
              >
                {l.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <CommandPaletteTrigger />
          <a
            href={cvHref}
            download
            className="hidden sm:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md border border-hairline bg-surface-1 font-mono text-[11px] text-ink-secondary hover:text-ink-primary hover:border-hairline-strong transition-colors"
            title={dict.cvTitle}
          >
            <DownloadIcon size={12} />
            <span>{dict.cv}</span>
          </a>
          <ThemeToggle />
          <LanguageSwitcher />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? dict.closeMenu : dict.openMenu}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-hairline bg-surface-1 text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <CloseIcon size={16} /> : <MenuIcon size={16} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="md:hidden fixed inset-0 top-14 bg-black/55 backdrop-blur-[2px] -z-10"
          />
          <div
            id="mobile-nav"
            className="md:hidden border-t border-hairline border-b border-b-hairline-strong bg-canvas px-5 py-3 flex flex-col gap-1 shadow-[var(--shadow-overlay)]"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => handleLinkClick(e, l.href, l.id)}
                className="min-h-[44px] px-3 rounded-md font-mono text-sm text-ink-secondary hover:text-ink-primary hover:bg-surface-1 transition-colors flex items-center"
              >
                {l.label}
              </a>
            ))}
            <a
              href={cvHref}
              download
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] px-3 rounded-md font-mono text-sm text-accent hover:bg-surface-1 transition-colors inline-flex items-center gap-2 border-t border-hairline mt-1 pt-2"
            >
              <DownloadIcon size={14} />
              <span>{dict.downloadCv}</span>
            </a>
          </div>
        </>
      )}
    </header>
  )
}
