'use client'

let scrollLockCount = 0
let previousBodyOverflow = ''

/**
 * Reference-counted body scroll lock.
 * Safe when transitioning directly from one overlay/modal to another in the same tick.
 */
export function lockBodyScroll(): () => void {
  if (typeof document === 'undefined') return () => {}

  if (scrollLockCount === 0) {
    previousBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
  scrollLockCount += 1

  let released = false
  return () => {
    if (released) return
    released = true
    scrollLockCount = Math.max(0, scrollLockCount - 1)
    if (scrollLockCount === 0) {
      document.body.style.overflow = previousBodyOverflow
    }
  }
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

function getVisibleFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => el.offsetParent !== null && !el.hasAttribute('aria-hidden')
  )
}

/**
 * Traps Tab / Shift+Tab keyboard navigation inside a modal or dialog container.
 */
export function handleFocusTrapKeyDown(
  e: KeyboardEvent,
  container: HTMLElement | null
): void {
  if (e.key !== 'Tab' || !container) return

  const focusables = getVisibleFocusable(container)
  if (focusables.length === 0) {
    e.preventDefault()
    return
  }

  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  const active = document.activeElement as HTMLElement | null

  if (e.shiftKey) {
    if (!active || active === first || !container.contains(active)) {
      e.preventDefault()
      last.focus()
    }
  } else if (!active || active === last || !container.contains(active)) {
    e.preventDefault()
    first.focus()
  }
}
