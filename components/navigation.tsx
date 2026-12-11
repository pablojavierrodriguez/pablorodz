'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { MenuIcon, CloseIcon } from '@/components/icons'
import { useLanguage } from '@/lib/language-context'
import { LanguageSwitcher } from '@/components/language-switcher'
import { ThemeToggle } from '@/components/theme-toggle'
import { CommandPaletteTrigger } from '@/components/command-palette'
import { profile } from '@/lib/content'

export function Navigation() {
  const { lang } = useLanguage()
  const [activeSection, setActiveSection] = useState<string>('')
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const links = [
    { href: '#work', id: 'work', label: lang === 'es' ? 'Trabajo' : 'Work' },
    { href: '#approach', id: 'approach', label: lang === 'es' ? 'Enfoque' : 'Approach' },
    { href: '#experience', id: 'experience', label: lang === 'es' ? 'Experiencia' : 'Experience' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15)
      const sectionIds = ['work', 'approach', 'experience', 'contact']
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
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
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
          className="font-mono text-sm font-medium text-ink-primary hover:text-accent transition-colors cursor-pointer"
          aria-label="Home"
        >
          /{profile.handle}
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const isActive = activeSection === l.id
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => handleLinkClick(e, l.href, l.id)}
                className={`px-3.5 py-1.5 text-xs font-mono rounded-md border transition-colors cursor-pointer ${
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

        <div className="flex items-center gap-2 shrink-0">
          <CommandPaletteTrigger />
          <ThemeToggle />
          <LanguageSwitcher />

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact', 'contact')}
            className="hidden sm:inline-flex items-center justify-center h-8 px-3.5 rounded-md text-xs font-mono font-medium bg-inverse text-ink-inverse hover:opacity-90 transition-opacity cursor-pointer"
          >
            {lang === 'es' ? 'Contacto' : 'Contact'}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-hairline bg-surface-1 text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <CloseIcon size={16} /> : <MenuIcon size={16} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-hairline bg-canvas px-5 py-3 flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => handleLinkClick(e, l.href, l.id)}
              className="px-3 py-2.5 rounded-md font-mono text-xs text-ink-secondary hover:text-ink-primary hover:bg-surface-1 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact', 'contact')}
            className="px-3 py-2.5 rounded-md font-mono text-xs text-accent hover:bg-surface-1 transition-colors"
          >
            {lang === 'es' ? 'Contacto' : 'Contact'}
          </a>
        </div>
      )}
    </header>
  )
}
