import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { I18nContext, type Translate } from './context'
import { MESSAGES, type Lang } from './messages'

const STORAGE_KEY = 'cards-lang'

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'vi' || saved === 'en') return saved
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.toLowerCase().startsWith('vi') ? 'vi' : 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* storage unavailable */
    }
  }, [])

  const t = useCallback<Translate>(
    (key, params) => {
      const template = MESSAGES[lang][key]
      if (!params) return template
      return template.replace(/\{(\w+)\}/g, (_, name: string) => String(params[name] ?? `{${name}}`))
    },
    [lang],
  )

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = MESSAGES[lang]['doc.title']
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, t, locale: lang === 'vi' ? 'vi-VN' : 'en-US' }), [lang, setLang, t])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
