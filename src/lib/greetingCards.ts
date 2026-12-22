import { arcTestnet } from 'viem/chains'
import { erc20Abi, type Address } from 'viem'
import { getUsdc, USDC_DECIMALS } from '@/onchain-facts'
import { formatUnitsFixed, parseUsdc } from '@/onchain-money'
import type { MessageKey } from '@/i18n/messages'
import { greetingCardsAbi } from './greetingCardsAbi'

export const CHAIN_ID = arcTestnet.id

const rawAddress = import.meta.env.VITE_GREETING_CARDS_ADDRESS as string | undefined

export const CARDS_ADDRESS = rawAddress as Address | undefined
export const cardsContract = { address: CARDS_ADDRESS as Address, abi: greetingCardsAbi } as const

const usdcFact = getUsdc(CHAIN_ID)
if (!usdcFact) throw new Error('USDC is not registered for Arc Testnet')
export const USDC_ADDRESS = usdcFact.address as Address
export const usdcContract = { address: USDC_ADDRESS, abi: erc20Abi } as const

export const MAX_MESSAGE_BYTES = 280
export const GIFT_EXPIRY_SECONDS = 30 * 24 * 60 * 60

export interface Card {
  sender: Address
  recipient: Address
  createdAt: bigint
  theme: number
  claimed: boolean
  refunded: boolean
  giftAmount: bigint
  tipsTotal: bigint
  message: string
}

export const formatUsd = (raw: bigint): string => {
  const fixed = formatUnitsFixed(raw, USDC_DECIMALS, 2)
  return fixed
}

export function toUsdcUnits(value: string): bigint | null {
  if (!value || !/^\d*\.?\d*$/.test(value)) return null
  try {
    return parseUsdc(value)
  } catch {
    return null
  }
}

export const shortAddress = (addr: string): string => `${addr.slice(0, 6)}...${addr.slice(-4)}`

export const byteLength = (value: string): number => new TextEncoder().encode(value).length

export type GiftState = 'none' | 'pending' | 'claimed' | 'refunded'

export function giftState(card: Card): GiftState {
  if (card.giftAmount === 0n) return 'none'
  if (card.claimed) return 'claimed'
  if (card.refunded) return 'refunded'
  return 'pending'
}

export function expiresAt(card: Card): number {
  return (Number(card.createdAt) + GIFT_EXPIRY_SECONDS) * 1000
}

/** Maps a wallet or RPC error to a translation key. Returns null when the user simply cancelled. */
export function parseOnchainError(error: unknown): MessageKey | null {
  const message = error as { shortMessage?: string; message?: string } | null
  const text = `${message?.shortMessage ?? ''} ${message?.message ?? ''}`.toLowerCase()
  if (text.includes('user rejected') || text.includes('user denied') || text.includes('rejected the request')) return null
  if (text.includes('insufficient funds') || text.includes('exceeds balance') || text.includes('transfer amount exceeds')) {
    return 'err.insufficient'
  }
  if (text.includes('notrecipient')) return 'err.notRecipient'
  if (text.includes('giftnotexpired')) return 'err.notExpired'
  if (text.includes('selfrecipient')) return 'err.self'
  if (text.includes('reverted')) return 'err.reverted'
  if (text.includes('network') || text.includes('timeout')) return 'err.network'
  return 'err.generic'
}
