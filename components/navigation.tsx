'use client'

import { useState, useEffect, useRef, useCallback, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { MenuIcon, CloseIcon, DownloadIcon, ArrowRightIcon, ArrowUpRightIcon } from '@/components/icons'
import { useLanguage } from '@/lib/language-context'
import { useTheme } from '@/lib/theme-context'
import { getDictionary } from '@/lib/i18n'
import { LanguageSwitcher } from '@/components/language-switcher'
import { ThemeToggle } from '@/components/theme-toggle'
import { CommandPaletteTrigger } from '@/components/command-palette'
import { openSiteSpecs } from '@/components/site-specs-modal'
import { profile } from '@/lib/content'
import { lockBodyScroll, handleFocusTrapKeyDown } from '@/lib/modal-utils'

const emptySubscribe = () => () => {}

export function Navigation() {
  const { lang, setLang } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const dict = getDictionary(lang).nav
  const [activeSection, setActiveSection] = useState<string>('')
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const mobileCloseBtnRef = useRef<HTMLButtonElement>(null)
  const mobileTriggerRef = useRef<HTMLButtonElement>(null)

  const closeMobileMenu = useCallback((restoreFocus = true) => {
    setMobileMenuOpen(false)
    if (restoreFocus) {
      requestAnimationFrame(() => mobileTriggerRef.current?.focus())
    }
  }, [])

  const cvHref = profile.cv[lang]
  const isLight = mounted && theme === 'light'

  const links = [
    { href: '#work', id: 'work', num: '01', label: dict.work },
    { href: '#experience', id: 'experience', num: '02', label: dict.trajectory },
    { href: '#contact', id: 'contact', num: '03', label: dict.contact },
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

    const onOtherModalOpen = () => setMobileMenuOpen(false)

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('pablorodz:open-palette', onOtherModalOpen)
    window.addEventListener('pablorodz:open-xray', onOtherModalOpen)
    window.addEventListener('pablorodz:open-specs', onOtherModalOpen)
    handleScroll()
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('pablorodz:open-palette', onOtherModalOpen)
      window.removeEventListener('pablorodz:open-xray', onOtherModalOpen)
      window.removeEventListener('pablorodz:open-specs', onOtherModalOpen)
    }
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const unlock = lockBodyScroll()
    requestAnimationFrame(() => mobileCloseBtnRef.current?.focus())

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeMobileMenu(true)
        return
      }
      handleFocusTrapKeyDown(e, mobileMenuRef.current)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      unlock()
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileMenuOpen, closeMobileMenu])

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
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-canvas/85 backdrop-blur-md border-b transition-colors duration-150 ${
          scrolled ? 'border-hairline-strong' : 'border-hairline'
        }`}
      >
        <div className="max-w-5xl mx-auto px-6 sm:px-8 h-14 flex items-center justify-between gap-4">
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

          {/* Desktop toolbar (unchanged) */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <CommandPaletteTrigger />
            <a
              href={cvHref}
              download
              className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md border border-hairline bg-surface-1 font-mono text-[11px] text-ink-secondary hover:text-ink-primary hover:border-hairline-strong transition-colors"
              title={dict.cvTitle}
            >
              <DownloadIcon size={12} />
              <span>{dict.cv}</span>
            </a>
            <ThemeToggle />
            <LanguageSwitcher />
          </div>

          {/* Mobile-first minimal chrome: subtle lang switch + borderless menu button */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
              className="inline-flex items-center justify-center min-w-[44px] h-11 px-2 rounded-md font-mono text-xs font-medium text-ink-secondary hover:text-ink-primary hover:bg-surface-1 transition-colors cursor-pointer"
            >
              {lang === 'es' ? 'EN' : 'ES'}
            </button>
            <button
              ref={mobileTriggerRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? dict.closeMenu : dict.openMenu}
              className="inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-md text-ink-primary hover:bg-surface-1 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile-first full-viewport overlay (outside header stacking context) */}
      {mobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label={dict.primaryNav}
          className="md:hidden fixed inset-0 z-[60] bg-canvas/98 backdrop-blur-xl flex flex-col justify-between"
        >
          {/* Overlay top bar */}
          <div className="px-6 h-14 border-b border-hairline flex items-center justify-between">
            <span className="font-mono text-sm font-medium text-ink-primary">
              /{profile.handle}
            </span>
            <button
              ref={mobileCloseBtnRef}
              type="button"
              onClick={() => closeMobileMenu(true)}
              aria-label={dict.closeMenu}
              className="inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-md text-ink-primary hover:bg-surface-1 transition-colors cursor-pointer"
            >
              <CloseIcon size={18} />
            </button>
          </div>

          {/* Primary numbered navigation */}
          <nav className="flex-1 flex flex-col justify-center px-6 divide-y divide-hairline">
            {links.map((l) => {
              const isActive = activeSection === l.id
              return (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => handleLinkClick(e, l.href, l.id)}
                  className="py-5 flex items-center justify-between gap-4 group cursor-pointer"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {l.num}
                    </span>
                    <span
                      className={`font-display text-2xl font-semibold tracking-tight transition-colors ${
                        isActive
                          ? 'text-ink-primary'
                          : 'text-ink-secondary group-hover:text-ink-primary'
                      }`}
                    >
                      {l.label}
                    </span>
                  </div>
                  <ArrowRightIcon
                    size={16}
                    className={
                      isActive
                        ? 'text-ink-primary'
                        : 'text-ink-muted group-hover:text-ink-primary'
                    }
                  />
                </a>
              )
            })}
          </nav>

          {/* Thumb-zone bottom preferences dock */}
          <div className="px-6 pt-4 pb-5 border-t border-hairline bg-surface-1/60 space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={toggleTheme}
                className="min-h-[44px] px-3.5 rounded-lg border border-hairline bg-canvas font-mono text-xs text-ink-secondary hover:text-ink-primary flex items-center justify-between transition-colors cursor-pointer"
              >
                <span className="text-ink-muted">{dict.themeLabel}</span>
                <span className="text-ink-primary font-medium">
                  {isLight ? dict.themeLight : dict.themeDark}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
                className="min-h-[44px] px-3.5 rounded-lg border border-hairline bg-canvas font-mono text-xs text-ink-secondary hover:text-ink-primary flex items-center justify-between transition-colors cursor-pointer"
              >
                <span className="text-ink-muted">{dict.langLabel}</span>
                <span className="text-ink-primary font-medium">
                  {dict.langSwitchValue}
                </span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={cvHref}
                download
                onClick={() => closeMobileMenu(false)}
                className="min-h-[44px] px-3.5 rounded-lg border border-hairline bg-canvas font-mono text-xs text-ink-primary hover:border-hairline-strong flex items-center justify-center gap-2 transition-colors"
                title={dict.cvTitle}
              >
                <DownloadIcon size={13} />
                <span>{dict.downloadCv}</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  closeMobileMenu(false)
                  openSiteSpecs()
                }}
                className="min-h-[44px] px-3.5 rounded-lg border border-hairline bg-canvas font-mono text-xs text-ink-secondary hover:text-ink-primary flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-positive shrink-0" />
                <span>{dict.specsLabel}</span>
              </button>
            </div>

            <div className="flex items-center justify-center gap-4 pt-0.5 font-mono text-xs text-ink-muted">
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => closeMobileMenu(false)}
                className="inline-flex items-center gap-1 min-h-[44px] px-2 hover:text-ink-primary transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon size={12} />
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => closeMobileMenu(false)}
                className="inline-flex items-center gap-1 min-h-[44px] px-2 hover:text-ink-primary transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon size={12} />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
