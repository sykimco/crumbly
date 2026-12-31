import type { AdminLogEntry } from '../../shared/lib/adminLog'
import type { Author } from '../../shared/types/author'

export type ContentType = 'POST' | 'COURSE' | 'POST_COMMENT' | 'COURSE_COMMENT' | 'REVIEW'

/** 글 하나를 가리킨다. 번호는 종류마다 따로 매기므로 늘 함께 쓴다. */
export interface ContentRef {
  type: ContentType
  id: number
}

export type Reason = 'ABUSE' | 'SPAM' | 'PRIVACY' | 'OFF_TOPIC' | 'OTHER'

/** 관리자가 보는 글 하나 */
export interface Content extends ContentRef {
  author: Author
  /** 글과 코스의 제목. 댓글과 리뷰는 null */
  title: string | null
  text: string
  /** 리뷰의 별점. 나머지는 null */
  rating: number | null
  /** 댓글이 달린 글이나 리뷰를 쓴 빵집 */
  parent: { type: 'POST' | 'COURSE' | 'BAKERY'; id: number; title: string } | null
  createdAt: string
  hidden: boolean
  reportCount: number
}

export interface ContentDetail {
  content: Content
  commentCount: number
  imageIds: number[]
  /** 신고 이유마다 몇 건인지 */
  reasons: Partial<Record<Reason, number>>
  logs: AdminLogEntry[]
}

export type ContentState = 'VISIBLE' | 'HIDDEN' | 'REPORTED'

export type ReportStatus = 'RECEIVED' | 'CHECKING' | 'DISMISSED' | 'HIDDEN'

/** 글 하나에 온 신고를 묶은 것 */
export interface ReportGroup extends ContentRef {
  /** 글을 지웠거나 비공개로 바꿨으면 null */
  content: Content | null
  status: ReportStatus
  topReason: Reason
  authorReportCount: number
  reports: { reason: Reason; detail: string | null; createdAt: string }[]
}
