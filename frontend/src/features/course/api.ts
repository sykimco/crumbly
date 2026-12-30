/*
 * 코스 API가 생기면 함수 이름과 돌려주는 타입은 두고 안쪽만 http 요청으로 바꾼다.
 * 소유권과 공개 범위는 그때 서버가 다시 확인해야 한다.
 */
import { today } from '../../shared/lib/date'
import { findSampleAuthor, isSignedIn } from '../../shared/samples/people'
import { sampleComments, sampleCourses, type StoredComment, type StoredCourse } from './samples'
import type { BakeryTip, Course, CourseComment, CourseContent, PlanInput, VisitInput } from './types'

let nextId = 1000

export async function getPublicCourses(): Promise<Course[]> {
  return listPublic().map(toCourse)
}

export async function getPublicCoursesOf(userId: number): Promise<Course[]> {
  return listPublic().map(toCourse).filter((course) => course.author.userId === userId)
}

export async function getPublicCoursesWith(bakeryId: number): Promise<Course[]> {
  return listPublic().filter((course) => hasBakery(course, bakeryId)).map(toCourse)
}

export async function getPublicCourse(courseId: number): Promise<Course> {
  const course = find(courseId)
  if (!course.isPublic) throw new Error('공개된 코스가 아닙니다.')
  return toCourse(course)
}

export async function getMyCourses(): Promise<Course[]> {
  return sampleCourses.filter((course) => course.authorId === 'me').map(toCourse)
}

export async function getMyCourse(courseId: number): Promise<Course> {
  return toCourse(findMine(courseId))
}

/** 다녀온 사람들이 남긴 한 줄. bakeryId를 주지 않으면 모든 빵집의 것을 돌려준다. */
export async function getBakeryTips(bakeryId?: number): Promise<BakeryTip[]> {
  return listPublic().flatMap((course) => course.stops
    .filter((stop) => stop.tip && (bakeryId === undefined || stop.bakeryId === bakeryId))
    .map((stop) => ({
      courseId: course.courseId,
      courseTitle: course.title,
      bakeryId: stop.bakeryId,
      bakeryName: stop.name,
      district: stop.district,
      author: findSampleAuthor(course.authorId),
      visitedOn: course.visitedOn ?? '',
      arrivedAt: stop.arrivedAt,
      waitMinutes: stop.waitMinutes,
      text: stop.tip,
    })))
}

export async function createPlan(input: PlanInput): Promise<Course> {
  const course: StoredCourse = {
    courseId: nextId++, authorId: 'me', visitedOn: null, isPublic: false, coverImageUrl: null,
    viewCount: 0, likeCount: 0, liked: false, sourceCourseId: input.sourceCourseId,
    ...toContent(input), stops: toStops(input),
  }
  sampleCourses.unshift(course)
  return toCourse(course)
}

export async function updatePlan(courseId: number, input: PlanInput): Promise<Course> {
  return toCourse(Object.assign(findMine(courseId), { ...toContent(input), stops: toStops(input) }))
}

/** 갈 코스에 다녀온 날과 기록을 남기거나, 이미 남긴 기록을 고친다. */
export async function saveVisit(courseId: number, input: VisitInput): Promise<Course> {
  return toCourse(Object.assign(findMine(courseId), input))
}

export async function setPublic(courseId: number, isPublic: boolean): Promise<Course> {
  return toCourse(Object.assign(findMine(courseId), { isPublic }))
}

export async function setLiked(courseId: number, liked: boolean): Promise<Course> {
  const course = find(courseId)
  if (course.liked !== liked) {
    course.liked = liked
    course.likeCount += liked ? 1 : -1
  }
  return toCourse(course)
}

export async function getComments(courseId: number): Promise<CourseComment[]> {
  return sampleComments.filter((comment) => comment.courseId === courseId).map(toComment)
}

export async function addComment(courseId: number, text: string): Promise<CourseComment> {
  const comment: StoredComment = { commentId: nextId++, courseId, authorId: 'me', writtenOn: today(), text }
  sampleComments.push(comment)
  return toComment(comment)
}

function listPublic() {
  return sampleCourses
    .filter((course) => course.isPublic && (course.authorId !== 'me' || isSignedIn()))
    .sort((a, b) => (b.visitedOn ?? '').localeCompare(a.visitedOn ?? ''))
}

function find(courseId: number) {
  const course = sampleCourses.find((item) => item.courseId === courseId)
  if (!course) throw new Error('코스를 찾을 수 없습니다.')
  return course
}

function findMine(courseId: number) {
  const course = find(courseId)
  if (course.authorId !== 'me') throw new Error('내 코스가 아닙니다.')
  return course
}

function hasBakery(course: StoredCourse, bakeryId: number) {
  return course.stops.some((stop) => stop.bakeryId === bakeryId)
}

function toContent({ title, transport, introduction, kinds, tags }: PlanInput): CourseContent {
  return { title, transport, introduction, kinds, tags }
}

function toStops(input: PlanInput) {
  return input.bakeries.map(({ bakeryId, name, district, latitude, longitude }) => ({
    bakeryId, name, district, latitude, longitude, arrivedAt: null, waitMinutes: null, tip: '',
  }))
}

function toComment({ commentId, authorId, writtenOn, text }: StoredComment): CourseComment {
  return { commentId, author: findSampleAuthor(authorId), writtenOn, text }
}

function toCourse({ authorId, sourceCourseId, ...course }: StoredCourse): Course {
  const source = sampleCourses.find((item) => item.courseId === sourceCourseId)
  return {
    ...course,
    author: findSampleAuthor(authorId),
    source: source
      ? { courseId: source.courseId, title: source.title, authorNickname: findSampleAuthor(source.authorId).nickname }
      : null,
  }
}
