import { createContext, useContext } from 'react'
import type { Lang, MessageKey } from './messages'

export type Translate = (key: MessageKey, params?: Record<string, string | number>) => string

export interface I18nValue {
  lang: Lang
  setLang: (lang: Lang) => void
  /** BCP 47 locale for dates and numbers. */
  locale: string
  t: Translate
}

export const I18nContext = createContext<I18nValue | null>(null)

export function useI18n(): I18nValue {
  const value = useContext(I18nContext)
  if (!value) throw new Error('useI18n must be used inside <I18nProvider>')
  return value
}
