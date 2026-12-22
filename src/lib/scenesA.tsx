import type { ReactNode } from 'react'

/** Falling snow dots shared by many scenes. */
export const Snow = ({ opacity = 0.85 }: { opacity?: number }) => (
  <g fill="#fff" opacity={opacity}>
    {[
      [20, 24, 2.2], [58, 70, 1.6], [96, 16, 2], [140, 48, 1.5], [186, 22, 2.4], [228, 62, 1.8],
      [270, 18, 2.2], [300, 74, 1.6], [34, 118, 1.8], [118, 96, 1.5], [214, 104, 2], [288, 128, 1.8],
      [76, 150, 1.6], [250, 150, 1.5],
    ].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} />
    ))}
  </g>
)

const Flake = ({ x, y, r, c = '#fff' }: { x: number; y: number; r: number; c?: string }) => (
  <g transform={`translate(${x} ${y})`} stroke={c} strokeWidth="2" strokeLinecap="round" fill="none">
    {[0, 60, 120].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <path d={`M0 ${-r} V${r}`} />
        <path d={`M-${r * 0.25} ${-r * 0.72} L0 ${-r * 0.45} L${r * 0.25} ${-r * 0.72}`} />
        <path d={`M-${r * 0.25} ${r * 0.72} L0 ${r * 0.45} L${r * 0.25} ${r * 0.72}`} />
      </g>
    ))}
  </g>
)

const Pine = ({ x, y, s = 1, c = '#1f5e4a' }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -46 L16 -22 H8 L22 0 H-22 L-8 -22 H-16 Z" fill={c} />
    <rect x="-3" y="0" width="6" height="8" fill="#5a3a22" />
  </g>
)

const Ground = ({ c = '#fff', y = 150 }: { c?: string; y?: number }) => (
  <path d={`M0 ${y} Q80 ${y - 14} 160 ${y - 4} T320 ${y - 8} V180 H0 Z`} fill={c} />
)

export const SnowScene = (): ReactNode => (
  <>
    <Snow />
    <circle cx="258" cy="40" r="20" fill="#fff" opacity="0.9" />
    <circle cx="266" cy="35" r="18" fill="#a5c4ee" opacity="0.55" />
    <Flake x={70} y={56} r={26} />
    <Flake x={160} y={92} r={16} />
    <Flake x={236} y={110} r={12} />
    <Pine x={36} y={150} s={1.5} />
    <Pine x={288} y={152} s={1.8} />
    <Pine x={262} y={146} s={1} c="#2a7a5f" />
    <Ground />
  </>
)

export const TreeScene = (): ReactNode => (
  <>
    <Snow opacity={0.6} />
    <Ground c="#e8f1ff" y={158} />
    <rect x="152" y="128" width="16" height="22" rx="2" fill="#6b4226" />
    <path d="M160 24 L196 66 H180 L210 100 H190 L224 136 H96 L130 100 H110 L140 66 H124 Z" fill="#2f9e6b" />
    <path d="M160 24 L178 50 H142 Z" fill="#3bbf86" />
    <path d="M124 70 Q160 84 196 70" stroke="#ffcd83" strokeWidth="2.5" fill="none" />
    <path d="M110 104 Q160 122 210 104" stroke="#ffcd83" strokeWidth="2.5" fill="none" />
    {[
      [142, 84, '#f05c6b'], [176, 90, '#5fbeff'], [128, 118, '#ffcd83'], [162, 114, '#f05c6b'],
      [196, 120, '#af8ff4'], [150, 58, '#ffcd83'], [172, 62, '#f05c6b'],
    ].map(([x, y, c], i) => (
      <circle key={i} cx={x as number} cy={y as number} r="5" fill={c as string} />
    ))}
    <path d="M160 6 L164 18 L177 19 L167 27 L171 40 L160 33 L149 40 L153 27 L143 19 L156 18 Z" fill="#ffd96b" />
    <rect x="62" y="132" width="32" height="26" rx="3" fill="#f05c6b" />
    <rect x="75" y="132" width="6" height="26" fill="#ffcd83" />
    <rect x="228" y="136" width="28" height="22" rx="3" fill="#5fbeff" />
    <rect x="239" y="136" width="6" height="22" fill="#fff" />
    <rect x="100" y="142" width="22" height="16" rx="3" fill="#ffcd83" />
    <rect x="108" y="142" width="5" height="16" fill="#f05c6b" />
  </>
)

