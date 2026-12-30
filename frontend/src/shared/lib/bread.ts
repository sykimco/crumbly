import bagel from '../../assets/breads/bagel.svg'
import baguette from '../../assets/breads/baguette.svg'
import creamBun from '../../assets/breads/cream-bun.svg'
import croissant from '../../assets/breads/croissant.svg'
import loaf from '../../assets/breads/loaf.svg'
import madeleine from '../../assets/breads/madeleine.svg'
import saltBread from '../../assets/breads/salt-bread.svg'
import soboro from '../../assets/breads/soboro.svg'

export type BreadName =
  | 'saltBread' | 'loaf' | 'creamBun' | 'croissant'
  | 'madeleine' | 'bagel' | 'soboro' | 'baguette'

interface Bread {
  label: string
  image: string
  tile: string
}

export const BREADS: Record<BreadName, Bread> = {
  saltBread: { label: '소금빵', image: saltBread, tile: 'var(--color-tile-butter)' },
  loaf: { label: '식빵', image: loaf, tile: 'var(--color-tile-peach)' },
  creamBun: { label: '크림빵', image: creamBun, tile: 'var(--color-tile-sage)' },
  croissant: { label: '크루아상', image: croissant, tile: 'var(--color-tile-sky)' },
  madeleine: { label: '구움과자', image: madeleine, tile: 'var(--color-tile-sage)' },
  bagel: { label: '베이글', image: bagel, tile: 'var(--color-tile-butter)' },
  soboro: { label: '소보로', image: soboro, tile: 'var(--color-tile-sky)' },
  baguette: { label: '바게트', image: baguette, tile: 'var(--color-tile-peach)' },
}

export const BREAD_NAMES = Object.keys(BREADS) as BreadName[]

/** 같은 빵집은 어느 화면에서나 같은 빵과 같은 색으로 보이게 한다. */
export function breadOfBakery(bakeryId: number): BreadName {
  return BREAD_NAMES[(Math.max(bakeryId, 1) - 1) % BREAD_NAMES.length]
}
