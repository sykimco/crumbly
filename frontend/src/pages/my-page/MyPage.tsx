import ProfileSummary from './components/ProfileSummary'
import ActivitySummary from './components/ActivitySummary'
import type {StampPreviewItem,ActivityItem, FavoriteBakeryCardItem,MyCourseCardItem } from './types'
import StampPreviewSection from './components/StampPreviewSection'
import MyCourseSection from './components/MyCourseSection'
import FavoriteBakerySection from './components/FavoriteBakerySection'

import styles from './MyPage.module.css'
const activityItems: ActivityItem[] = [
     {
    label: '탐방 빵집',
    value: 12,
    unit: '곳',
    path: '/mypage/visits',
  },
  {
    label: '내 코스',
    value: 12,
    unit: '개',
    path: '/course/my',
  },
  {
    label: '리뷰',
    value: 3,
    unit: '개',
    path: '/mypage/reviews',
  },
  {
    label: '찜한 빵집',
    value: 8,
    unit: '개',
    path: '/mypage/favorites',
  },
]

const stamps: StampPreviewItem[] = [
  {
    id: 1,
    bakeryName: '성심당 본점',
    visitedAt: '2026. 03. 12',
    visited: true,
  },
  {
    id: 2,
    bakeryName: '하레하레 베이커리',
    visitedAt: '2026. 03. 28',
    visited: true,
  },
  {
    id: 3,
    bakeryName: '몽심 베이커리',
    visitedAt: '2026. 04. 10',
    visited: true,
  },
  {
    id: 4,
    bakeryName: '르뺑 연구소',
    visited: false,
  },
]

const courses: MyCourseCardItem[] = [
  {
    id: 1,
    title: '대전 빵순이 투어',
    description: '대전의 맛있는 빵집을 따라가는 여행',
    bakeryCount: 3,
    savedCount: 12,
  },
  {
    id: 2,
    title: '달콤한 디저트 로드',
    description: '주말엔 빵과 커피로 힐링해요',
    bakeryCount: 2,
    savedCount: 8,
  },
]

const favoriteBakeries: FavoriteBakeryCardItem[] = [
  {
    id: 1,
    name: '성심당 본점',
    description: '대전의 자부심, 대한민국 대표 빵집',
    tags: ['대전 대표', '튀김소보로', '빵지순례'],
  },
  {
    id: 2,
    name: '골드브레드 베이커리',
    description: '건강한 재료로 만드는 든든한 빵',
    tags: ['천연발효', '건강빵', '식사빵'],
  },
]

function MyPage() {
    return(
        <div className={styles.page}>
            <div className={`${styles.content} container flex-column`}>
            <ProfileSummary name='수연'/>
            <ActivitySummary items={activityItems}/>
            <StampPreviewSection
                stamps = {stamps}
                visitedCount={3}
                totalCount={6}
                />
            <MyCourseSection courses={courses}/>
            <FavoriteBakerySection bakeries={favoriteBakeries}/>
        </div>
        </div>
        
    )
}

export default MyPage