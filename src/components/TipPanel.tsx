import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { HandCoins } from 'lucide-react'
import { toast } from 'sonner'
import { ActionButton } from './ActionButton'
import { AmountField } from './AmountField'
import { useApproval, useUsdc } from '@/hooks/useUsdc'
import { useI18n } from '@/i18n/context'
import { useTx } from '@/hooks/useTx'
import { CHAIN_ID, cardsContract, formatUsd, toUsdcUnits } from '@/lib/greetingCards'

interface Props {
  cardId: bigint
  tipsTotal: bigint
  isSender: boolean
}

export function TipPanel({ cardId, tipsTotal, isSender }: Props) {
  const { t } = useI18n()
  const queryClient = useQueryClient()
  const { balance, refetch } = useUsdc()
  const [amount, setAmount] = useState('1')
  const units = toUsdcUnits(amount)
  const valid = units !== null && units > 0n
  const insufficient = valid && balance !== undefined && units > balance

  const approval = useApproval(valid ? units : 0n)
  const tipTx = useTx(() => {
    toast.success(t('tip.thanks'))
    void queryClient.invalidateQueries()
    refetch()
  })

  const submit = () => {
    if (!valid) return
    if (approval.needsApproval) {
      approval.approve()
      return
    }
    tipTx.send({ ...cardsContract, functionName: 'tipSender', args: [cardId, units], chainId: CHAIN_ID })
  }

  if (isSender) {
    return (
      <div className="glass-card flex items-center gap-3 rounded-3xl p-5">
        <span className="flex size-10 items-center justify-center rounded-xl" style={{ background: 'rgba(26,128,71,0.12)' }}>
          <HandCoins className="size-5" style={{ color: 'var(--success)' }} />
        </span>
        <div>
          <div className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>
            {t('tip.received')}
          </div>
          <div className="display text-2xl font-bold tabular-nums">{formatUsd(tipsTotal)} USDC</div>
        </div>
      </div>
    )
  }

  return (
    <section className="glass-card space-y-3 rounded-3xl p-5">
      <div className="flex items-center gap-2">
        <HandCoins className="size-5" style={{ color: 'var(--accent-hover)' }} />
        <h3 className="display text-lg font-bold">{t('tip.title')}</h3>
      </div>
      <p className="text-sm text-pretty" style={{ color: 'var(--muted)' }}>
        {t('tip.desc')}
        {tipsTotal > 0n && t('tip.total', { amount: formatUsd(tipsTotal) })}
      </p>
      <AmountField value={amount} onChange={setAmount} chips={['1', '2', '5']} size="md" />
      {insufficient && (
        <p className="text-xs font-medium" style={{ color: 'var(--danger)' }}>
          {t('tip.insufficient')}
        </p>
      )}
      <ActionButton
        label={approval.needsApproval ? t('cta.approve', { amount: formatUsd(units ?? 0n) }) : t('tip.btn', { amount: valid ? formatUsd(units) : '' })}
        onClick={submit}
        disabled={!valid || insufficient}
        busy={approval.needsApproval ? approval.tx.busy : tipTx.busy}
      />
    </section>
  )
}
