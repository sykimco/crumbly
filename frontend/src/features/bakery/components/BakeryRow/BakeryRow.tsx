import clockIcon from '../../../../assets/icons/clock.svg'
import Cover from '../../../../shared/components/Cover/Cover'
import Icon from '../../../../shared/components/Icon/Icon'
import { BREADS } from '../../../../shared/lib/bread'
import { formatPlace } from '../../../../shared/lib/region'
import { describeAverageWait } from '../../describeWait'
import type { BakerySummary } from '../../types'
import BreadTile from '../BreadTile/BreadTile'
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
  /** 가게 정보를 연다. */
  onOpen: () => void
}

/** 지도 옆 목록의 한 줄 */
function BakeryRow({ bakery, favorite, onToggleFavorite, highlighted, onHighlight, onOpen }: BakeryRowProps) {
  const { name, imageUrl, rating, reviewCount, topKind, waiting } = bakery

  return (
    <article
      className={`${styles.row} ${highlighted ? styles.highlighted : ''}`}
      onMouseEnter={onHighlight}
      onFocus={onHighlight}
    >
      {imageUrl
        ? <Cover imageUrl={imageUrl} className={styles.cover} />
        : <BreadTile kind={topKind} breadSize={52} className={styles.cover} />}
      <div className={styles.text}>
        <h2 className={styles.name}><button type="button" className={styles.open} onClick={onOpen}>{name}</button></h2>
        <p className={styles.place}>{formatPlace(bakery)}{topKind && ` · ${BREADS[topKind].label}`}</p>
        <RatingSummary rating={rating} reviewCount={reviewCount} />
        {waiting && (
          <p className={`${styles.wait} ${waiting.averageMinutes === 0 ? styles.noWait : ''}`}>
            <Icon src={clockIcon} size={14} />{describeAverageWait(waiting)}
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
