import { formatPlace } from '../../shared/lib/region'
import type { Course, CourseBakery, Transport } from './types'

export const TRANSPORT_LABELS: Record<Transport, string> = {
  WALK: '도보',
  TRANSIT: '대중교통',
  CAR: '자동차',
}

export const TRANSPORTS = Object.keys(TRANSPORT_LABELS) as Transport[]

export const TRANSPORT_OPTIONS = TRANSPORTS.map((value) => ({ value, label: TRANSPORT_LABELS[value] }))

/** 예: "대전 중구, 동구". 시·도는 한 번만 적는다. */
export function describePlaces(stops: Pick<CourseBakery, 'region' | 'district'>[]) {
  const regions = [...new Set(stops.map((stop) => stop.region))]
  return regions.map((region) => {
    const districts = new Set(stops.filter((stop) => stop.region === region).map((stop) => stop.district))
    return formatPlace({ region, district: [...districts].join(', ') })
  }).join(' · ')
}

/** 카드에 적을 짧은 동네. 세 곳부터는 첫 빵집의 동네만 남긴다. 예: "대전 중구 외 3개 지역" */
export function summarizePlaces(stops: Pick<CourseBakery, 'region' | 'district'>[]) {
  const places = [...new Set(stops.map(formatPlace))]
  return places.length > 2 ? `${places[0]} 외 ${places.length - 1}개 지역` : describePlaces(stops)
}

/** 예상 시간이라 5분 단위로 올려서 적는다. 65 → "약 1시간 5분" */
export function describeMinutes(minutes: number) {
  const rounded = Math.ceil(minutes / 5) * 5
  const hours = Math.floor(rounded / 60)
  const rest = rounded % 60
  return ['약', hours > 0 && `${hours}시간`, (rest > 0 || hours === 0) && `${rest}분`].filter(Boolean).join(' ')
}

/** 예상 시간 옆에 함께 적는 안내. 20분은 백엔드 TravelTimeEstimator와 같은 값이다. */
export const ESTIMATE_NOTE = '빵집마다 20분 머무는 것으로 계산한 시간이에요. 출발 시각에 따라 달라질 수 있어요.'

/** 예: "도보 · 2곳 · 약 1시간 5분" */
export function describePlan(
  { stops, transport, estimatedMinutes }: Pick<Course, 'transport' | 'estimatedMinutes'> & { stops: unknown[] },
) {
  return `${TRANSPORT_LABELS[transport]} · ${stops.length}곳 · ${describeMinutes(estimatedMinutes)}`
}

/** 예: "대전 중구, 동구 · 도보 · 2곳 · 약 1시간 5분" */
export function describeCourse(course: Pick<Course, 'stops' | 'transport' | 'estimatedMinutes'>) {
  return `${summarizePlaces(course.stops)} · ${describePlan(course)}`
}

export function describeWait(waitMinutes: number | null) {
  if (waitMinutes === null) return null
  return waitMinutes === 0 ? '바로 입장' : `${waitMinutes}분 기다림`
}

export function toMapPoints(bakeries: CourseBakery[]) {
  return bakeries.map(({ bakeryId, name, latitude, longitude }) => ({ id: bakeryId, name, latitude, longitude }))
}
