import type { BreadKind } from '../../shared/lib/bread'
import type { Author } from '../../shared/types/author'

/** 담은 빵집과 코스에 필요한 만큼의 빵집 정보 */
export interface BakeryPlace {
  bakeryId: number
  name: string
  district: string
  /** 위도: 남북 위치 */
  latitude: number
  /** 경도: 동서 위치 */
  longitude: number
}

export interface BakerySummary extends BakeryPlace {
  address: string
  imageUrl: string | null
  /** 폐업한 빵집. 찜한 가게 목록에만 들어 있다. */
  closed: boolean
  /** 별점 평균. 리뷰가 없으면 null */
  rating: number | null
  reviewCount: number
}

export interface BakeryDetail extends BakeryPlace {
  imageUrl: string | null
  phoneNumber: string | null
  address: string
  /** 폐업한 빵집. 목록에는 나오지 않지만 이미 만든 코스에서 열 수 있다. */
  closed: boolean
}

export interface BakeryReview {
  reviewId: number
  author: Author
  rating: number
  /** 먹은 빵 종류. 고르지 않았으면 비어 있다. */
  kinds: BreadKind[]
  traits: string[]
  text: string
  writtenOn: string
  /** 쓴 뒤에 고쳤는지 */
  edited: boolean
}

export type ReviewInput = Pick<BakeryReview, 'rating' | 'kinds' | 'traits' | 'text'>
