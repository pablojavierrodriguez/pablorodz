'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { MenuIcon, CloseIcon, DownloadIcon } from '@/components/icons'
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

  const cvHref = profile.cv[lang]

  const links = [
    { href: '#work', id: 'work', label: lang === 'es' ? 'Trabajo' : 'Work' },
    { href: '#experience', id: 'experience', label: lang === 'es' ? 'Recorrido' : 'Trajectory' },
    { href: '#contact', id: 'contact', label: lang === 'es' ? 'Contacto' : 'Contact' },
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
          className="inline-flex items-center gap-2.5 font-mono text-sm font-medium text-ink-primary hover:text-accent transition-colors cursor-pointer"
          aria-label={lang === 'es' ? 'Inicio' : 'Home'}
        >
          <Image
            src={profile.avatar}
            alt={profile.name}
            width={22}
            height={22}
            className="w-[22px] h-[22px] rounded-full object-cover border border-hairline-strong"
            priority
          />
          <span>/{profile.handle}</span>
        </Link>

        <nav aria-label={lang === 'es' ? 'Navegación principal' : 'Primary'} className="hidden md:flex items-center gap-1">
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

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <CommandPaletteTrigger />
          <a
            href={cvHref}
            download
            className="hidden sm:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md border border-hairline bg-surface-1 font-mono text-[11px] text-ink-secondary hover:text-ink-primary hover:border-hairline-strong transition-colors"
            title={lang === 'es' ? 'Descargar CV (PDF - 1 página)' : 'Download Resume (1-page PDF)'}
          >
            <DownloadIcon size={12} />
            <span>CV</span>
          </a>
          <ThemeToggle />
          <LanguageSwitcher />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={
              mobileMenuOpen
                ? lang === 'es'
                  ? 'Cerrar menú'
                  : 'Close menu'
                : lang === 'es'
                  ? 'Abrir menú'
                  : 'Open menu'
            }
            className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-md border border-hairline bg-surface-1 text-ink-secondary hover:text-ink-primary transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <CloseIcon size={15} /> : <MenuIcon size={15} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div id="mobile-nav" className="md:hidden border-t border-hairline bg-canvas px-5 py-3 flex flex-col gap-1">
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
            href={cvHref}
            download
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2.5 rounded-md font-mono text-xs text-accent hover:bg-surface-1 transition-colors inline-flex items-center gap-2"
          >
            <DownloadIcon size={13} />
            <span>{lang === 'es' ? 'Descargar CV (PDF)' : 'Download Resume (PDF)'}</span>
          </a>
        </div>
      )}
    </header>
  )
}
