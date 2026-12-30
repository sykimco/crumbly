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

/** 아직 API에 없는 빵집 정보 */
export interface BakeryExtra {
  openingHours: string
  closedOn: string
  breads: string[]
}

export interface BakeryReview {
  reviewId: number
  author: Author
  rating: number
  kind: BreadKind | null
  traits: string[]
  text: string
  writtenOn: string
}

export type ReviewInput = Pick<BakeryReview, 'rating' | 'kind' | 'traits' | 'text'>
