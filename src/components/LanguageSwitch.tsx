import { Languages } from 'lucide-react'
import { useI18n } from '@/i18n/context'
import type { Lang } from '@/i18n/messages'

const OPTIONS: { id: Lang; label: string }[] = [
  { id: 'vi', label: 'VI' },
  { id: 'en', label: 'EN' },
]

export function LanguageSwitch() {
  const { lang, setLang, t } = useI18n()
  return (
    <div className="glass-pill flex items-center gap-0.5 rounded-full p-1" role="group" aria-label={t('lang.label')}>
      <Languages className="ml-1.5 mr-0.5 size-3.5" style={{ color: 'var(--muted)' }} aria-hidden />
      {OPTIONS.map((option) => {
        const active = option.id === lang
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => setLang(option.id)}
            className="min-h-9 min-w-9 rounded-full px-2.5 text-xs font-bold transition-colors"
            style={{ background: active ? 'var(--accent)' : 'transparent', color: active ? '#fff' : 'var(--ink-2)' }}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
