/*
 * 빵집 API에 아직 없는 빵 메뉴, 영업시간, 소개.
 * V7 마이그레이션의 예시 빵집 네 곳에만 값이 있다. 실제 빵집에 잘못 붙지 않도록 이름으로 찾는다.
 */
import type { BakeryExtra } from './types'

export const bakeryExtras: Record<string, BakeryExtra> = {
  '크럼블 베이커리': {
    introduction: '매일 다양한 종류의 빵을 선보이는 베이커리입니다.',
    openingHours: '09:00-21:00',
    closedOn: '월요일',
    breads: [{ name: '소금빵', kind: 'saltBread' }, { name: '소보로', kind: 'soboro' }, { name: '식빵', kind: 'loaf' }],
  },
  '소소한 빵집': {
    introduction: '소금빵과 다양한 디저트를 만나볼 수 있는 베이커리입니다.',
    openingHours: '11:00-20:00',
    closedOn: '화요일',
    breads: [{ name: '소금빵', kind: 'saltBread' }, { name: '마들렌', kind: 'madeleine' }],
  },
  '빵긋 베이커리': {
    introduction: '다양한 종류의 빵과 디저트를 판매하는 베이커리입니다.',
    openingHours: '10:00-21:00',
    closedOn: '없음',
    breads: [{ name: '과일 크림빵', kind: 'creamBun' }, { name: '베이글', kind: 'bagel' }],
  },
  '오늘의 빵': {
    introduction: '매일 즐길 수 있는 다양한 빵을 판매하는 베이커리입니다.',
    openingHours: '08:00-20:00',
    closedOn: '일요일',
    breads: [{ name: '크루아상', kind: 'croissant' }, { name: '바게트', kind: 'baguette' }],
  },
}
