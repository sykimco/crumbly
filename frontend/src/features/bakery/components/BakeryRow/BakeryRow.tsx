import { Link } from 'react-router'
import clockIcon from '../../../../assets/icons/clock.svg'
import Cover from '../../../../shared/components/Cover/Cover'
import Icon from '../../../../shared/components/Icon/Icon'
import { BREADS } from '../../../../shared/lib/bread'
import { formatPlace } from '../../../../shared/lib/region'
import { describeAverageWait } from '../../describeWait'
import type { BakerySummary } from '../../types'
import BagButton from '../BagButton/BagButton'
import FavoriteButton from '../FavoriteButton/FavoriteButton'
import RatingSummary from '../RatingSummary/RatingSummary'
import styles from './BakeryRow.module.css'

interface BakeryRowProps {
  bakery: BakerySummary
  favorite: boolean
  onToggleFavorite: () => void
  highlighted: boolean
  onHighlight: () => void
}

/** 지도 옆 목록의 한 줄 */
function BakeryRow({ bakery, favorite, onToggleFavorite, highlighted, onHighlight }: BakeryRowProps) {
  const { bakeryId, name, imageUrl, rating, reviewCount, topKind, waiting, latestTip } = bakery
  const path = `/bakery-detail/${bakeryId}`

  return (
    <article
      className={`${styles.row} ${highlighted ? styles.highlighted : ''}`}
      onMouseEnter={onHighlight}
      onFocus={onHighlight}
    >
      <Link to={path} tabIndex={-1} aria-hidden="true">
        {imageUrl === null && topKind
          ? <span className={styles.bread} style={{ backgroundColor: BREADS[topKind].tile }}><img src={BREADS[topKind].image} width={52} height={52} alt="" /></span>
          : <Cover imageUrl={imageUrl} breadSize={52} className={styles.cover} />}
      </Link>
      <div className={styles.text}>
        <h2 className={styles.name}><Link to={path}>{name}</Link></h2>
        <p className={styles.place}>{formatPlace(bakery)}{topKind && ` · ${BREADS[topKind].label}`}</p>
        <RatingSummary rating={rating} reviewCount={reviewCount} />
        {(waiting || latestTip) && (
          <p className={styles.tip}>
            {waiting && (
              <span className={`${styles.wait} ${waiting.averageMinutes === 0 ? styles.noWait : ''}`}>
                <Icon src={clockIcon} size={14} />{describeAverageWait(waiting)}
              </span>
            )}
          </p>
        )}
      </div>
      <div className={styles.actions}>
        <FavoriteButton bakeryName={name} favorite={favorite} onToggle={onToggleFavorite} />
        <BagButton bakery={bakery} />
      </div>
    </article>
  )
}

export default BakeryRow
