import { useCallback, useEffect, useState } from 'react'

const readId = (): bigint | undefined => {
  const raw = new URLSearchParams(window.location.search).get('card')
  return raw && /^\d{1,18}$/.test(raw) ? BigInt(raw) : undefined
}

/** Keeps the open card in the URL query so a card link opens it directly. */
export function useCardRoute() {
  const [cardId, setCardId] = useState<bigint | undefined>(readId)

  useEffect(() => {
    const onPop = () => setCardId(readId())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const openCard = useCallback((id: bigint) => {
    window.history.pushState({}, '', `/?card=${id}`)
    setCardId(id)
    window.scrollTo({ top: 0 })
  }, [])

  const closeCard = useCallback(() => {
    window.history.pushState({}, '', '/')
    setCardId(undefined)
  }, [])

  return { cardId, openCard, closeCard }
}
