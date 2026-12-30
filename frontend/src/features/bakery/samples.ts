/*
 * 빵집 API에 아직 없는 빵 메뉴, 영업시간, 리뷰.
 * V7 마이그레이션의 예시 빵집 네 곳에만 값이 있다. 실제 빵집에 잘못 붙지 않도록 이름으로 찾는다.
 */
import type { Author } from '../../shared/types/author'
import type { BakeryExtra, BakeryReview } from './types'

export const bakeryExtras: Record<string, BakeryExtra> = {
  '크럼블 베이커리': { openingHours: '09:00-21:00', closedOn: '월요일', breads: ['소금빵', '소보로', '식빵'] },
  '소소한 빵집': { openingHours: '11:00-20:00', closedOn: '화요일', breads: ['소금빵', '마들렌'] },
  '빵긋 베이커리': { openingHours: '10:00-21:00', closedOn: '없음', breads: ['과일 크림빵', '베이글'] },
  '오늘의 빵': { openingHours: '08:00-20:00', closedOn: '일요일', breads: ['크루아상', '바게트'] },
}

const HARIN: Author = { userId: 9003, nickname: '하린', avatar: 'cake', photoUrl: null }
const SEOJUN: Author = { userId: 9004, nickname: '서준', avatar: 'snack', photoUrl: null }

export type StoredReview = BakeryReview & { bakeryName: string }

export const sampleReviews: StoredReview[] = [
  {
    reviewId: 1, bakeryName: '크럼블 베이커리', author: HARIN, rating: 5, kind: 'morning', traits: ['짭짤고소', '겉바속촉'],
    text: '소금빵 바닥이 바삭하고 짭짤해요. 갓 나온 시간에 맞추면 줄 선 보람이 있어요.', writtenOn: '2026-12-27',
  },
  {
    reviewId: 2, bakeryName: '크럼블 베이커리', author: SEOJUN, rating: 4, kind: 'morning', traits: ['담백한', '짭짤고소', '샌드위치용'],
    text: '식빵도 맛있어요. 앉을 자리는 없어서 포장만 가능했어요.', writtenOn: '2026-11-30',
  },
]