export const SantaScene = (): ReactNode => (
  <>
    <Snow opacity={0.5} />
    <path d="M70 180 Q70 120 160 118 Q250 120 250 180 Z" fill="#fff" />
    <circle cx="160" cy="84" r="46" fill="#f4c7a1" />
    <path d="M114 88 Q112 150 160 160 Q208 150 206 88 Q190 112 160 108 Q130 112 114 88 Z" fill="#fff" />
    <path d="M122 70 Q160 40 198 70 L202 82 Q160 64 118 82 Z" fill="#fff" opacity="0" />
    <path d="M112 68 Q160 -4 210 62 L208 74 Q160 52 114 76 Z" fill="#d7263d" />
    <path d="M214 56 Q246 40 238 88 Q232 70 214 70 Z" fill="#d7263d" />
    <rect x="110" y="64" width="100" height="16" rx="8" fill="#fff" />
    <circle cx="240" cy="92" r="11" fill="#fff" />
    <ellipse cx="160" cy="104" rx="24" ry="9" fill="#fff" />
    <circle cx="160" cy="92" r="7" fill="#e58b7b" />
    <circle cx="143" cy="82" r="3.6" fill="#122d45" />
    <circle cx="177" cy="82" r="3.6" fill="#122d45" />
    <circle cx="132" cy="94" r="7" fill="#f28d8d" opacity="0.5" />
    <circle cx="188" cy="94" r="7" fill="#f28d8d" opacity="0.5" />
    <path d="M148 118 Q160 126 172 118" stroke="#c9566a" strokeWidth="3" strokeLinecap="round" fill="none" />
  </>
)

export const ReindeerScene = (): ReactNode => (
  <>
    <Snow opacity={0.7} />
    {[[40, 30], [280, 40], [250, 20], [70, 80], [300, 100]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="1.8" fill="#ffd96b" />
    ))}
    <g stroke="#8a5530" strokeWidth="5" strokeLinecap="round" fill="none">
      <path d="M130 62 Q112 40 104 14 M118 44 Q96 44 88 34 M112 28 Q100 20 98 10" />
      <path d="M190 62 Q208 40 216 14 M202 44 Q224 44 232 34 M208 28 Q220 20 222 10" />
    </g>
    <ellipse cx="124" cy="78" rx="14" ry="9" fill="#a8683a" transform="rotate(-30 124 78)" />
    <ellipse cx="196" cy="78" rx="14" ry="9" fill="#a8683a" transform="rotate(30 196 78)" />
    <path d="M122 72 Q160 56 198 72 Q204 128 184 150 Q160 168 136 150 Q116 128 122 72 Z" fill="#b97a45" />
    <ellipse cx="160" cy="138" rx="28" ry="22" fill="#e3b98a" />
    <circle cx="160" cy="132" r="9" fill="#e11d48" />
    <circle cx="157" cy="129" r="2.6" fill="#fff" opacity="0.7" />
    <circle cx="140" cy="102" r="6" fill="#fff" />
    <circle cx="180" cy="102" r="6" fill="#fff" />
    <circle cx="141" cy="103" r="3.2" fill="#122d45" />
    <circle cx="181" cy="103" r="3.2" fill="#122d45" />
    <path d="M110 164 Q160 150 210 164 L206 176 Q160 164 114 176 Z" fill="#d7263d" />
    <circle cx="128" cy="169" r="3" fill="#fff" />
    <circle cx="192" cy="169" r="3" fill="#fff" />
  </>
)

export const HouseScene = (): ReactNode => (
  <>
    <Snow opacity={0.7} />
    {[[40, 24], [90, 44], [250, 22], [296, 50], [200, 30]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="1.5" fill="#fff" />
    ))}
    <Ground c="#f3f7ff" y={156} />
    <Pine x={50} y={152} s={1.7} />
    <Pine x={282} y={154} s={1.4} />
    <rect x="212" y="52" width="16" height="30" fill="#8a4a3a" />
    <rect x="209" y="48" width="22" height="7" rx="2" fill="#fff" />
    <g fill="#fff" opacity="0.7">
      <circle cx="222" cy="38" r="6" />
      <circle cx="230" cy="26" r="8" />
      <circle cx="242" cy="12" r="9" />
    </g>
    <rect x="96" y="92" width="128" height="62" fill="#e8c9a0" />
    <path d="M84 96 L160 40 L236 96 Z" fill="#7a3b2e" />
    <path d="M84 96 L160 40 L236 96 L224 96 L160 52 L96 96 Z" fill="#fff" />
    <rect x="106" y="104" width="30" height="26" rx="2" fill="#ffd96b" />
    <path d="M121 104 V130 M106 117 H136" stroke="#8a4a3a" strokeWidth="2" />
    <rect x="184" y="104" width="30" height="26" rx="2" fill="#ffd96b" />
    <path d="M199 104 V130 M184 117 H214" stroke="#8a4a3a" strokeWidth="2" />
    <rect x="146" y="112" width="28" height="42" rx="3" fill="#b3263e" />
    <circle cx="160" cy="124" r="8" fill="none" stroke="#2f9e6b" strokeWidth="3" />
    <circle cx="160" cy="116" r="2.2" fill="#f05c6b" />
    <circle cx="168" cy="144" r="1.8" fill="#ffd96b" />
    {[96, 112, 128, 144, 160, 176, 192, 208, 224].map((x, i) => (
      <circle key={x} cx={x} cy={96} r="2.4" fill={['#f05c6b', '#ffd96b', '#5fbeff', '#7ef1b3'][i % 4]} />
    ))}
  </>
)

