import { Link } from 'react-router'
import Cover from '../../../../shared/components/Cover/Cover'
import { formatPlace } from '../../../../shared/lib/region'
import type { BakerySummary } from '../../types'
import BagButton from '../BagButton/BagButton'
import FavoriteButton from '../FavoriteButton/FavoriteButton'
import styles from './BakeryCard.module.css'

interface BakeryCardProps {
  bakery: BakerySummary
  favorite: boolean
  onToggleFavorite: () => void
}

/** 찜한 가게처럼 빵집만 모아 볼 때 쓰는 카드 */
function BakeryCard({ bakery, favorite, onToggleFavorite }: BakeryCardProps) {
  const { bakeryId, name, imageUrl, closed } = bakery
  return (
    <article>
      <Link to={`/bakery-detail/${bakeryId}`} className={styles.link}>
        <Cover imageUrl={imageUrl} className={styles.cover} />
      </Link>
      <div className={styles.footer}>
        <div className={styles.text}>
          <h2 className={styles.name}><Link to={`/bakery-detail/${bakeryId}`}>{name}</Link></h2>
          <p className="muted">{closed ? '지금은 문 닫은 곳이에요' : formatPlace(bakery)}</p>
        </div>
        {!closed && <BagButton bakery={bakery} />}
        <FavoriteButton bakeryName={name} favorite={favorite} onToggle={onToggleFavorite} />
      </div>
    </article>
  )
}

export default BakeryCard
