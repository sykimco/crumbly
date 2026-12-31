import { Link } from 'react-router'
import clockIcon from '../../../../assets/icons/clock.svg'
import Cover from '../../../../shared/components/Cover/Cover'
import Icon from '../../../../shared/components/Icon/Icon'
import MoreLink from '../../../../shared/components/MoreLink/MoreLink'
import { formatMonthDay } from '../../../../shared/lib/date'
import { formatPlace } from '../../../../shared/lib/region'
import { describeWait } from '../../describe'
import type { BakeryTip } from '../../types'
import styles from './TipCard.module.css'

/** 다녀온 사람이 빵집에 남긴 한 줄. 기다린 시간을 가장 먼저 보여준다. */
function TipCard({ tip }: { tip: BakeryTip }) {
  const wait = describeWait(tip.waitMinutes)
  return (
    <li className={styles.card}>
      <span className={`${styles.flag} ${tip.waitMinutes === 0 ? styles.noWait : ''}`}>
        <Icon src={clockIcon} size={16} />{wait ?? '기다림 안 적음'}
      </span>
      <Link to={`/bakery-detail/${tip.bakeryId}`} className={styles.bakery}>
        <Cover imageUrl={null} breadSize={39} className={styles.picture} />
        <span>
          <strong className={styles.name}>{tip.bakeryName}</strong>
          <span className={styles.district}>{formatPlace(tip)}</span>
        </span>
      </Link>
      <p className={styles.text}>{tip.text}</p>
      <div className={styles.from}>
        <Link to={`/user/${tip.author.userId}`} className={styles.author}>{tip.author.nickname}</Link>
        {' · '}{formatMonthDay(tip.visitedOn)}
      </div>
      {tip.courseId !== null && <MoreLink to={`/course/${tip.courseId}`}>{tip.courseTitle}</MoreLink>}
    </li>
  )
}

export default TipCard
