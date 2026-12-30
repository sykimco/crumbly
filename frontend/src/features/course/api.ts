import { http } from '../../shared/api/http'
import { today } from '../../shared/lib/date'
import { findSampleAuthor, toAuthor } from '../../shared/samples/people'
import type { Author } from '../../shared/types/author'
import type {
  BakeryTip, Course, CourseComment, Estimate, PlanInput, PlanStop, Transport, VisitInput,
} from './types'

/** 서버는 글쓴이의 번호와 닉네임만 준다. */
type FromServer<T> = Omit<T, 'author'> & { author: Pick<Author, 'userId' | 'nickname'> }

export async function getPublicCourses(): Promise<Course[]> {
  const { data } = await http.get<FromServer<Course>[]>('/api/courses')
  return data.map(toCourse)
}

export async function getPublicCoursesOf(userId: number): Promise<Course[]> {
  return (await getPublicCourses()).filter((course) => course.author.userId === userId)
}

export async function getPublicCoursesWith(bakeryId: number): Promise<Course[]> {
  return (await getPublicCourses()).filter((course) => course.stops.some((stop) => stop.bakeryId === bakeryId))
}

export async function getPublicCourse(courseId: number): Promise<Course> {
  const { data } = await http.get<FromServer<Course>>(`/api/courses/${courseId}`)
  if (!data.isPublic) throw new Error('공개된 코스가 아닙니다.')
  return toCourse(data)
}

export async function getMyCourses(): Promise<Course[]> {
  const { data } = await http.get<FromServer<Course>[]>('/api/courses/my')
  return data.map(toCourse)
}

export async function getMyCourse(courseId: number): Promise<Course> {
  const course = (await getMyCourses()).find((item) => item.courseId === courseId)
  if (!course) throw new Error('내 코스가 아닙니다.')
  return course
}

/** 다녀온 사람들이 공개한 한 줄. bakeryId를 주지 않으면 모든 빵집의 것을 돌려준다. */
export async function getBakeryTips(bakeryId?: number): Promise<BakeryTip[]> {
  const { data } = await http.get<FromServer<BakeryTip>[]>('/api/courses/tips', { params: { bakeryId } })
  return data.map((tip) => ({ ...tip, author: toAuthor(tip.author) }))
}

export async function createPlan(input: PlanInput): Promise<Course> {
  const { data } = await http.post<FromServer<Course>>('/api/courses', input)
  return toCourse(data)
}

export async function updatePlan(courseId: number, input: PlanInput): Promise<Course> {
  const { data } = await http.put<FromServer<Course>>(`/api/courses/${courseId}`, input)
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
  const { data } = await http.put<FromServer<Course>>(`/api/courses/${courseId}/visit`, {
    ...visit,
    stops: stops.map(({ bakeryId, arrivedAt, waitMinutes, tip }) => ({ bakeryId, arrivedAt, waitMinutes, tip })),
  })
  localCovers.set(courseId, coverImageUrl)
  return toCourse(data)
}

export async function setPublic(courseId: number, isPublic: boolean): Promise<Course> {
  const { data } = await http.put<FromServer<Course>>(`/api/courses/${courseId}/public`, { isPublic })
  return toCourse(data)
}

export async function setLiked(courseId: number, liked: boolean): Promise<Course> {
  const path = `/api/courses/${courseId}/like`
  const { data } = await (liked ? http.put<FromServer<Course>>(path) : http.delete<FromServer<Course>>(path))
  return toCourse(data)
}

/** 두 빵집 사이의 실제 길. 길을 찾지 못했거나 대중교통이면 비어 있다. */
export async function getPath(fromId: number, toId: number, transport: Transport, signal?: AbortSignal) {
  const { data } = await http.get<{ latitude: number; longitude: number }[]>('/api/routes', {
    params: { from: fromId, to: toId, transport }, signal,
  })
  return data
}

/* 댓글 API가 생기면 아래 두 함수의 안쪽만 http 요청으로 바꾼다. 지금은 새로고침하면 사라진다. */

const localComments: (CourseComment & { courseId: number })[] = []

export async function getComments(courseId: number): Promise<CourseComment[]> {
  return localComments.filter((comment) => comment.courseId === courseId)
}

export async function addComment(courseId: number, text: string): Promise<CourseComment> {
  const comment = { commentId: localComments.length + 1, courseId, author: findSampleAuthor('me'), writtenOn: today(), text }
  localComments.push(comment)
  return comment
}

/** 사진 업로드 API가 생기기 전까지, 고른 대표 사진을 이 탭에서만 보여준다. */
const localCovers = new Map<number, string | null>()

function toCourse(course: FromServer<Course>): Course {
  const { courseId, coverImageUrl, author } = course
  return {
    ...course,
    author: toAuthor(author),
    coverImageUrl: localCovers.has(courseId) ? localCovers.get(courseId)! : coverImageUrl,
  }
}
