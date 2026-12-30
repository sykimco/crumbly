import { Link } from 'react-router'
import calendarIcon from '../../../../assets/icons/calendar.svg'
import flagIcon from '../../../../assets/icons/flag.svg'
import heartIcon from '../../../../assets/icons/heart.svg'
import mapIcon from '../../../../assets/icons/map.svg'
import routeIcon from '../../../../assets/icons/route.svg'
import starIcon from '../../../../assets/icons/star.svg'
import talkIcon from '../../../../assets/icons/talk.svg'
import Icon from '../../../../shared/components/Icon/Icon'
import styles from './QuickLinks.module.css'

const LINKS = [
  { icon: mapIcon, label: '빵집 지도', to: '/bakery-explore' },
  { icon: routeIcon, label: '전체 코스', to: '/course/explore' },
  { icon: heartIcon, label: '인기 코스', to: '/course/popular' },
  { icon: talkIcon, label: '한 줄 후기', to: '/bakery-tips' },
  { icon: flagIcon, label: '갈 코스', to: '/course/my' },
  { icon: calendarIcon, label: '다녀온 코스', to: '/course/my?tab=visited' },
  { icon: starIcon, label: '찜한 가게', to: '/mypage' },
]

function QuickLinks() {
  return (
    <section className={`container-inline wide ${styles.section}`} aria-labelledby="quick-title">
      <h2 id="quick-title" className={styles.title}>완벽한 빵지순례를 위한 <strong>Crumbly 서비스</strong></h2>
      <ul className={styles.list}>
        {LINKS.map(({ icon, label, to }) => (
          <li key={label}>
            <Link to={to} className={styles.link}>
              <span className={styles.icon}><Icon src={icon} size={40} /></span>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default QuickLinks
