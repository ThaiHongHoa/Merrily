import { useState } from 'react'
import { useAccount, useReadContract } from 'wagmi'
import { zeroAddress } from 'viem'
import { CardDetail } from '@/components/CardDetail'
import { CardList } from '@/components/CardList'
import { ComposeCard } from '@/components/ComposeCard'
import { Header } from '@/components/Header'
import { I18nProvider } from '@/i18n/I18nProvider'
import { useI18n } from '@/i18n/context'
import type { MessageKey } from '@/i18n/messages'
import { useCardRoute } from '@/hooks/useCardRoute'
import { CARDS_ADDRESS, CHAIN_ID, cardsContract } from '@/lib/greetingCards'

type Tab = 'send' | 'inbox' | 'sent'

export default function App() {
  return (
    <I18nProvider>
      <AppContent />
    </I18nProvider>
  )
}

function AppContent() {
  const { t } = useI18n()
  const { cardId, openCard, closeCard } = useCardRoute()
  const [tab, setTab] = useState<Tab>('send')
  const { address } = useAccount()

  const owner = address ?? zeroAddress
  const received = useReadContract({
    ...cardsContract,
    functionName: 'getReceivedIds',
    args: [owner],
    chainId: CHAIN_ID,
    query: { enabled: !!address && !!CARDS_ADDRESS, refetchInterval: 10000 },
  })
  const sent = useReadContract({
    ...cardsContract,
    functionName: 'getSentIds',
    args: [owner],
    chainId: CHAIN_ID,
    query: { enabled: !!address && !!CARDS_ADDRESS, refetchInterval: 10000 },
  })

  const tabs: { id: Tab; label: MessageKey; count?: number }[] = [
    { id: 'send', label: 'tab.send' },
    { id: 'inbox', label: 'tab.inbox', count: received.data?.length },
    { id: 'sent', label: 'tab.sent', count: sent.data?.length },
  ]

  return (
    <div className="relative min-h-dvh overflow-hidden" style={{ background: 'var(--bg-gradient)' }}>
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
        <div
          style={{ position: 'absolute', top: '6%', left: '4%', width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(133,177,237,0.22) 0%, transparent 70%)', filter: 'blur(60px)' }}
        />
        <div
          style={{ position: 'absolute', bottom: '8%', right: '6%', width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,205,131,0.20) 0%, transparent 70%)', filter: 'blur(58px)' }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-md px-4 pb-24 pt-6">
        <Header />

        {!CARDS_ADDRESS ? (
          <div className="glass-card rounded-3xl p-6 text-sm" style={{ color: 'var(--danger)' }}>
            {t('app.noConfig')}
          </div>
        ) : cardId !== undefined ? (
          <CardDetail cardId={cardId} onBack={closeCard} />
        ) : (
          <>
            <div className="mb-4">
              <h1 className="display text-balance text-3xl font-bold">{t('app.title')}</h1>
              <p className="mt-1.5 text-sm text-pretty" style={{ color: 'var(--muted)' }}>
                {t('app.subtitle')}
              </p>
            </div>

            <nav className="glass-pill mb-4 grid grid-cols-3 gap-1 rounded-2xl p-1" role="tablist">
              {tabs.map((tabItem) => {
                const active = tab === tabItem.id
                return (
                  <button
                    key={tabItem.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setTab(tabItem.id)}
                    className="min-h-11 rounded-xl text-xs font-semibold transition-colors"
                    style={{
                      background: active ? 'var(--accent)' : 'transparent',
                      color: active ? '#fff' : 'var(--ink-2)',
                    }}
                  >
                    {t(tabItem.label)}
                    {tabItem.count !== undefined && tabItem.count > 0 && <span className="ml-1.5 tabular-nums opacity-70">{tabItem.count}</span>}
                  </button>
                )
              })}
            </nav>

            {tab === 'send' && <ComposeCard onOpenCard={openCard} />}
            {tab === 'inbox' && <CardList role="received" onOpenCard={openCard} />}
            {tab === 'sent' && <CardList role="sent" onOpenCard={openCard} />}
          </>
        )}

        <p className="mt-8 text-center text-xs" style={{ color: 'var(--subtle)' }}>
          {t('app.footer')}
        </p>
      </div>
    </div>
  )
}
