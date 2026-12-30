import { Link } from 'react-router'
import checkIcon from '../../../../assets/icons/check.svg'
import plusIcon from '../../../../assets/icons/plus.svg'
import BreadImage from '../../../../shared/components/BreadImage/BreadImage'
import IconButton from '../../../../shared/components/IconButton/IconButton'
import { BREADS, breadOfBakery } from '../../../../shared/lib/bread'
import { findBakeryExtra } from '../../api'
import type { BakerySummary } from '../../types'
import styles from './BakeryCard.module.css'

interface BakeryCardProps {
  bakery: BakerySummary
  picked: boolean
  highlighted: boolean
  onTogglePick: () => void
  onHighlight: () => void
}

function BakeryCard({ bakery, picked, highlighted, onTogglePick, onHighlight }: BakeryCardProps) {
  const bread = breadOfBakery(bakery.bakeryId)
  const extra = findBakeryExtra(bakery.name)

  return (
    <article className={styles.card} onMouseEnter={onHighlight} onFocus={onHighlight}>
      <Link to={`/bakery-detail/${bakery.bakeryId}`}>
        <div
          className={`${styles.cover} ${highlighted ? styles.highlighted : ''}`}
          style={{ backgroundColor: BREADS[bread].tile }}
        >
          {bakery.imageUrl
            ? <img className={styles.photo} src={bakery.imageUrl} alt="" />
            : <BreadImage bread={bread} size={130} />}
        </div>
        <h2 className={styles.name}>{bakery.name}</h2>
        <p className={styles.meta}>{[bakery.district, extra?.openingHours].filter(Boolean).join(' · ')}</p>
        <p className={styles.breads}>
          {extra ? extra.breads.map((item) => item.name).join(', ') : bakery.address}
        </p>
      </Link>
      <IconButton
        className={styles.pick}
        icon={picked ? checkIcon : plusIcon}
        tone={picked ? 'route' : 'white'}
        label={picked ? `${bakery.name} 빼기` : `${bakery.name} 담기`}
        aria-pressed={picked}
        onClick={onTogglePick}
      />
    </article>
  )
}

export default BakeryCard
