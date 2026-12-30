import { createContext, useContext } from 'react'
import type { BakeryPlace } from './types'

/** 코스로 만들려고 담아 둔 빵집. 로그인하지 않아도 담을 수 있다. */
export interface Bag {
  bakeries: BakeryPlace[]
  has: (bakeryId: number) => boolean
  toggle: (bakery: BakeryPlace) => void
  clear: () => void
}

export const BagContext = createContext<Bag | null>(null)

export function useBag() {
  const bag = useContext(BagContext)
  if (!bag) throw new Error('useBag은 BagProvider 안에서 사용해야 합니다.')
  return bag
}
