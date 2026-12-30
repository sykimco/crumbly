import calendarIcon from '../../../assets/icons/calendar.svg'
import flagIcon from '../../../assets/icons/flag.svg'
import heartIcon from '../../../assets/icons/heart.svg'
import mapIcon from '../../../assets/icons/map.svg'
import pinIcon from '../../../assets/icons/pin.svg'
import routeIcon from '../../../assets/icons/route.svg'
import talkIcon from '../../../assets/icons/talk.svg'
import walkIcon from '../../../assets/icons/walk.svg'

export type Section = 'course' | 'bakery' | 'mine'
export type MenuName = 'course' | 'bakery'

export interface MenuLink {
  icon: string
  label: string
  description: string
  to: string
}

export interface MenuGroup {
  title: string
  links: MenuLink[]
}

export const MENUS: Record<MenuName, { label: string; groups: MenuGroup[] }> = {
  course: {
    label: '코스',
    groups: [
      {
        title: '코스 보기',
        links: [
          { icon: routeIcon, label: '전체 코스', description: '다녀온 사람이 공개한 빵지순례 코스를 확인해 보세요.', to: '/course/explore' },
          { icon: heartIcon, label: '인기 코스', description: '좋아요를 많이 받은 코스부터 둘러보세요.', to: '/course/popular' },
          { icon: pinIcon, label: '동네별 코스', description: '중구부터 대덕구까지 가까운 코스를 찾아보세요.', to: '/course/district' },
          { icon: walkIcon, label: '이동수단별 코스', description: '도보, 대중교통, 자동차에 맞는 코스를 골라보세요.', to: '/course/transport' },
        ],
      },
      {
        title: '내 빵지순례',
        links: [
          { icon: flagIcon, label: '갈 코스', description: '가져온 코스와 직접 만든 계획을 모아 봐요.', to: '/course/my' },
          { icon: calendarIcon, label: '다녀온 코스', description: '도착 시각과 대기 시간을 기록으로 남겨요.', to: '/course/my?tab=visited' },
        ],
      },
    ],
  },
  bakery: {
    label: '빵집',
    groups: [
      {
        title: '빵집 보기',
        links: [
          { icon: mapIcon, label: '지도에서 찾기', description: '대전 빵집을 지도와 목록으로 함께 보세요.', to: '/bakery-explore' },
          { icon: talkIcon, label: '다녀온 사람의 한 줄', description: '대기 시간과 품절 소식을 미리 확인해 보세요.', to: '/bakery-tips' },
        ],
      },
    ],
  },
}

/** 지금 주소가 어느 메뉴에 속하는지. 메뉴 아래의 선을 정할 때 쓴다. */
export function findSection(pathname: string): Section | null {
  if (pathname.startsWith('/course/my') || pathname === '/course/create') return 'mine'
  if (pathname.startsWith('/course/')) return 'course'
  if (pathname.startsWith('/bakery-')) return 'bakery'
  return null
}