const Person = ({ x, h, body, hair, skin = '#f4c7a1', skirt = false }: { x: number; h: number; body: string; hair: string; skin?: string; skirt?: boolean }) => {
  const base = 160
  const head = h * 0.14
  const top = base - h
  return (
    <g>
      <rect x={x - h * 0.1} y={base - h * 0.28} width={h * 0.07} height={h * 0.28} rx="2" fill="#2b3a67" />
      <rect x={x + h * 0.03} y={base - h * 0.28} width={h * 0.07} height={h * 0.28} rx="2" fill="#2b3a67" />
      {skirt ? (
        <path d={`M${x - h * 0.2} ${base - h * 0.26} L${x - h * 0.12} ${top + h * 0.34} H${x + h * 0.12} L${x + h * 0.2} ${base - h * 0.26} Z`} fill={body} />
      ) : (
        <rect x={x - h * 0.15} y={top + h * 0.3} width={h * 0.3} height={h * 0.44} rx={h * 0.07} fill={body} />
      )}
      <rect x={x - h * 0.15} y={top + h * 0.3} width={h * 0.3} height={h * 0.2} rx={h * 0.07} fill={body} />
      <circle cx={x} cy={top + head + h * 0.04} r={head} fill={skin} />
      <path d={`M${x - head} ${top + head} Q${x} ${top - head * 0.5} ${x + head} ${top + head} Q${x} ${top + head * 0.4} ${x - head} ${top + head} Z`} fill={hair} />
      <circle cx={x - head * 0.35} cy={top + head + h * 0.05} r="1.4" fill="#122d45" />
      <circle cx={x + head * 0.35} cy={top + head + h * 0.05} r="1.4" fill="#122d45" />
    </g>
  )
}

export const FamilyScene = (): ReactNode => (
  <>
    <rect x="0" y="154" width="320" height="26" fill="#c98a54" />
    <rect x="22" y="22" width="52" height="64" rx="4" fill="#cfe3fb" stroke="#fff" strokeWidth="5" />
    <path d="M48 22 V86 M22 54 H74" stroke="#fff" strokeWidth="3" />
    <circle cx="38" cy="38" r="1.6" fill="#fff" />
    <circle cx="60" cy="68" r="1.6" fill="#fff" />
    <g transform="translate(262 150) scale(0.9)">
      <path d="M0 -92 L24 -54 H12 L32 -24 H16 L40 0 H-40 L-16 -24 H-32 L-12 -54 H-24 Z" fill="#2f9e6b" />
      <circle cx="-8" cy="-40" r="3.5" fill="#f05c6b" />
      <circle cx="10" cy="-16" r="3.5" fill="#ffcd83" />
      <path d="M0 -104 L3 -96 L12 -95 L5 -89 L7 -80 L0 -85 L-7 -80 L-5 -89 L-12 -95 L-3 -96 Z" fill="#ffd96b" />
    </g>
    <Person x={104} h={118} body="#b3263e" hair="#3b2a20" />
    <Person x={140} h={74} body="#ffcd83" hair="#c98a54" skirt />
    <Person x={176} h={112} body="#2f9e6b" hair="#7a4a2e" skirt />
    <Person x={212} h={78} body="#5fbeff" hair="#3b2a20" />
    <path d="M150 20 q-5 -8 0 -11 q5 -3 8 3 q3 -6 8 -3 q5 3 0 11 l-8 8 z" fill="#f05c6b" />
  </>
)
