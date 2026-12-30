import type { CourseBakery } from '../../features/course/types'

/** 기준 빵집에서 가까운 순서로 고른다. 대전 안에서만 비교하므로 평면 거리로 충분하다. */
export function findNearby<T extends CourseBakery>(origin: CourseBakery, candidates: T[], count: number) {
  const longitudeScale = Math.cos((origin.latitude * Math.PI) / 180)
  const distance = (bakery: CourseBakery) => Math.hypot(
    bakery.latitude - origin.latitude,
    (bakery.longitude - origin.longitude) * longitudeScale,
  )
  return [...candidates].sort((a, b) => distance(a) - distance(b)).slice(0, count)
}
