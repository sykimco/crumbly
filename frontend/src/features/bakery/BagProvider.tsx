import { useState, type ReactNode } from 'react'
import { BagContext, type Bag } from './bag'
import type { BakeryPlace } from './types'

const KEY = 'crumbly:bag'

/** 로그인하러 Google에 다녀와도 남도록 이 탭에 저장한다. */
function readBag(): BakeryPlace[] {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? '[]')
  } catch {
    return []
  }
}

function BagProvider({ children }: { children: ReactNode }) {
  const [bakeries, setBakeries] = useState(readBag)

  function save(next: BakeryPlace[]) {
    setBakeries(next)
    sessionStorage.setItem(KEY, JSON.stringify(next))
  }

  const has = (bakeryId: number) => bakeries.some((bakery) => bakery.bakeryId === bakeryId)

  const bag: Bag = {
    bakeries,
    has,
    toggle: ({ bakeryId, name, region, district, latitude, longitude }) => save(has(bakeryId)
      ? bakeries.filter((bakery) => bakery.bakeryId !== bakeryId)
      : [...bakeries, { bakeryId, name, region, district, latitude, longitude }]),
    clear: () => save([]),
  }

  return <BagContext value={bag}>{children}</BagContext>
}

export default BagProvider
