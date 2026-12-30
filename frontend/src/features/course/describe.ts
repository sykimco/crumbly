import { breadOfBakery } from '../../shared/lib/bread'
import type { Course, CourseBakery, Transport } from './types'

export const TRANSPORT_LABELS: Record<Transport, string> = {
  WALK: '도보',
  TRANSIT: '대중교통',
  CAR: '자동차',
}

export const TRANSPORTS = Object.keys(TRANSPORT_LABELS) as Transport[]

/** 예: "중구, 동구 · 도보 · 2곳" */
export function describeCourse({ stops, transport }: Pick<Course, 'stops' | 'transport'>) {
  const districts = [...new Set(stops.map((stop) => stop.district))].join(', ')
  return [districts, TRANSPORT_LABELS[transport], `${stops.length}곳`].filter(Boolean).join(' · ')
}

/** 예: "크럼블 베이커리 → 오늘의 빵" */
export function describeRoute(stops: Pick<CourseBakery, 'name'>[]) {
  return stops.map((stop) => stop.name).join(' → ')
}

export function describeWait(waitMinutes: number | null) {
  if (waitMinutes === null) return null
  return waitMinutes === 0 ? '바로 입장' : `${waitMinutes}분 기다림`
}

export function toMapPoints(bakeries: CourseBakery[]) {
  return bakeries.map(({ bakeryId, name, latitude, longitude }) => ({
    id: bakeryId, name, latitude, longitude, bread: breadOfBakery(bakeryId),
  }))
}
