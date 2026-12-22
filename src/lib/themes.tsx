import type { ReactNode } from 'react'
import { FamilyScene, HouseScene, ReindeerScene, SantaScene, SnowScene, TreeScene } from './scenesA'
import { CoffeeScene, CountdownScene, FireworksScene, GiftScene, NightScene, SnowmanScene } from './scenesB'

export interface CardTheme {
  id: number
  /** Default (Vietnamese) label. Displayed names come from the i18n keys `theme.<id>`. */
  name: string
  from: string
  to: string
  scene: () => ReactNode
}

/** Theme ids are stored onchain (0..11), so never reorder this list. */
export const THEMES: CardTheme[] = [
  { id: 0, name: 'Tuyết trắng', from: '#cfe3fb', to: '#8fb4e6', scene: SnowScene },
  { id: 1, name: 'Cây thông', from: '#1c5a45', to: '#0f3b2e', scene: TreeScene },
  { id: 2, name: 'Ông già Noel', from: '#c93a52', to: '#7e1427', scene: SantaScene },
  { id: 3, name: 'Tuần lộc', from: '#243f78', to: '#0d1b2f', scene: ReindeerScene },
  { id: 4, name: 'Ngôi nhà ấm', from: '#3a4a86', to: '#f4b183', scene: HouseScene },
  { id: 5, name: 'Gia đình', from: '#fde9c7', to: '#f7c98b', scene: FamilyScene },
  { id: 6, name: 'Cà phê', from: '#5b3a29', to: '#c08a5a', scene: CoffeeScene },
  { id: 7, name: 'Pháo hoa', from: '#0d1b2f', to: '#26345f', scene: FireworksScene },
  { id: 8, name: 'Giao thừa', from: '#3b2f7a', to: '#1b1450', scene: CountdownScene },
  { id: 9, name: 'Người tuyết', from: '#d9ecff', to: '#a9cdf2', scene: SnowmanScene },
  { id: 10, name: 'Hộp quà', from: '#ffe3a3', to: '#f7b955', scene: GiftScene },
  { id: 11, name: 'Đêm sao', from: '#12204a', to: '#3b2f7a', scene: NightScene },
]

export const getTheme = (id: number): CardTheme => THEMES[id] ?? THEMES[0]
