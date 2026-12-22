import { getTheme } from '@/lib/themes'

interface Props {
  theme: number
  className?: string
}

/** The illustrated scene of a theme, without any text. Fills its parent. */
export function SceneArt({ theme, className = '' }: Props) {
  const t = getTheme(theme)
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: `linear-gradient(165deg, ${t.from}, ${t.to})` }}>
      <svg viewBox="0 0 320 180" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        {t.scene()}
      </svg>
    </div>
  )
}
