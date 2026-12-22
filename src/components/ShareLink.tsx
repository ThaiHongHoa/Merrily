import { useEffect, useState } from 'react'
import { Check, Copy, Share2 } from 'lucide-react'
import { toast } from 'sonner'
import { useI18n } from '@/i18n/context'
import { buildShareLink } from '@/lib/share'

/** Copy-only share link for a card. The base resolves once so Safari keeps user activation. */
export function ShareLink({ cardId }: { cardId: bigint | number }) {
  const { t } = useI18n()
  const [link, setLink] = useState<string>()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let live = true
    void buildShareLink(`/?card=${cardId}`).then((url) => {
      if (live) setLink(url)
    })
    return () => {
      live = false
    }
  }, [cardId])

  const copy = async () => {
    if (!link) return
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      toast.error(t('share.copyFail'))
    }
  }

  const share = async () => {
    if (!link) return
    try {
      await navigator.share({ title: t('share.title'), url: link })
    } catch {
      /* người dùng đóng bảng chia sẻ */
    }
  }

  return (
    <div className="glass-inner rounded-2xl p-3">
      <div className="mono mb-2 truncate rounded-xl bg-white/60 px-3 py-2 text-[11px]" style={{ color: 'var(--ink-2)' }}>
        {link ?? t('share.creating')}
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          disabled={!link}
          onClick={() => void copy()}
          className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl text-xs font-semibold disabled:opacity-40"
          style={{ background: 'var(--accent)', color: '#fff' }}
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied ? t('share.copied') : t('share.copy')}
        </button>
        {typeof navigator !== 'undefined' && 'share' in navigator && (
          <button
            type="button"
            disabled={!link}
            onClick={() => void share()}
            aria-label={t('share.aria')}
            className="glass-pill flex min-h-11 w-11 items-center justify-center rounded-xl disabled:opacity-40"
          >
            <Share2 className="size-4" />
          </button>
        )}
      </div>
    </div>
  )
}
