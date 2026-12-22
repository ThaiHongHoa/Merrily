import { SceneArt } from './SceneArt'
import { useI18n } from '@/i18n/context'
import type { MessageKey } from '@/i18n/messages'
import { THEMES } from '@/lib/themes'

interface Props {
  value: number
  onChange: (id: number) => void
}

export function ThemePicker({ value, onChange }: Props) {
  const { t } = useI18n()
  return (
    <div className="-mx-4 flex gap-2.5 overflow-x-auto px-4 pb-2" role="radiogroup" aria-label={t('theme.aria')}>
      {THEMES.map((theme) => {
        const active = theme.id === value
        return (
          <button
            key={theme.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(theme.id)}
            className="shrink-0 text-center transition-transform active:scale-95"
          >
            <span
              className="block overflow-hidden rounded-2xl"
              style={{
                width: 96,
                outline: active ? '2.5px solid var(--accent)' : '1px solid rgba(18,45,69,0.12)',
                outlineOffset: active ? 2 : 0,
              }}
            >
              <SceneArt theme={theme.id} className="aspect-[16/10] w-full" />
            </span>
            <span className="mt-1.5 block text-[11px] font-semibold" style={{ color: active ? 'var(--ink)' : 'var(--muted)' }}>
              {t(`theme.${theme.id}` as MessageKey)}
            </span>
          </button>
        )
      })}
    </div>
  )
}
