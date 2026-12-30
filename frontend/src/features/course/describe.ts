import { BREADS } from '../../shared/lib/bread'
import type { Course, CourseBakery, CourseStop, Transport } from './types'

export const TRANSPORT_LABELS: Record<Transport, string> = {
  WALK: '도보',
  TRANSIT: '대중교통',
  CAR: '자동차',
}

export const TRANSPORTS = Object.keys(TRANSPORT_LABELS) as Transport[]

export const TRANSPORT_OPTIONS = TRANSPORTS.map((value) => ({ value, label: TRANSPORT_LABELS[value] }))

/** 예: "중구, 동구" */
export function describeDistricts(stops: Pick<CourseBakery, 'district'>[]) {
  return [...new Set(stops.map((stop) => stop.district))].join(', ')
}

/** 예: "도보 · 2곳" */
export function describePlan({ stops, transport }: { stops: unknown[]; transport: Transport }) {
  return `${TRANSPORT_LABELS[transport]} · ${stops.length}곳`
}

/** 예: "중구, 동구 · 도보 · 2곳" */
export function describeCourse(course: Pick<Course, 'stops' | 'transport'>) {
  return [describeDistricts(course.stops), describePlan(course)].filter(Boolean).join(' · ')
}

export function describeWait(waitMinutes: number | null) {
  if (waitMinutes === null) return null
  return waitMinutes === 0 ? '바로 입장' : `${waitMinutes}분 기다림`
}

/** 첫 빵집과 마지막 빵집에 도착한 시각. 적지 않은 코스는 지어내지 않고 null을 돌려준다. */
export function describeHours(stops: Pick<CourseStop, 'arrivedAt'>[]) {
  const first = stops.at(0)?.arrivedAt
  const last = stops.at(-1)?.arrivedAt
  return first && last ? `${first} ~ ${last}` : null
}

/** 빵 종류와 직접 적은 태그를 한 줄로 잇는다. */
export function listCourseTags({ kinds, tags }: Pick<Course, 'kinds' | 'tags'>) {
  return [...kinds.map((kind) => BREADS[kind].label), ...tags]
}

export function toMapPoints(bakeries: CourseBakery[]) {
  return bakeries.map(({ bakeryId, name, latitude, longitude }) => ({ id: bakeryId, name, latitude, longitude }))
}
