import type { CourseStop } from './types'

const MIN_PUBLIC_STOPS = 2

/** 공개하려면 더 필요한 것. 다 갖췄으면 null */
export function findPublicBlocker(visitedOn: string | null, stops: CourseStop[]) {
  if (!visitedOn) return '다녀온 날을 적으면 공개할 수 있어요.'
  if (stops.length < MIN_PUBLIC_STOPS) return '두 곳 이상 다녀와야 공개할 수 있어요.'
  return null
}
