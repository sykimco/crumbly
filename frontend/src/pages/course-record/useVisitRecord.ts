import { useState } from 'react'
import type { Course, CourseStop, VisitInput } from '../../features/course/types'

const MIN_PUBLIC_STOPS = 2

/** 다녀온 기록의 상태와 공개 조건. 화면 모양은 모른다. */
export function useVisitRecord(course: Course) {
  const [visitedOn, setVisitedOn] = useState(course.visitedOn ?? '')
  const [stops, setStops] = useState(course.stops)
  const [coverImageUrl, setCoverImageUrl] = useState(course.coverImageUrl)
  const [wantsPublic, setWantsPublic] = useState(course.isPublic)

  const publicBlocker = findPublicBlocker(visitedOn, stops)
  const record: VisitInput = { visitedOn, stops, coverImageUrl, isPublic: wantsPublic && publicBlocker === null }

  return {
    record,
    publicBlocker,
    canSave: visitedOn !== '' && stops.length > 0,
    setVisitedOn,
    setCoverImageUrl,
    setPublic: setWantsPublic,
    updateStop: (bakeryId: number, change: Partial<CourseStop>) =>
      setStops((current) => current.map((stop) => stop.bakeryId === bakeryId ? { ...stop, ...change } : stop)),
    skipStop: (bakeryId: number) =>
      setStops((current) => current.filter((stop) => stop.bakeryId !== bakeryId)),
  }
}

/** 공개하려면 더 필요한 것. 다 갖췄으면 null */
function findPublicBlocker(visitedOn: string, stops: CourseStop[]) {
  if (!visitedOn) return '다녀온 날을 적으면 켤 수 있어요.'
  if (stops.length < MIN_PUBLIC_STOPS) return '두 곳 이상 다녀와야 켤 수 있어요.'
  return null
}
