import { useState } from 'react'
import { useAccount, useReadContract } from 'wagmi'
import { useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, CheckCircle2, Clock, ExternalLink, Gift, Undo2 } from 'lucide-react'
import { toast } from 'sonner'
import { ActionButton } from './ActionButton'
import { CardArt } from './CardArt'
import { ShareLink } from './ShareLink'
import { TipPanel } from './TipPanel'
import { useTx } from '@/hooks/useTx'
import { useUsdc } from '@/hooks/useUsdc'
import { useI18n } from '@/i18n/context'
import {
  CHAIN_ID,
  cardsContract,
  expiresAt,
  formatUsd,
  giftState,
  shortAddress,
  type Card,
} from '@/lib/greetingCards'
import { buildAddressExplorerUrl, buildTxExplorerUrl } from '@/onchain-facts'

interface Props {
  cardId: bigint
  onBack: () => void
}

export function CardDetail({ cardId, onBack }: Props) {
  const { t, locale } = useI18n()
  const { address } = useAccount()
  const queryClient = useQueryClient()
  const [now] = useState(() => Date.now())
  const { refetch } = useUsdc()
  const query = useReadContract({
    ...cardsContract,
    functionName: 'getCard',
    args: [cardId],
    chainId: CHAIN_ID,
    query: { refetchInterval: 8000 },
  })
  const card = query.data

  const done = (message: string) => {
    toast.success(message)
    void queryClient.invalidateQueries()
    refetch()
  }
  const claimTx = useTx(() => done(t('detail.claimToast')))
  const refundTx = useTx(() => done(t('detail.refundToast')))

  const back = (
    <button type="button" onClick={onBack} className="mb-3 flex min-h-11 items-center gap-1.5 text-sm font-semibold" style={{ color: 'var(--ink-2)' }}>
      <ArrowLeft className="size-4" /> {t('common.back')}
    </button>
  )

  if (query.isLoading) {
    return (
      <div>
        {back}
        <div className="glass-card aspect-[16/11] animate-pulse rounded-3xl" />
      </div>
    )
  }
  if (!card) {
    return (
      <div>
        {back}
        <div className="glass-card rounded-3xl p-6 text-center text-sm" style={{ color: 'var(--muted)' }}>
          {t('detail.notFound', { id: cardId.toString() })}
        </div>
      </div>
    )
  }

  const me = address?.toLowerCase()
  const isRecipient = me === card.recipient.toLowerCase()
  const isSender = me === card.sender.toLowerCase()
  const state = giftState(card)
  const expired = now >= expiresAt(card)
  const sentAt = new Date(Number(card.createdAt) * 1000).toLocaleDateString(locale)

  return (
    <div className="space-y-3">
      {back}
      <CardArt
        theme={card.theme}
        message={card.message}
        from={isSender ? t('common.you') : shortAddress(card.sender)}
        to={isRecipient ? t('common.you') : shortAddress(card.recipient)}
        gift={card.giftAmount}
      />

      {state !== 'none' && (
        <section className="glass-card space-y-3 rounded-3xl p-5">
          <div className="flex items-center gap-2">
            {state === 'claimed' ? (
              <CheckCircle2 className="size-5" style={{ color: 'var(--success)' }} />
            ) : state === 'refunded' ? (
              <Undo2 className="size-5" style={{ color: 'var(--subtle)' }} />
            ) : (
              <Gift className="size-5" style={{ color: 'var(--accent-hover)' }} />
            )}
            <h3 className="display text-lg font-bold tabular-nums">{formatUsd(card.giftAmount)} USDC</h3>
            <span className="ml-auto text-xs font-semibold" style={{ color: 'var(--muted)' }}>
              {state === 'pending' ? t('gift.pending') : state === 'claimed' ? t('gift.claimed') : t('gift.refunded')}
            </span>
          </div>

          {state === 'pending' && isRecipient && (
            <>
              <p className="text-sm text-pretty" style={{ color: 'var(--muted)' }}>
                {t('detail.claimText', { addr: shortAddress(card.sender) })}
              </p>
              <ActionButton
                label={t('detail.claimBtn', { amount: formatUsd(card.giftAmount) })}
                icon={<Gift className="size-4" />}
                busy={claimTx.busy}
                onClick={() => claimTx.send({ ...cardsContract, functionName: 'claimGift', args: [cardId], chainId: CHAIN_ID })}
              />
            </>
          )}

          {state === 'pending' && isSender && (
            <>
              <p className="flex items-start gap-2 text-sm text-pretty" style={{ color: 'var(--muted)' }}>
                <Clock className="mt-0.5 size-4 shrink-0" />
                {expired
                  ? t('detail.expired')
                  : t('detail.waiting', {
                      addr: shortAddress(card.recipient),
                      date: new Date(expiresAt(card)).toLocaleDateString(locale),
                    })}
              </p>
              {expired && (
                <ActionButton
                  variant="ghost"
                  label={t('detail.refundBtn')}
                  icon={<Undo2 className="size-4" />}
                  busy={refundTx.busy}
                  onClick={() => refundTx.send({ ...cardsContract, functionName: 'refundGift', args: [cardId], chainId: CHAIN_ID })}
                />
              )}
            </>
          )}

          {state === 'pending' && !isSender && !isRecipient && (
            <p className="text-sm" style={{ color: 'var(--muted)' }}>
              {t('detail.other', { addr: shortAddress(card.recipient) })}
            </p>
          )}

          {claimTx.hash && (
            <TxLink hash={claimTx.hash} />
          )}
          {refundTx.hash && (
            <TxLink hash={refundTx.hash} />
          )}
        </section>
      )}

      <TipPanel cardId={cardId} tipsTotal={card.tipsTotal} isSender={isSender} />

      <section className="glass-card space-y-3 rounded-3xl p-5">
        <h3 className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>
          {t('detail.shareHeading', { id: cardId.toString(), date: sentAt })}
        </h3>
        <ShareLink cardId={cardId} />
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs" style={{ color: 'var(--muted)' }}>
          <ExplorerLink label={t('detail.sender', { addr: shortAddress(card.sender) })} address={card.sender} />
          <ExplorerLink label={t('detail.recipient', { addr: shortAddress(card.recipient) })} address={card.recipient} />
        </div>
      </section>
    </div>
  )
}

function TxLink({ hash }: { hash: string }) {
  const { t } = useI18n()
  return (
    <a
      href={buildTxExplorerUrl(CHAIN_ID, hash)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-xs font-semibold"
      style={{ color: 'var(--accent-hover)' }}
    >
      {t('common.viewTx')} <ExternalLink className="size-3" />
    </a>
  )
}

function ExplorerLink({ label, address }: { label: string; address: string }) {
  return (
    <a
      href={buildAddressExplorerUrl(CHAIN_ID, address)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-semibold"
      style={{ color: 'var(--accent-hover)' }}
    >
      {label} <ExternalLink className="size-3" />
    </a>
  )
}
