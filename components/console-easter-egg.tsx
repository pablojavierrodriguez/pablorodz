'use client'

import { useEffect } from 'react'
import { profile } from '@/lib/content'
import pkg from '@/package.json'

let hasLogged = false

export function ConsoleEasterEgg() {
  useEffect(() => {
    if (hasLogged || typeof window === 'undefined') return
    hasLogged = true

    console.log(
      `%c/${profile.handle} · v${pkg.version}`,
      'font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; font-weight: 600; color: #ededf0; background: #141418; padding: 3px 8px; border: 1px solid #2e2e36; border-radius: 4px;'
    )
    console.log(
      '%c"Making code cheap removed the only friction keeping bad decisions out of production."',
      'font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; color: #a1a1aa; padding-top: 2px;'
    )
    console.log(
      `%cCmd+K -> commands & specs  ·  ${profile.email}`,
      'font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; color: #71717a;'
    )
  }, [])

  return null
}
