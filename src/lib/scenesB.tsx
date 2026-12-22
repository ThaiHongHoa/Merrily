import type { ReactNode } from 'react'
import { Snow } from './scenesA'

const Steam = ({ x, y }: { x: number; y: number }) => (
  <g stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7">
    <path d={`M${x} ${y} q-8 -10 0 -20 q8 -10 0 -20`} />
    <path d={`M${x + 12} ${y + 4} q-8 -10 0 -20 q8 -10 0 -20`} opacity="0.6" />
  </g>
)

const Mug = ({ x, y, c, heart = false }: { x: number; y: number; c: string; heart?: boolean }) => (
  <g>
    <ellipse cx={x + 28} cy={y + 52} rx="48" ry="9" fill="#fff" opacity="0.9" />
    <path d={`M${x + 56} ${y + 14} h14 a14 14 0 0 1 0 28 h-14`} fill="none" stroke={c} strokeWidth="7" />
    <path d={`M${x} ${y} h56 v30 a22 22 0 0 1 -22 22 h-12 a22 22 0 0 1 -22 -22 Z`} fill={c} />
    <ellipse cx={x + 28} cy={y} rx="28" ry="7" fill="#3a2214" />
    <ellipse cx={x + 28} cy={y} rx="22" ry="5" fill="#8a5a3a" />
    {heart && <path d={`M${x + 28} ${y + 4} q-9 -7 -4 -9 q3 -1 4 2 q1 -3 4 -2 q5 2 -4 9 z`} fill="#fff4e0" />}
  </g>
)

export const CoffeeScene = (): ReactNode => (
  <>
    <rect x="14" y="14" width="110" height="82" rx="6" fill="#9fc3e8" opacity="0.35" stroke="#f4e3cf" strokeWidth="5" />
    <path d="M69 14 V96 M14 55 H124" stroke="#f4e3cf" strokeWidth="3" />
    <g opacity="0.8">
      {[[34, 30], [96, 44], [52, 76], [104, 82]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2" fill="#fff" />
      ))}
    </g>
    <rect x="0" y="138" width="320" height="42" fill="#7a4a2e" />
    <rect x="0" y="138" width="320" height="4" fill="#8f5a38" />
    <Steam x={128} y={88} />
    <Steam x={218} y={88} />
    <Mug x={100} y={100} c="#d7263d" heart />
    <Mug x={190} y={100} c="#2f9e6b" />
    <circle cx="274" cy="130" r="14" fill="#d9a25f" />
    <circle cx="270" cy="126" r="1.8" fill="#6b4226" />
    <circle cx="278" cy="132" r="1.8" fill="#6b4226" />
    <circle cx="271" cy="135" r="1.8" fill="#6b4226" />
    <path d="M40 150 l34 -6 M44 158 l34 -6" stroke="#b8793f" strokeWidth="5" strokeLinecap="round" />
    <g stroke="#fff" opacity="0.8" strokeWidth="1.6" strokeLinecap="round">
      <path d="M270 30 v14 M263 37 h14" />
      <path d="M296 62 v10 M291 67 h10" />
    </g>
  </>
)

const Burst = ({ x, y, r, c, n = 12 }: { x: number; y: number; r: number; c: string; n?: number }) => (
  <g transform={`translate(${x} ${y})`} stroke={c} strokeWidth="2.4" strokeLinecap="round" fill={c}>
    {Array.from({ length: n }).map((_, k) => {
      const a = (k / n) * Math.PI * 2
      return (
        <g key={k}>
          <line x1={Math.cos(a) * r * 0.35} y1={Math.sin(a) * r * 0.35} x2={Math.cos(a) * r * 0.8} y2={Math.sin(a) * r * 0.8} />
          <circle cx={Math.cos(a) * r} cy={Math.sin(a) * r} r="2.4" stroke="none" />
        </g>
      )
    })}
    <circle r="3" stroke="none" />
  </g>
)

