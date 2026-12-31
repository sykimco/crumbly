import type { Content, ContentRef, ContentType, Reason } from './types'

/** 신고하거나 숨기는 이유. 백엔드의 Reason과 함께 맞춘다. */
export const REASONS: { value: Reason; label: string }[] = [
  { value: 'ABUSE', label: '욕설·비방' },
  { value: 'SPAM', label: '광고·도배' },
  { value: 'PRIVACY', label: '개인정보 노출' },
  { value: 'OFF_TOPIC', label: '빵과 관련 없는 내용' },
  { value: 'OTHER', label: '그 밖의 이유' },
]

export function describeReason(reason: Reason) {
  return REASONS.find(({ value }) => value === reason)?.label ?? ''
}

/** object는 "이 글을 숨길까요?"처럼 문장에 넣을 때 쓴다. */
export const CONTENT_NAMES: Record<ContentType, { label: string; object: string }> = {
  POST: { label: '커뮤니티 글', object: '글을' },
  COURSE: { label: '코스', object: '코스를' },
  POST_COMMENT: { label: '댓글', object: '댓글을' },
  COURSE_COMMENT: { label: '댓글', object: '댓글을' },
  REVIEW: { label: '리뷰', object: '리뷰를' },
}

export function contentKey({ type, id }: ContentRef) {
  return `${type}:${id}`
}

/** 서비스에서 이 글이 보이는 주소 */
export function contentPath({ type, id, parent }: Content) {
  switch (type) {
    case 'POST': return `/posts/${id}`
    case 'COURSE': return `/course/${id}`
    case 'POST_COMMENT': return `/posts/${parent?.id}#comment-${id}`
    case 'COURSE_COMMENT': return `/course/${parent?.id}#comment-${id}`
    case 'REVIEW': return `/bakery-detail/${parent?.id}#reviews`
  }
}
