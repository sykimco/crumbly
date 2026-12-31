import { http } from '../../shared/api/http'
import type {
  BakeryTip, Course, CourseFilter, Estimate, PlanInput, PlanStop, Transport, VisitInput,
} from './types'

/** 공개한 코스를 최근 작성 순서로 준다. 조건을 주면 서버가 맞는 것만 돌려준다. */
export async function getPublicCourses(filter: CourseFilter = {}, signal?: AbortSignal): Promise<Course[]> {
  const { data } = await http.get<Course[]>('/api/courses', { params: filter, signal })
  return data
}

export async function getPublicCoursesOf(userId: number): Promise<Course[]> {
  return (await getPublicCourses()).filter((course) => course.author.userId === userId)
}

export async function getPublicCoursesWith(bakeryId: number): Promise<Course[]> {
  return (await getPublicCourses()).filter((course) => course.stops.some((stop) => stop.bakeryId === bakeryId))
}

export async function getPublicCourse(courseId: number): Promise<Course> {
  const { data } = await http.get<Course>(`/api/courses/${courseId}`)
  if (!data.isPublic) throw new Error('공개된 코스가 아닙니다.')
  return data
}

export async function getMyCourses(): Promise<Course[]> {
  const { data } = await http.get<Course[]>('/api/courses/my')
  return data
}

/** 내가 만든 코스 하나. 남의 코스면 실패한다. */
export async function getMyCourse(courseId: number): Promise<Course> {
  const { data } = await http.get<Course>(`/api/courses/my/${courseId}`)
  return data
}

/** 다녀온 사람들이 공개한 한 줄. bakeryId를 주지 않으면 모든 빵집의 것을 돌려준다. */
export async function getBakeryTips(bakeryId?: number): Promise<BakeryTip[]> {
  const { data } = await http.get<BakeryTip[]>('/api/courses/tips', { params: { bakeryId } })
  return data
}

export async function createPlan(input: PlanInput): Promise<Course> {
  const { data } = await http.post<Course>('/api/courses', input)
  return data
}

export async function updatePlan(courseId: number, input: PlanInput): Promise<Course> {
  const { data } = await http.put<Course>(`/api/courses/${courseId}`, input)
  return data
}

export async function deleteCourse(courseId: number) {
  await http.delete(`/api/courses/${courseId}`)
}

/** 저장하기 전에 예상 시간을 미리 구한다. */
export async function estimateCourse(transport: Transport, stops: PlanStop[], signal?: AbortSignal): Promise<Estimate> {
  const { data } = await http.post<Estimate>('/api/courses/estimate', { transport, stops }, { signal })
  return data
}

/** 갈 코스에 다녀온 날과 기록을 남기거나, 이미 남긴 기록을 고친다. */
export async function saveVisit(courseId: number, { stops, ...visit }: VisitInput) {
  await http.put(`/api/courses/${courseId}/visit`, {
    ...visit,
    stops: stops.map(({ bakeryId, arrivedAt, waitMinutes, tip }) => ({ bakeryId, arrivedAt, waitMinutes, tip })),
  })
}

export async function setLiked(courseId: number, liked: boolean): Promise<Course> {
  const path = `/api/courses/${courseId}/like`
  const { data } = await (liked ? http.put<Course>(path) : http.delete<Course>(path))
  return data
}

/** 두 빵집 사이의 실제 길. 길을 찾지 못했거나 대중교통이면 비어 있다. */
export async function getPath(fromId: number, toId: number, transport: Transport, signal?: AbortSignal) {
  const { data } = await http.get<{ latitude: number; longitude: number }[]>('/api/routes', {
    params: { from: fromId, to: toId, transport }, signal,
  })
  return data
}
