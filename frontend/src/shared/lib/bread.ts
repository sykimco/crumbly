import cake from '../../assets/breads/cake.svg'
import campagne from '../../assets/breads/campagne.svg'
import cookie from '../../assets/breads/cookie.svg'
import morning from '../../assets/breads/morning.svg'
import pastry from '../../assets/breads/pastry.svg'
import snack from '../../assets/breads/snack.svg'

export type BreadKind =
  | 'soft_bread'
  | 'artisan_bread'
  | 'pastry'
  | 'savory_bread'
  | 'baked_treats'
  | 'cakes_desserts'

interface Bread {
  label: string
  image: string
  tile: string
}

export const BREADS: Record<BreadKind, Bread> = {
  soft_bread: {
    label: '식빵·모닝빵',
    image: morning,
    tile: 'var(--color-tile-peach)',
  },
  artisan_bread: {
    label: '식사빵·하드계열',
    image: campagne,
    tile: 'var(--color-tile-sand)',
  },
  pastry: {
    label: '페이스트리',
    image: pastry,
    tile: 'var(--color-tile-butter)',
  },
  savory_bread: {
    label: '간식·조리빵',
    image: snack,
    tile: 'var(--color-tile-sage)',
  },
  baked_treats: {
    label: '구움과자',
    image: cookie,
    tile: 'var(--color-tile-sand)',
  },
  cakes_desserts: {
    label: '케이크·디저트',
    image: cake,
    tile: 'var(--color-tile-peach)',
  },
}

export const BREAD_KINDS = Object.keys(BREADS) as BreadKind[]
export const BREAD_OPTIONS = BREAD_KINDS.map((value) => ({
  value,
  label: BREADS[value].label,
}))