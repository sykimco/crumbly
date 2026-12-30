import type { Course, Transport } from '../../features/course/types'
import type { BreadKind } from '../../shared/lib/bread'

/** 빈 글자는 고르지 않았다는 뜻이다. */
export interface CourseFilterValue {
  district: string
  kind: BreadKind | ''
  transport: Transport | ''
}

export const NO_FILTER: CourseFilterValue = { district: '', kind: '', transport: '' }

export function filterCourses(courses: Course[], { district, kind, transport }: CourseFilterValue) {
  return courses.filter((course) =>
    (!district || course.stops.some((stop) => stop.district === district))
    && (!kind || course.kinds.includes(kind))
    && (!transport || course.transport === transport))
}
