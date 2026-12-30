import type { BreadName } from '../../shared/lib/bread'

export interface BakerySummary {
  bakeryId: number
  name: string
  address: string
  district: string
  imageUrl: string | null
  /** 위도: 남북 위치 */
  latitude: number
  /** 경도: 동서 위치 */
  longitude: number
  /** 폐업한 빵집. 찜한 가게 목록에만 들어 있다. */
  closed: boolean
  /** 별점 평균. 리뷰가 없으면 null */
  rating: number | null
  reviewCount: number
}

export interface BakeryDetail {
  bakeryId: number
  name: string
  imageUrl: string | null
  phoneNumber: string | null
  address: string
  district: string
  latitude: number
  longitude: number
  /** 폐업한 빵집. 목록에는 나오지 않지만 이미 만든 코스에서 열 수 있다. */
  closed: boolean
}

export interface BreadMenuItem {
  name: string
  kind: BreadName
}

/** 아직 API에 없는 빵집 정보 */
export interface BakeryExtra {
  introduction: string
  openingHours: string
  closedOn: string
  breads: BreadMenuItem[]
}