export const FireworksScene = (): ReactNode => (
  <>
    <g fill="#fff" opacity="0.8">
      {[[20, 20], [300, 24], [150, 12], [60, 90], [270, 90], [210, 18]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.3" />
      ))}
    </g>
    <Burst x={90} y={62} r={36} c="#ffcd83" />
    <Burst x={228} y={50} r={44} c="#f05c6b" n={14} />
    <Burst x={160} y={92} r={24} c="#5fbeff" n={10} />
    <g fill="#0b1426">
      {[[0, 130, 30, 50], [30, 112, 26, 68], [56, 140, 24, 40], [80, 120, 30, 60], [110, 138, 22, 42], [132, 126, 28, 54], [160, 142, 24, 38], [184, 118, 30, 62], [214, 136, 24, 44], [238, 108, 28, 72], [266, 132, 26, 48], [292, 120, 28, 60]].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} />
      ))}
    </g>
    <g fill="#ffd96b" opacity="0.9">
      {[[38, 124], [44, 134], [86, 132], [96, 144], [140, 138], [192, 130], [200, 142], [246, 122], [252, 136], [298, 134], [64, 150], [222, 150]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="3" height="4" />
      ))}
    </g>
  </>
)

export const CountdownScene = (): ReactNode => (
  <>
    {Array.from({ length: 28 }).map((_, i) => {
      const x = (i * 53) % 310 + 6
      const y = (i * 37) % 160 + 6
      const c = ['#ffcd83', '#f05c6b', '#5fbeff', '#7ef1b3', '#af8ff4'][i % 5]
      return <rect key={i} x={x} y={y} width="6" height="3" fill={c} transform={`rotate(${(i * 47) % 180} ${x} ${y})`} opacity="0.9" />
    })}
    <circle cx="160" cy="88" r="62" fill="#fff" stroke="#ffd96b" strokeWidth="8" />
    <circle cx="160" cy="88" r="52" fill="none" stroke="#e3e8f2" strokeWidth="1.5" />
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i / 12) * Math.PI * 2
      const big = i % 3 === 0
      return (
        <line
          key={i}
          x1={160 + Math.sin(a) * (big ? 40 : 44)}
          y1={88 - Math.cos(a) * (big ? 40 : 44)}
          x2={160 + Math.sin(a) * 50}
          y2={88 - Math.cos(a) * 50}
          stroke="#122d45"
          strokeWidth={big ? 3.5 : 1.8}
          strokeLinecap="round"
        />
      )
    })}
    <line x1="160" y1="88" x2="160" y2="50" stroke="#122d45" strokeWidth="5" strokeLinecap="round" />
    <line x1="160" y1="88" x2="160" y2="40" stroke="#d7263d" strokeWidth="3" strokeLinecap="round" />
    <circle cx="160" cy="88" r="5" fill="#122d45" />
    <path d="M88 150 L96 112 H118 L126 150 Z" fill="#cfe3fb" opacity="0.9" />
    <path d="M194 150 L202 112 H224 L232 150 Z" fill="#cfe3fb" opacity="0.9" />
    <path d="M91 134 H123 L126 150 H88 Z" fill="#ffd96b" />
    <path d="M197 134 H229 L232 150 H194 Z" fill="#ffd96b" />
    <g fill="#fff">
      <circle cx="104" cy="104" r="2.5" />
      <circle cx="214" cy="104" r="2.5" />
      <circle cx="110" cy="94" r="1.8" />
      <circle cx="208" cy="94" r="1.8" />
    </g>
  </>
)

