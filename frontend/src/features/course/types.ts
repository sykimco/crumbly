import type { Author } from '../../shared/types/author'

export type Transport = 'WALK' | 'TRANSIT' | 'CAR'

export interface CourseBakery {
  bakeryId: number
  name: string
  region: string
  district: string
  latitude: number
  longitude: number
}

/** 방문 순서대로 놓인 빵집 하나. 시각, 대기, 팁은 적은 사람만 값이 있다. */
export interface CourseStop extends CourseBakery {
  /** 다음 빵집까지의 이동수단과 예상 이동시간. 마지막 빵집은 null */
  transportToNext: Transport | null
  travelMinutesToNext: number | null
  arrivedAt: string | null
  waitMinutes: number | null
  tip: string
}

/** 코스를 만들 때 적는 내용 */
export interface CourseContent {
  title: string
  /** 대표 이동수단. 구간마다 따로 고르지 않으면 이 값을 쓴다. */
  transport: Transport
  /** 서식을 뺀 글. 목록에는 앞부분만 온다. */
  introduction: string
  /** 편집기가 만든 서식 있는 글(JSON). 목록이거나, 서식 없이 쓴 옛 코스면 null */
  content: string | null
  /** 대표 사진. coverUrl로 주소를 만든다. */
  coverImageId: number | null
  tags: string[]
}

export interface Course extends CourseContent {
  courseId: number
  author: Author
  stops: CourseStop[]
  /** 이동시간과 머무는 시간을 더한 예상 총 소요시간(분). 서버가 계산한다. */
  estimatedMinutes: number
  createdAt: string
  /** 예전에 저장한 방문 기록의 날짜 */
  visitedOn: string | null
  isPublic: boolean
  isTipPublic: boolean
  viewCount: number
  likeCount: number
  liked: boolean
  /** 이 코스를 가져간 사람 수 */
  takenCount: number
  /** 다른 사람의 코스를 가져왔을 때의 원본 */
  source: { courseId: number; title: string; authorNickname: string } | null
}

/** 공개 코스를 거르는 조건. 넣지 않은 것은 거르지 않는다. */
export interface CourseFilter {
  /** 코스가 지나는 시·도. 예: '대전' */
  region?: string
  /** 대표 이동수단 */
  transport?: Transport
}

export interface CourseComment {
  commentId: number
  author: Author
  writtenOn: string
  /** 쓴 뒤에 고쳤는지 */
  edited: boolean
  text: string
  likeCount: number
  liked: boolean
}

/** 다녀온 사람이 빵집에 남긴 한 줄 */
export interface BakeryTip {
  /** 한 줄만 공개하고 코스는 공개하지 않았으면 null */
  courseId: number | null
  courseTitle: string | null
  bakeryId: number
  bakeryName: string
  region: string
  district: string
  author: Author
  visitedOn: string
  arrivedAt: string | null
  waitMinutes: number | null
  text: string
}

/** transportToNext가 null이면 대표 이동수단을 쓴다. */
export interface PlanStop {
  bakeryId: number
  transportToNext: Transport | null
}

export interface PlanInput extends CourseContent {
  stops: PlanStop[]
  sourceCourseId: number | null
  isPublic: boolean
}

export interface Estimate {
  totalMinutes: number
  /** 빵집 사이의 구간 순서 */
  travelMinutes: number[]
}

export interface VisitInput {
  visitedOn: string
  stops: CourseStop[]
  isPublic: boolean
  isTipPublic: boolean
}
