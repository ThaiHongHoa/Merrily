import { useEffect, useRef } from 'react'
import { useWaitForTransactionReceipt, useWriteContract } from 'wagmi'
import { toast } from 'sonner'
import type { TransactionReceipt } from 'viem'
import { useI18n } from '@/i18n/context'
import { parseOnchainError } from '@/lib/greetingCards'

type WriteArgs = Parameters<ReturnType<typeof useWriteContract>['writeContract']>[0]

/** Wraps a contract write with real wallet and confirmation states. */
export function useTx(onSuccess?: (receipt: TransactionReceipt) => void) {
  const { t } = useI18n()
  const translate = useRef(t)
  useEffect(() => {
    translate.current = t
  })

  const { writeContract, data: hash, isPending, reset } = useWriteContract({
    mutation: {
      onError: (error) => {
        const key = parseOnchainError(error)
        if (key) toast.error(translate.current(key))
      },
    },
  })
  const { data: receipt, isLoading: isConfirming } = useWaitForTransactionReceipt({ hash })

  const callback = useRef(onSuccess)
  useEffect(() => {
    callback.current = onSuccess
  })

  const handled = useRef<string>()
  useEffect(() => {
    if (!receipt || handled.current === receipt.transactionHash) return
    handled.current = receipt.transactionHash
    if (receipt.status === 'success') callback.current?.(receipt)
    else toast.error(translate.current('common.txFailed'))
  }, [receipt])

  return {
    send: (args: WriteArgs) => writeContract(args),
    hash,
    receipt,
    isPending,
    isConfirming,
    busy: isPending ? ('wallet' as const) : isConfirming ? ('confirming' as const) : null,
    reset,
  }
}
