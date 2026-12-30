import type { BreadName } from '../../shared/lib/bread'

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

export interface CourseAuthor {
  userId: number
  nickname: string
  avatar: BreadName
}

export interface Course {
  courseId: number
  title: string
  transport: Transport
  author: CourseAuthor
  stops: CourseStop[]
  coverImageUrl: string | null
  /** 값이 있으면 다녀온 코스, 없으면 갈 코스 */
  visitedOn: string | null
  isPublic: boolean
  viewCount: number
  likeCount: number
  liked: boolean
  /** 다른 사람의 코스를 가져왔을 때의 원본 */
  source: { courseId: number; title: string; authorNickname: string } | null
}

export interface CourseComment {
  commentId: number
  author: CourseAuthor
  writtenOn: string
  text: string
}

/** 다녀온 사람이 빵집에 남긴 한 줄 */
export interface BakeryTip {
  courseId: number
  bakeryId: number
  author: CourseAuthor
  visitedOn: string
  arrivedAt: string | null
  waitMinutes: number | null
  text: string
}

export interface PlanInput {
  title: string
  transport: Transport
  bakeries: CourseBakery[]
  sourceCourseId: number | null
}

export interface VisitInput {
  visitedOn: string
  stops: CourseStop[]
  coverImageUrl: string | null
  isPublic: boolean
}
