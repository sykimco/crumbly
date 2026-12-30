import type { BreadKind } from '../../shared/lib/bread'
import type { Author } from '../../shared/types/author'

export type Transport = 'WALK' | 'TRANSIT' | 'CAR'

export interface CourseBakery {
  bakeryId: number
  name: string
  district: string
  latitude: number
  longitude: number
}

/** 방문 순서대로 놓인 빵집 하나. 시각, 대기, 팁은 적은 사람만 값이 있다. */
export interface CourseStop extends CourseBakery {
  arrivedAt: string | null
  waitMinutes: number | null
  tip: string
}

/** 코스를 만들 때 적는 내용 */
export interface CourseContent {
  title: string
  transport: Transport
  introduction: string
  /** 이 코스에서 먹는 빵 종류 */
  kinds: BreadKind[]
  /** 직접 적은 태그 */
  tags: string[]
}

export interface VisitInput {
  visitedOn: string
  stops: CourseStop[]
  coverImageUrl: string | null
  isPublic: boolean
  isTipPublic: boolean
}

export interface Course extends CourseContent {
  courseId: number
  author: Author
  stops: CourseStop[]
  coverImageUrl: string | null
  /** 값이 있으면 다녀온 코스, 없으면 갈 코스 */
  visitedOn: string | null
  isPublic: boolean
  isTipPublic: boolean
  viewCount: number
  likeCount: number
  liked: boolean
  /** 다른 사람의 코스를 가져왔을 때의 원본 */
  source: { courseId: number; title: string; authorNickname: string } | null
}

export interface CourseComment {
  commentId: number
  author: Author
  writtenOn: string
  text: string
}

/** 다녀온 사람이 빵집에 남긴 한 줄 */
export interface BakeryTip {
  courseId: number
  courseTitle: string
  bakeryId: number
  bakeryName: string
  district: string
  author: Author
  visitedOn: string
  arrivedAt: string | null
  waitMinutes: number | null
  text: string
}

export interface PlanInput extends CourseContent {
  bakeries: CourseBakery[]
  sourceCourseId: number | null
}

export interface VisitInput {
  visitedOn: string
  stops: CourseStop[]
  coverImageUrl: string | null
  isPublic: boolean
}
