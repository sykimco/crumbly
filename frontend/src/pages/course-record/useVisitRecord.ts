import { useState } from 'react'
import { findPublicBlocker } from '../../features/course/publish'
import type { Course, CourseStop, VisitInput } from '../../features/course/types'

/** 다녀온 기록의 상태와 공개 조건. 화면 모양은 모른다. */
export function useVisitRecord(course: Course) {
  const [visitedOn, setVisitedOn] = useState(course.visitedOn ?? '')
  const [stops, setStops] = useState(course.stops)
  const [coverImageUrl, setCoverImageUrl] = useState(course.coverImageUrl)
  const [wantsPublic, setWantsPublic] = useState(course.isPublic)
  const [wantsTipPublic, setWantsTipPublic] = useState(course.isTipPublic)

  const publicBlocker = findPublicBlocker(visitedOn, stops)
  const record: VisitInput = {
    visitedOn,
    stops,
    coverImageUrl,
    isPublic: wantsPublic && publicBlocker === null,
    isTipPublic: wantsTipPublic && publicBlocker === null,
  }

  return {
    record,
    publicBlocker,
    canSave: visitedOn !== '' && stops.length > 0,
    setVisitedOn,
    setCoverImageUrl,
    setPublic: setWantsPublic,
    setTipPublic: setWantsTipPublic,
    updateStop: (bakeryId: number, change: Partial<CourseStop>) =>
      setStops((current) => current.map((stop) => stop.bakeryId === bakeryId ? { ...stop, ...change } : stop)),
    skipStop: (bakeryId: number) =>
      setStops((current) => current.filter((stop) => stop.bakeryId !== bakeryId)),
  }
}
