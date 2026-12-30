import type { Course, Transport } from '../../features/course/types'

/** 빈 글자는 고르지 않았다는 뜻이다. */
export interface CourseFilterValue {
  district: string
  transport: Transport | ''
}

export const NO_FILTER: CourseFilterValue = { district: '', transport: '' }

export function filterCourses(courses: Course[], { district, transport }: CourseFilterValue) {
  return courses.filter((course) =>
    (!district || course.stops.some((stop) => stop.district === district))
    && (!transport || course.transport === transport))
}
