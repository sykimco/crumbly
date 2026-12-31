import type { BreadKind } from '../../shared/lib/bread'
import type { Author } from '../../shared/types/author'

/** 담은 빵집과 코스에 필요한 만큼의 빵집 정보 */
export interface BakeryPlace {
  bakeryId: number
  name: string
  region: string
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
  /** 리뷰에서 가장 많이 먹었다고 고른 빵 종류 */
  topKind: BreadKind | null
  waiting: WaitSummary | null
}

/** 리뷰에 적힌 대기시간의 평균. 적은 사람이 없으면 null을 쓴다. */
export interface WaitSummary {
  averageMinutes: number
  recordCount: number
}

/** 빵집을 찾는 조건. 빈 값은 보지 않는다. */
export interface BakerySearch {
  region?: string
  /** 빵집 이름이나 지역. 예: '대전 중구' */
  keyword?: string
  /** 사람들이 가장 많이 먹은 빵 종류 */
  kind?: BreadKind | ''
}

export interface BakeryDetail extends BakeryPlace {
  imageUrl: string | null
  phoneNumber: string | null
  address: string
  waiting: WaitSummary | null
  /** 폐업한 빵집. 목록에는 나오지 않지만 이미 만든 코스에서 열 수 있다. */
  closed: boolean
}

/** 리뷰에서 고르는 가게의 좋은 점 */
export type ShopPoint = 'VARIETY' | 'KIND' | 'CLEAN' | 'PARKING' | 'PRICE' | 'SEATING'

export interface BakeryReview {
  reviewId: number
  author: Author
  rating: number
  /** 먹은 빵 종류. 고르지 않았으면 비어 있다. */
  kinds: BreadKind[]
  /** 빵의 특징 */
  traits: string[]
  shopPoints: ShopPoint[]
  text: string
  /** 기다린 시간. 적지 않았으면 null */
  waitMinutes: number | null
  writtenOn: string
  /** 쓴 뒤에 고쳤는지 */
  edited: boolean
  /** 관리자가 숨긴 리뷰. 쓴 사람에게만 오고, 별점과 통계에서는 뺀다. */
  hidden: boolean
}

export type ReviewInput = Pick<BakeryReview, 'rating' | 'kinds' | 'traits' | 'shopPoints' | 'text' | 'waitMinutes'>
