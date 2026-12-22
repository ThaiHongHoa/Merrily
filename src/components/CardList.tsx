import { useAccount, useReadContract, useReadContracts } from 'wagmi'
import { zeroAddress } from 'viem'
import { ChevronRight, Inbox, Send } from 'lucide-react'
import { SceneArt } from './SceneArt'
import { useI18n } from '@/i18n/context'
import { CHAIN_ID, cardsContract, formatUsd, giftState, shortAddress, type Card } from '@/lib/greetingCards'
import { getTheme } from '@/lib/themes'

interface Props {
  role: 'received' | 'sent'
  onOpenCard: (id: bigint) => void
}

const STATE_LABEL = {
  none: null,
  pending: 'gift.pending',
  claimed: 'gift.claimed',
  refunded: 'gift.refunded',
} as const

export function CardList({ role, onOpenCard }: Props) {
  const { t } = useI18n()
  const { address } = useAccount()
  const idsQuery = useReadContract({
    ...cardsContract,
    functionName: role === 'received' ? 'getReceivedIds' : 'getSentIds',
    args: [address ?? zeroAddress],
    chainId: CHAIN_ID,
    query: { enabled: !!address, refetchInterval: 10000 },
  })
  const ids = [...(idsQuery.data ?? [])].reverse()

  const cardsQuery = useReadContracts({
    contracts: ids.map((id) => ({ ...cardsContract, functionName: 'getCard' as const, args: [id] as const, chainId: CHAIN_ID })),
    query: { enabled: ids.length > 0 },
  })

  const EmptyIcon = role === 'received' ? Inbox : Send
  const emptyText = role === 'received' ? t('list.emptyReceived') : t('list.emptySent')

  if (!address) {
    return <Empty icon={EmptyIcon} text={t('list.connect')} />
  }
  if (idsQuery.isLoading || (ids.length > 0 && cardsQuery.isLoading)) {
    return (
      <div className="space-y-2">
        {[0, 1].map((i) => (
          <div key={i} className="glass-card h-20 animate-pulse rounded-2xl" />
        ))}
      </div>
    )
  }
  if (ids.length === 0) return <Empty icon={EmptyIcon} text={emptyText} />

  return (
    <ul className="space-y-2">
      {ids.map((id, i) => {
        const card = cardsQuery.data?.[i]?.result
        if (!card) return null
        const theme = getTheme(card.theme)
        const state = giftState(card)
        const other = role === 'received' ? card.sender : card.recipient
        const stateKey = STATE_LABEL[state]
        const stateLabel = stateKey ? t(stateKey) : null
        const needsAction = role === 'received' && state === 'pending'
        return (
          <li key={id.toString()}>
            <button
              type="button"
              onClick={() => onOpenCard(id)}
              className="glass-card flex min-h-[76px] w-full items-center gap-3 rounded-2xl p-3 text-left transition-transform hover:scale-[1.01]"
            >
              <SceneArt theme={theme.id} className="size-14 shrink-0 rounded-xl" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{card.message}</span>
                <span className="mt-0.5 block text-xs" style={{ color: 'var(--muted)' }}>
                  {t(role === 'received' ? 'list.from' : 'list.to', { addr: shortAddress(other) })}
                </span>
                <span className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold tabular-nums">
                  {card.giftAmount > 0n && (
                    <span
                      className="rounded-full px-2 py-0.5"
                      style={{
                        background: needsAction ? 'rgba(26,128,71,0.12)' : 'rgba(18,45,69,0.07)',
                        color: needsAction ? 'var(--success)' : 'var(--ink-2)',
                      }}
                    >
                      {formatUsd(card.giftAmount)} USDC{stateLabel ? ` · ${stateLabel}` : ''}
                    </span>
                  )}
                  {role === 'sent' && card.tipsTotal > 0n && (
                    <span className="rounded-full px-2 py-0.5" style={{ background: 'rgba(26,128,71,0.12)', color: 'var(--success)' }}>
                      {t('list.tip', { amount: formatUsd(card.tipsTotal) })}
                    </span>
                  )}
                </span>
              </span>
              <ChevronRight className="size-4 shrink-0" style={{ color: 'var(--subtle)' }} />
            </button>
          </li>
        )
      })}
    </ul>
  )
}

function Empty({ icon: Icon, text }: { icon: typeof Inbox; text: string }) {
  return (
    <div className="glass-card flex flex-col items-center gap-3 rounded-3xl px-6 py-10 text-center">
      <Icon className="size-8" style={{ color: 'var(--subtle)' }} />
      <p className="max-w-[28ch] text-sm text-pretty" style={{ color: 'var(--muted)' }}>
        {text}
      </p>
    </div>
  )
}
