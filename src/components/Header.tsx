import { ConnectKitButton } from 'connectkit'
import { Mail } from 'lucide-react'
import { TokenUSDC } from '@web3icons/react'
import { LanguageSwitch } from './LanguageSwitch'
import { useUsdc } from '@/hooks/useUsdc'
import { useI18n } from '@/i18n/context'
import { formatUsd, shortAddress } from '@/lib/greetingCards'

export function Header() {
  const { t } = useI18n()
  const { balance, balanceLoading } = useUsdc()
  return (
    <header className="mb-5 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-xl" style={{ background: 'var(--accent)', color: '#fff' }}>
            <Mail className="size-4" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="display text-lg font-bold">{t('app.brand')}</span>
            <span className="text-[11px]" style={{ color: 'var(--muted)' }}>
              {t('app.tagline')}
            </span>
          </span>
        </div>
        <LanguageSwitch />
      </div>
      <div className="flex justify-end">
        <ConnectKitButton.Custom>
          {({ isConnected, show, address }) => (
            <button
              type="button"
              onClick={show}
              className="glass-pill flex min-h-11 items-center gap-2 rounded-full px-4 text-xs font-semibold"
            >
              {isConnected && address ? (
                <>
                  <TokenUSDC variant="branded" size={16} />
                  <span className="tabular-nums">{balanceLoading || balance === undefined ? '...' : formatUsd(balance)}</span>
                  <span className="mono" style={{ color: 'var(--muted)' }}>
                    {shortAddress(address)}
                  </span>
                </>
              ) : (
                t('common.connect')
              )}
            </button>
          )}
        </ConnectKitButton.Custom>
      </div>
    </header>
  )
}
