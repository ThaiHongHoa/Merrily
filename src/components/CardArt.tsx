import { Gift } from 'lucide-react'
import { SceneArt } from './SceneArt'
import { useI18n } from '@/i18n/context'
import { formatUsd } from '@/lib/greetingCards'

interface Props {
  theme: number
  message: string
  from: string
  to: string
  gift?: bigint
}

/** The greeting card: an illustrated scene on top, the message on a paper panel below. */
export function CardArt({ theme, message, from, to, gift }: Props) {
  const { t } = useI18n()
  const long = message.length > 110
  return (
    <div className="overflow-hidden rounded-3xl bg-[#fffdf8] shadow-[0_12px_40px_rgba(18,45,69,0.16)]">
      <div className="relative aspect-[16/9] w-full">
        <SceneArt theme={theme} className="size-full" />
        {gift !== undefined && gift > 0n && (
          <div
            className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold tabular-nums"
            style={{ background: 'rgba(255,255,255,0.92)', color: '#122d45' }}
          >
            <Gift className="size-3.5" />
            {formatUsd(gift)} USDC
          </div>
        )}
      </div>
      <div className="space-y-3 px-5 pb-4 pt-4" style={{ color: '#122d45' }}>
        <p
          className={`display text-balance font-semibold leading-snug ${long ? 'text-sm' : 'text-lg'}`}
          style={{ wordBreak: 'break-word' }}
        >
          {message || t('card.placeholder')}
        </p>
        <div className="flex items-center justify-between border-t pt-2.5 text-[11px] font-medium" style={{ borderColor: 'rgba(18,45,69,0.1)', color: '#6b6580' }}>
          <span>{t('card.from', { name: from })}</span>
          <span>{t('card.to', { name: to })}</span>
        </div>
      </div>
    </div>
  )
}
