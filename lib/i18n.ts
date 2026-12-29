import en from '@/locales/en.json'
import es from '@/locales/es.json'
import type { Language } from '@/lib/translations'

export type Dictionary = typeof en

const dictionaries: Record<Language, Dictionary> = {
  en,
  es,
}

export function getDictionary(lang: Language): Dictionary {
  return dictionaries[lang]
}
