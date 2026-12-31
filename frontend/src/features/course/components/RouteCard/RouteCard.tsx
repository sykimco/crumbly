import { Link } from 'react-router'
import flagIcon from '../../../../assets/icons/flag.svg'
import heartIcon from '../../../../assets/icons/heart.svg'
import { coverUrl } from '../../../../shared/api/images'
import Cover from '../../../../shared/components/Cover/Cover'
import Icon from '../../../../shared/components/Icon/Icon'
import Tag from '../../../../shared/components/Tag/Tag'
import { describeMinutes, summarizePlaces, TRANSPORT_LABELS } from '../../describe'
import { TRANSPORT_ICONS } from '../../transportIcons'
import type { Course } from '../../types'
import styles from './RouteCard.module.css'

/** 대표 사진, 걸리는 시간, 들르는 빵집을 한눈에 비교하는 코스 카드 */
function RouteCard({ course }: { course: Course }) {
  const { courseId, title, transport, stops, estimatedMinutes, coverImageId, author, likeCount, takenCount, isPublic } = course
  return (
    <Link to={isPublic ? `/course/${courseId}` : `/course/my/${courseId}`} className={styles.card}>
      <Cover imageUrl={coverUrl(coverImageId)} breadSize={130} className={styles.cover} />
      <span className={styles.body}>
        <span className={styles.place}>{summarizePlaces(stops)}</span>
        <span>
          <strong className={styles.time}>{describeMinutes(estimatedMinutes)}</strong>
          <span className={styles.transport}><Icon src={TRANSPORT_ICONS[transport]} size={18} />{TRANSPORT_LABELS[transport]}</span>
        </span>
        <strong className={styles.title}>{title}</strong>
        <span className={styles.stops}>
          {stops.map((stop, index) => (
            <span key={stop.bakeryId} className={styles.stop}><span className={styles.order}>{index + 1}</span>{stop.name}</span>
          ))}
        </span>
        <span className={styles.bottom}>
          <span className={styles.author}>{author.nickname}</span>
          {isPublic ? (
            <>
              <span className={styles.count}><Icon src={heartIcon} size={18} /><span className="sr-only">좋아요</span>{likeCount}</span>
              <span className={styles.count}><Icon src={flagIcon} size={18} />{takenCount}명이 가져감</span>
            </>
          ) : <Tag>나만 보기</Tag>}
        </span>
      </span>
    </Link>
  )
}

export default RouteCard
