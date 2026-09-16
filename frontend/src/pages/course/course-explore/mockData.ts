import type {
  CourseCategory,
  CourseRegion,
  SharedCourse,
} from './types'

export const categories: {
  id: CourseCategory
  label: string
}[] = [
  { id: 'all', label: '전체 코스' },
  { id: 'popular', label: '이번 주 인기 코스' },
  { id: 'croissant', label: '크루아상 & 페이스트리' },
  { id: 'landmark', label: '명품 루트' },
  { id: 'transit', label: '지하철 도보 코스' },
  { id: 'dessert', label: '카페 & 디저트 투어' },
  { id: 'healthy', label: '비건 / 건강빵' },
]

export const regions: {
  id: CourseRegion
  label: string
}[] = [
  { id: 'all', label: '전체' },
  { id: 'junggu', label: '중구' },
  { id: 'seogu', label: '서구' },
  { id: 'yuseonggu', label: '유성구' },
  { id: 'donggu', label: '동구' },
  { id: 'daedeokgu', label: '대덕구' },
]

export const featuredCourses: SharedCourse[] = [
  {
    id: 1,
    title: '원도심 클래식 빵지순례 코스',
    description: '시간이 지나도 사랑받는 대전의 빵집들',
    duration: '2시간 30분',
    bakeryCount: 3,
    likeCount: 428,
    tags: ['성심당 본점', '근대골목투어', '1990s 감성'],
    author: '대전빵순이',
    sharedAt: '2026. 09. 12',
    category: 'popular',
    region: 'junggu',
  },
  {
    id: 2,
    title: '유성구 카페 & 페이스트리 정복기',
    description: '커피 한 잔과 함께 즐기는 바삭한 하루',
    duration: '3시간',
    bakeryCount: 3,
    likeCount: 352,
    tags: ['크루아상', '카페투어', '페이스트리'],
    author: '크루아상러버',
    sharedAt: '2026. 09. 10',
    category: 'croissant',
    region: 'yuseonggu',
  },
  {
    id: 3,
    title: '소제동 감성 골목 디저트 워크',
    description: '낡은 골목 속 새로운 맛을 발견하는 여행',
    duration: '2시간',
    bakeryCount: 3,
    likeCount: 294,
    tags: ['소제동', '디저트', '빈티지카페'],
    author: '빵드림플래너',
    sharedAt: '2026. 09. 09',
    category: 'dessert',
    region: 'donggu',
  },
]

export const sharedCourses: SharedCourse[] = [
  {
    id: 4,
    title: '성심당부터 하레하레까지',
    description: '대전 시내의 유명 빵집을 둘러보는 코스',
    duration: '2시간 10분',
    bakeryCount: 3,
    likeCount: 142,
    tags: ['성심당', '하레하레', '대전빵집'],
    author: '둔산동빵',
    sharedAt: '2026. 09. 08',
    category: 'popular',
    region: 'junggu',
  },
  {
    id: 5,
    title: '지하철 1호선 도보 빵 투어',
    description: '지하철을 타고 떠나는 가성비 빵지순례',
    duration: '1시간 45분',
    bakeryCount: 4,
    likeCount: 210,
    tags: ['지하철투어', '역세권', '도보코스'],
    author: '뚜벅이빵일가',
    sharedAt: '2026. 09. 07',
    category: 'transit',
    region: 'junggu',
  },
  {
    id: 6,
    title: '주말 대청호 드라이브 빵집 순례',
    description: '빵도 보고 호수도 보는 주말 힐링 코스',
    duration: '3시간 30분',
    bakeryCount: 2,
    likeCount: 189,
    tags: ['대청호', '드라이브', '베이커리카페'],
    author: '카크루저',
    sharedAt: '2026. 09. 06',
    category: 'landmark',
    region: 'daedeokgu',
  },
]