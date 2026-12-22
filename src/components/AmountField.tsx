import { useI18n } from '@/i18n/context'

interface Props {
  value: string
  onChange: (value: string) => void
  chips?: string[]
  label?: string
  size?: 'lg' | 'md'
}

/** Decimal USDC input with optional quick-amount chips. */
export function AmountField({ value, onChange, chips = [], label = 'USDC', size = 'lg' }: Props) {
  const { t } = useI18n()
  return (
    <div className="glass-inner rounded-2xl p-4">
      <div className="flex items-baseline gap-2">
        <input
          inputMode="decimal"
          value={value}
          onChange={(event) => {
            const next = event.target.value.replace(/,/g, '.')
            if (next === '' || /^\d*\.?\d{0,6}$/.test(next)) onChange(next)
          }}
          placeholder="0.00"
          aria-label={t('amount.aria')}
          className={`display w-full min-w-0 bg-transparent font-bold tabular-nums outline-none placeholder:text-slate-300 ${size === 'lg' ? 'text-4xl' : 'text-2xl'}`}
          style={{ color: 'var(--ink)' }}
        />
        <span className="text-sm font-medium" style={{ color: 'var(--subtle)' }}>
          {label}
        </span>
      </div>
      {chips.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {chips.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => onChange(chip)}
              className="glass-pill min-h-9 rounded-full px-3.5 text-xs font-semibold tabular-nums transition-colors hover:bg-white"
              style={{ color: value === chip ? 'var(--accent-hover)' : 'var(--ink-2)' }}
            >
              {chip === '0' ? t('amount.noGift') : `${chip} USDC`}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
