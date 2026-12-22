import { useState } from 'react'
import { useAccount } from 'wagmi'
import { isAddress, parseEventLogs } from 'viem'
import { useQueryClient } from '@tanstack/react-query'
import { Send, PartyPopper } from 'lucide-react'
import { toast } from 'sonner'
import { ActionButton } from './ActionButton'
import { AmountField } from './AmountField'
import { CardArt } from './CardArt'
import { ShareLink } from './ShareLink'
import { ThemePicker } from './ThemePicker'
import { useApproval, useUsdc } from '@/hooks/useUsdc'
import { useI18n } from '@/i18n/context'
import { MESSAGES } from '@/i18n/messages'
import { useTx } from '@/hooks/useTx'
import { greetingCardsAbi } from '@/lib/greetingCardsAbi'
import {
  CHAIN_ID,
  MAX_MESSAGE_BYTES,
  byteLength,
  cardsContract,
  formatUsd,
  shortAddress,
  toUsdcUnits,
} from '@/lib/greetingCards'

const PRESET_KEYS = ['preset.christmasText', 'preset.newyearText'] as const

interface Props {
  onOpenCard: (id: bigint) => void
}

export function ComposeCard({ onOpenCard }: Props) {
  const { t, lang } = useI18n()
  const { address } = useAccount()
  const queryClient = useQueryClient()
  const { balance, refetch } = useUsdc()
  const [theme, setTheme] = useState(0)
  const [recipient, setRecipient] = useState('')
  const [message, setMessage] = useState<string>(() => t(PRESET_KEYS[0]))
  const [gift, setGift] = useState('5')
  const [sentId, setSentId] = useState<bigint>()

  // When the language changes, translate the message if it is still an untouched suggestion.
  const [seenLang, setSeenLang] = useState(lang)
  if (seenLang !== lang) {
    setSeenLang(lang)
    const index = PRESET_KEYS.findIndex((key) => MESSAGES[seenLang][key] === message)
    if (index >= 0) setMessage(MESSAGES[lang][PRESET_KEYS[index]])
  }

  const giftUnits = gift === '' ? 0n : toUsdcUnits(gift)
  const recipientOk = isAddress(recipient)
  const sameAsMe = recipientOk && address?.toLowerCase() === recipient.toLowerCase()
  const bytes = byteLength(message.trim())
  const messageOk = bytes > 0 && bytes <= MAX_MESSAGE_BYTES
  const insufficient = giftUnits !== null && balance !== undefined && giftUnits > balance

  const approval = useApproval(giftUnits ?? 0n)
  const sendTx = useTx((receipt) => {
    const logs = parseEventLogs({ abi: greetingCardsAbi, eventName: 'CardSent', logs: receipt.logs })
    const id = logs[0]?.args.id
    if (id !== undefined) setSentId(id)
    toast.success(t('compose.sentToast'))
    void queryClient.invalidateQueries()
    refetch()
  })

  const problem = !recipient
    ? t('compose.p.empty')
    : !recipientOk
      ? t('compose.p.invalid')
      : sameAsMe
        ? t('compose.p.self')
        : !messageOk
          ? t('compose.p.message')
          : giftUnits === null
            ? t('compose.p.amount')
            : insufficient
              ? t('compose.p.insufficient')
              : null

  const submit = () => {
    if (problem || giftUnits === null) return
    if (approval.needsApproval) {
      approval.approve()
      return
    }
    sendTx.send({
      ...cardsContract,
      functionName: 'sendCard',
      args: [recipient, theme, message.trim(), giftUnits],
      chainId: CHAIN_ID,
    })
  }

  const reset = () => {
    setSentId(undefined)
    sendTx.reset()
    setRecipient('')
  }

  if (sentId !== undefined) {
    return (
      <section className="glass-card space-y-4 rounded-3xl p-5">
        <div className="flex items-center gap-2">
          <PartyPopper className="size-5" style={{ color: 'var(--success)' }} />
          <h2 className="display text-xl font-bold">{t('compose.sentTitle')}</h2>
        </div>
        <CardArt theme={theme} message={message.trim()} from={t('common.you')} to={shortAddress(recipient)} gift={giftUnits ?? 0n} />
        <p className="text-sm text-pretty" style={{ color: 'var(--muted)' }}>
          {giftUnits && giftUnits > 0n
            ? t('compose.sentGift', { amount: formatUsd(giftUnits) })
            : t('compose.sentNoGift')}
        </p>
        <ShareLink cardId={sentId} />
        <div className="grid grid-cols-2 gap-2">
          <ActionButton variant="ghost" label={t('compose.viewCard')} onClick={() => onOpenCard(sentId)} />
          <ActionButton label={t('compose.another')} onClick={reset} />
        </div>
      </section>
    )
  }

  const label = approval.needsApproval
    ? t('cta.approve', { amount: formatUsd(giftUnits ?? 0n) })
    : giftUnits && giftUnits > 0n
      ? t('cta.sendGift', { amount: formatUsd(giftUnits) })
      : t('cta.send')

  return (
    <section className="space-y-3">
      <CardArt
        theme={theme}
        message={message.trim()}
        from={t('common.you')}
        to={recipientOk ? shortAddress(recipient) : t('common.friends')}
        gift={giftUnits ?? 0n}
      />
      <ThemePicker value={theme} onChange={setTheme} />

      <div className="glass-card space-y-4 rounded-3xl p-5">
        <div>
          <label htmlFor="recipient" className="mb-1.5 block text-xs font-semibold" style={{ color: 'var(--muted)' }}>
            {t('compose.recipient')}
          </label>
          <input
            id="recipient"
            value={recipient}
            onChange={(event) => setRecipient(event.target.value.trim())}
            placeholder="0x..."
            spellCheck={false}
            autoComplete="off"
            className="mono glass-inner min-h-12 w-full rounded-2xl px-4 text-sm outline-none"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="message" className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>
              {t('compose.message')}
            </label>
            <span className="text-xs tabular-nums" style={{ color: bytes > MAX_MESSAGE_BYTES ? 'var(--danger)' : 'var(--subtle)' }}>
              {t('compose.counter', { used: bytes, max: MAX_MESSAGE_BYTES })}
            </span>
          </div>
          <textarea
            id="message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={3}
            className="glass-inner w-full resize-none rounded-2xl px-4 py-3 text-sm outline-none"
          />
          <div className="mt-2 flex gap-2">
            {(['preset.christmas', 'preset.newyear'] as const).map((name, i) => (
              <button
                key={name}
                type="button"
                onClick={() => setMessage(t(PRESET_KEYS[i]))}
                className="glass-pill min-h-9 rounded-full px-3 text-xs font-semibold"
              >
                {t('compose.suggest', { name: t(name) })}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs" style={{ color: 'var(--subtle)' }}>
            {t('compose.publicNote')}
          </p>
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-semibold" style={{ color: 'var(--muted)' }}>
            {t('compose.gift')}
          </span>
          <AmountField value={gift} onChange={setGift} chips={['0', '1', '5', '10']} />
          {balance !== undefined && (
            <p className="mt-2 text-xs tabular-nums" style={{ color: insufficient ? 'var(--danger)' : 'var(--subtle)' }}>
              {t('compose.balance', { amount: formatUsd(balance) })}
            </p>
          )}
        </div>

        {problem && address && (
          <p className="text-xs font-medium" style={{ color: 'var(--danger)' }} role="status">
            {problem}
          </p>
        )}

        <ActionButton
          label={label}
          icon={<Send className="size-4" />}
          onClick={submit}
          disabled={!!problem}
          busy={approval.needsApproval ? approval.tx.busy : sendTx.busy}
        />
        {approval.needsApproval && (
          <p className="text-center text-xs" style={{ color: 'var(--subtle)' }}>
            {t('compose.step')}
          </p>
        )}
      </div>
    </section>
  )
}