export const SnowmanScene = (): ReactNode => (
  <>
    <Snow opacity={0.8} />
    <path d="M0 150 Q80 134 160 146 T320 140 V180 H0 Z" fill="#fff" />
    <g transform="translate(40 150) scale(1.3)">
      <path d="M0 -46 L16 -22 H8 L22 0 H-22 L-8 -22 H-16 Z" fill="#1f5e4a" />
    </g>
    <g stroke="#6b4226" strokeWidth="4" strokeLinecap="round">
      <path d="M118 108 L88 90 M88 90 L80 80 M88 90 L80 94" />
      <path d="M202 108 L232 90 M232 90 L240 80 M232 90 L240 94" />
    </g>
    <circle cx="160" cy="130" r="36" fill="#fff" stroke="#dbe7f7" strokeWidth="2" />
    <circle cx="160" cy="86" r="28" fill="#fff" stroke="#dbe7f7" strokeWidth="2" />
    <circle cx="160" cy="48" r="22" fill="#fff" stroke="#dbe7f7" strokeWidth="2" />
    <rect x="140" y="26" width="40" height="8" rx="2" fill="#122d45" />
    <rect x="148" y="8" width="24" height="22" rx="2" fill="#122d45" />
    <rect x="148" y="22" width="24" height="5" fill="#d7263d" />
    <circle cx="152" cy="46" r="2.6" fill="#122d45" />
    <circle cx="168" cy="46" r="2.6" fill="#122d45" />
    <path d="M160 52 L182 56 L160 59 Z" fill="#f58a2a" />
    {[[153, 56], [158, 58.5], [164, 58.5], [169, 56]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="1.1" fill="#122d45" />
    ))}
    <path d="M134 68 Q160 80 186 68 L184 78 Q160 90 136 78 Z" fill="#d7263d" />
    <path d="M178 76 L190 100 L180 102 L174 82 Z" fill="#b3263e" />
    {[100, 126, 150].map((y, i) => (
      <circle key={i} cx="160" cy={y} r="3.2" fill="#122d45" />
    ))}
  </>
)

const Gift = ({ x, y, w, h, c, r = '#fff' }: { x: number; y: number; w: number; h: number; c: string; r?: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="3" fill={c} />
    <rect x={x + w / 2 - 4} y={y} width="8" height={h} fill={r} />
    <rect x={x} y={y + h * 0.3} width={w} height="7" fill={r} opacity="0.9" />
    <path d={`M${x + w / 2} ${y} q-18 -16 -20 -4 q4 8 20 4 q16 4 20 -4 q-2 -12 -20 4 z`} fill={r} />
  </g>
)

export const GiftScene = (): ReactNode => (
  <>
    <rect x="0" y="152" width="320" height="28" fill="#fff" opacity="0.55" />
    <g fill="#ffd96b">
      {[[40, 30], [280, 40], [90, 80], [250, 90], [200, 24]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y})`} d="M0 -8 L2.4 -2.4 L8 0 L2.4 2.4 L0 8 L-2.4 2.4 L-8 0 L-2.4 -2.4 Z" />
      ))}
    </g>
    <Gift x={52} y={110} w={64} h={44} c="#2f9e6b" r="#ffd96b" />
    <Gift x={198} y={106} w={72} h={48} c="#5b6fd6" r="#fff" />
    <Gift x={118} y={74} w={84} h={80} c="#d7263d" r="#ffd96b" />
    <Gift x={236} y={70} w={40} h={36} c="#f58a2a" r="#fff" />
    <circle cx="40" cy="146" r="9" fill="#f05c6b" />
    <circle cx="36" cy="143" r="2.4" fill="#fff" opacity="0.7" />
  </>
)

export const NightScene = (): ReactNode => (
  <>
    <g fill="#fff">
      {[[24, 20, 2], [60, 54, 1.4], [100, 24, 1.8], [150, 14, 1.4], [220, 22, 2], [250, 60, 1.4], [294, 32, 1.8], [30, 90, 1.4], [286, 96, 1.4], [190, 56, 1.4]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} />
      ))}
    </g>
    <path d="M236 28 a28 28 0 1 0 28 38 a22 22 0 1 1 -28 -38 z" fill="#ffe9a8" />
    <path d="M110 18 L115 36 L132 40 L115 44 L110 62 L105 44 L88 40 L105 36 Z" fill="#ffd96b" />
    <path d="M110 40 m-22 0 h44" stroke="#ffd96b" strokeWidth="1" opacity="0.6" />
    <path d="M0 140 Q70 100 140 134 T320 120 V180 H0 Z" fill="#1c2a5c" />
    <path d="M0 160 Q90 128 170 156 T320 148 V180 H0 Z" fill="#101a3d" />
    <g transform="translate(70 160) scale(1.2)">
      <path d="M0 -46 L16 -22 H8 L22 0 H-22 L-8 -22 H-16 Z" fill="#0b1426" />
    </g>
    <g transform="translate(250 162) scale(1)">
      <path d="M0 -46 L16 -22 H8 L22 0 H-22 L-8 -22 H-16 Z" fill="#0b1426" />
    </g>
    <path d="M60 30 L20 50" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    <circle cx="60" cy="30" r="2.6" fill="#fff" />
  </>
)
