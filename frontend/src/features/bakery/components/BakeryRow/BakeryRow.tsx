import { Link } from 'react-router'
import Cover from '../../../../shared/components/Cover/Cover'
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
  const { bakeryId, name, district, imageUrl, rating, reviewCount } = bakery
  const path = `/bakery-detail/${bakeryId}`

  return (
    <article
      className={`${styles.row} ${highlighted ? styles.highlighted : ''}`}
      onMouseEnter={onHighlight}
      onFocus={onHighlight}
    >
      <Link to={path} tabIndex={-1} aria-hidden="true">
        <Cover imageUrl={imageUrl} breadSize={65} className={styles.cover} />
      </Link>
      <div className={styles.text}>
        <h2 className={styles.name}>
          <Link to={path}>{name}</Link> <span className={styles.district}>{district}</span>
        </h2>
        <RatingSummary rating={rating} reviewCount={reviewCount} />
        <div className={styles.actions}>
          <FavoriteButton bakeryName={name} favorite={favorite} onToggle={onToggleFavorite} />
          <BagButton bakery={bakery} />
        </div>
      </div>
    </article>
  )
}

export default BakeryRow
