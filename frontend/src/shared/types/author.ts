import type { BreadKind } from '../lib/bread'

/** 코스, 댓글, 리뷰를 쓴 사람 */
export interface Author {
  userId: number
  nickname: string
  avatar: BreadKind
  photoUrl: string | null
}
