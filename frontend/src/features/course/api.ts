import { http } from '../../shared/api/http'
import type {
  BakeryTip, Course, CourseCounts, CourseFilter, Estimate, PlanInput, PlanStop, Transport, VisitInput,
} from './types'

/** 공개한 코스를 최근에 다녀온 순서로 준다. 조건을 주면 서버가 맞는 것만 돌려준다. */
export async function getPublicCourses(filter: CourseFilter = {}, signal?: AbortSignal): Promise<Course[]> {
  const { data } = await http.get<Course[]>('/api/courses', { params: filter, signal })
  return data.map(toCourse)
}

/** 좋아요를 많이 받은 순서로 열 개까지 준다. */
export async function getPopularCourses(signal?: AbortSignal): Promise<Course[]> {
  const { data } = await http.get<Course[]>('/api/courses/popular', { signal })
  return data.map(toCourse)
}

export async function getCourseCounts(signal?: AbortSignal): Promise<CourseCounts> {
  const { data } = await http.get<CourseCounts>('/api/courses/counts', { signal })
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
  return toCourse(data)
}

export async function getMyCourses(): Promise<Course[]> {
  const { data } = await http.get<Course[]>('/api/courses/my')
  return data.map(toCourse)
}

export async function getMyCourse(courseId: number): Promise<Course> {
  const course = (await getMyCourses()).find((item) => item.courseId === courseId)
  if (!course) throw new Error('내 코스가 아닙니다.')
  return course
}

/** 다녀온 사람들이 공개한 한 줄. bakeryId를 주지 않으면 모든 빵집의 것을 돌려준다. */
export async function getBakeryTips(bakeryId?: number): Promise<BakeryTip[]> {
  const { data } = await http.get<BakeryTip[]>('/api/courses/tips', { params: { bakeryId } })
  return data
}

export async function createPlan(input: PlanInput): Promise<Course> {
  const { data } = await http.post<Course>('/api/courses', input)
  return toCourse(data)
}

export async function updatePlan(courseId: number, input: PlanInput): Promise<Course> {
  const { data } = await http.put<Course>(`/api/courses/${courseId}`, input)
  return toCourse(data)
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
export async function saveVisit(courseId: number, { coverImageUrl, stops, ...visit }: VisitInput): Promise<Course> {
  const { data } = await http.put<Course>(`/api/courses/${courseId}/visit`, {
    ...visit,
    stops: stops.map(({ bakeryId, arrivedAt, waitMinutes, tip }) => ({ bakeryId, arrivedAt, waitMinutes, tip })),
  })
  localCovers.set(courseId, coverImageUrl)
  return toCourse(data)
}

export async function setPublic(courseId: number, isPublic: boolean): Promise<Course> {
  const { data } = await http.put<Course>(`/api/courses/${courseId}/public`, { isPublic })
  return toCourse(data)
}

export async function setLiked(courseId: number, liked: boolean): Promise<Course> {
  const path = `/api/courses/${courseId}/like`
  const { data } = await (liked ? http.put<Course>(path) : http.delete<Course>(path))
  return toCourse(data)
}

/** 두 빵집 사이의 실제 길. 길을 찾지 못했거나 대중교통이면 비어 있다. */
export async function getPath(fromId: number, toId: number, transport: Transport, signal?: AbortSignal) {
  const { data } = await http.get<{ latitude: number; longitude: number }[]>('/api/routes', {
    params: { from: fromId, to: toId, transport }, signal,
  })
  return data
}

/** 사진 업로드 API가 생기기 전까지, 고른 대표 사진을 이 탭에서만 보여준다. */
const localCovers = new Map<number, string | null>()

function toCourse(course: Course): Course {
  const { courseId, coverImageUrl } = course
  return { ...course, coverImageUrl: localCovers.has(courseId) ? localCovers.get(courseId)! : coverImageUrl }
}
