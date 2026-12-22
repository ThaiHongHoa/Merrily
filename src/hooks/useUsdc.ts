import { useAccount, useReadContract } from 'wagmi'
import { zeroAddress } from 'viem'
import { CHAIN_ID, cardsContract, usdcContract } from '@/lib/greetingCards'
import { useTx } from './useTx'

/** Live USDC balance (ERC-20 view) and allowance toward the cards contract. */
export function useUsdc() {
  const { address } = useAccount()
  const owner = address ?? zeroAddress
  const balance = useReadContract({
    ...usdcContract,
    functionName: 'balanceOf',
    args: [owner],
    chainId: CHAIN_ID,
    query: { enabled: !!address, refetchInterval: 8000 },
  })
  const allowance = useReadContract({
    ...usdcContract,
    functionName: 'allowance',
    args: [owner, cardsContract.address],
    chainId: CHAIN_ID,
    query: { enabled: !!address },
  })
  const refetchBalance = balance.refetch
  const refetchAllowance = allowance.refetch
  return {
    balance: address ? balance.data : undefined,
    balanceLoading: !!address && balance.isLoading,
    allowance: allowance.data,
    refetch: () => {
      void refetchBalance()
      void refetchAllowance()
    },
  }
}

/** Exact-amount USDC approval for the cards contract. */
export function useApproval(needed: bigint) {
  const { allowance, refetch } = useUsdc()
  const tx = useTx(() => refetch())
  const needsApproval = needed > 0n && (allowance ?? 0n) < needed
  const approve = () =>
    tx.send({
      ...usdcContract,
      functionName: 'approve',
      args: [cardsContract.address, needed],
      chainId: CHAIN_ID,
    })
  return { needsApproval, approve, tx }
}
