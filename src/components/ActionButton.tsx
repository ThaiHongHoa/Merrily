import type { ReactNode } from 'react'
import { useAccount, useSwitchChain } from 'wagmi'
import { useModal } from 'connectkit'
import { Loader2 } from 'lucide-react'
import { useI18n } from '@/i18n/context'
import { CHAIN_ID } from '@/lib/greetingCards'

interface Props {
  label: string
  onClick: () => void
  busy?: 'wallet' | 'confirming' | null
  disabled?: boolean
  variant?: 'primary' | 'ghost'
  icon?: ReactNode
}

/** One CTA that also handles wallet connection and the Arc Testnet switch. */
export function ActionButton({ label, onClick, busy = null, disabled, variant = 'primary', icon }: Props) {
  const { t } = useI18n()
  const { isConnected, chainId } = useAccount()
  const { setOpen } = useModal()
  const { switchChain, isPending: switching } = useSwitchChain()
  const wrongChain = isConnected && chainId !== CHAIN_ID

  let text = label
  let action = onClick
  let off = !!disabled || !!busy
  if (!isConnected) {
    text = t('common.connect')
    action = () => setOpen(true)
    off = false
  } else if (wrongChain) {
    text = t('common.switchChain')
    action = () => switchChain({ chainId: CHAIN_ID })
    off = switching
  }

  const primary = variant === 'primary'
  return (
    <button
      type="button"
      disabled={off}
      onClick={action}
      className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-semibold transition-all hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
      style={
        primary
          ? { background: 'var(--accent)', color: '#fff' }
          : { background: 'rgba(255,255,255,0.7)', color: 'var(--ink)', border: '1px solid var(--border)' }
      }
    >
      {busy ? (
        <>
          <Loader2 className="size-4 animate-spin" />
          {busy === 'wallet' ? t('common.confirmWallet') : t('common.confirming')}
        </>
      ) : (
        <>
          {isConnected && !wrongChain && icon}
          {text}
        </>
      )}
    </button>
  )
}
