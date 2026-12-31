import { Link } from 'react-router'
import clockIcon from '../../../../assets/icons/clock.svg'
import flagIcon from '../../../../assets/icons/flag.svg'
import RouteMap from '../../../../features/course/components/RouteMap/RouteMap'
import { describeMinutes, ESTIMATE_NOTE, TRANSPORT_LABELS } from '../../../../features/course/describe'
import { TRANSPORT_ICONS } from '../../../../features/course/transportIcons'
import type { Course } from '../../../../features/course/types'
import Button from '../../../../shared/components/Button/Button'
import CopyLinkButton from '../../../../shared/components/CopyLinkButton/CopyLinkButton'
import Icon from '../../../../shared/components/Icon/Icon'
import LikeButton from '../../../../shared/components/LikeButton/LikeButton'
import StepNumber from '../../../../shared/components/StepNumber/StepNumber'
import VisitNote from '../VisitNote/VisitNote'
import styles from './RoutePanel.module.css'

interface RoutePanelProps {
  course: Course
  /** 좋아요를 저장하지 못했다. */
  likeFailed: boolean
  onLike: (liked: boolean) => void
  /** 내 코스는 가져올 필요가 없어서 주지 않는다. */
  onTake?: () => void
}

/** 지도, 걸리는 시간, 빵집 순서, 가져오기를 모은 카드 */
function RoutePanel({ course, likeFailed, onLike, onTake }: RoutePanelProps) {
  const { title, stops, transport, estimatedMinutes, liked, likeCount } = course
  return (
    <section className={styles.panel} aria-label="동선">
      <RouteMap compact label={`${title} 지도`} stops={stops} />
      <div className={styles.body}>
        <p className={styles.facts}>
          <span><Icon src={TRANSPORT_ICONS[transport]} size={20} />{TRANSPORT_LABELS[transport]}</span>
          <span><Icon src={clockIcon} size={20} />{describeMinutes(estimatedMinutes)}</span>
        </p>
        <ol className={styles.stops}>
          {stops.map((stop, index) => (
            <li key={stop.bakeryId} className={styles.stop}>
              <StepNumber value={index + 1} />
              <div className={styles.place}>
                <Link to={`/bakery-detail/${stop.bakeryId}`} className={styles.name}>{stop.name}</Link>
                <span className={styles.district}>{stop.region} {stop.district}</span>
                <VisitNote stop={stop} />
                {stop.transportToNext && stop.travelMinutesToNext !== null && (
                  <p className={styles.leg}>
                    <Icon src={TRANSPORT_ICONS[stop.transportToNext]} size={16} />
                    {TRANSPORT_LABELS[stop.transportToNext]} {describeMinutes(stop.travelMinutesToNext)}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
        <p className={styles.note}>{ESTIMATE_NOTE}</p>
        {likeFailed && <p className="error-text" role="alert">좋아요를 저장하지 못했어요. 다시 눌러주세요.</p>}
        <div className={`${styles.actions} ${onTake ? styles.pinned : ''}`}>
          <LikeButton liked={liked} count={likeCount} onChange={onLike} />
          <CopyLinkButton />
          {onTake && <Button className={styles.take} onClick={onTake}><Icon src={flagIcon} />이 코스 가져오기</Button>}
        </div>
      </div>
    </section>
  )
}

export default RoutePanel
