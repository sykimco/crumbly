import type { ReactNode } from 'react'
import { Link } from 'react-router'
import starFilledIcon from '../../../../assets/icons/star-filled.svg'
import BreadTile from '../../../../shared/components/BreadTile/BreadTile'
import Icon from '../../../../shared/components/Icon/Icon'
import { BAKERY_BREAD } from '../../../../shared/lib/bread'
import type { BakerySummary } from '../../types'
import FavoriteButton from '../FavoriteButton/FavoriteButton'
import styles from './BakeryRow.module.css'

interface BakeryRowProps {
  bakery: BakerySummary
  favorite: boolean
  onToggleFavorite: () => void
  highlighted?: boolean
  onHighlight?: () => void
  /** 다녀온 사람이 남긴 한 줄 */
  tip?: string
  /** 별 아래에 놓을 버튼 */
  action?: ReactNode
}

/** 빵집 목록의 한 줄 */
function BakeryRow({ bakery, favorite, onToggleFavorite, highlighted, onHighlight, tip, action }: BakeryRowProps) {
  const { bakeryId, name, imageUrl, rating, reviewCount, closed } = bakery

  return (
    <article
      className={`${styles.row} ${highlighted ? styles.highlighted : ''}`}
      onMouseEnter={onHighlight}
      onFocus={onHighlight}
    >
      <Link to={`/bakery-detail/${bakeryId}`} className={styles.link}>
        {imageUrl
          ? <img className={styles.photo} src={imageUrl} alt="" />
          : <BreadTile bread={BAKERY_BREAD} size={88} breadSize={65} />}
        <div className={styles.text}>
          <h2 className={styles.name}>{name}</h2>
          <p className={styles.rating}>
            {rating === null ? '별점 없음' : (
              <>
                <span className={styles.star}><Icon src={starFilledIcon} size={16} /></span>
                <span><span className="sr-only">별점 </span>{rating.toFixed(1)}</span>
              </>
            )}
            <span className={styles.count}>· 리뷰 {reviewCount.toLocaleString()}</span>
          </p>
          {/* 모든 빵집이 대전에 있어서 시 이름은 줄인다. */}
          <p className={styles.address}>{bakery.address.replace('대전광역시 ', '')}</p>
          {closed && <p className={styles.closed}>지금은 문 닫은 곳이에요.</p>}
          {tip && <p className={styles.tip}>“{tip}”</p>}
        </div>
      </Link>
      <div className={styles.actions}>
        <FavoriteButton bakeryName={name} favorite={favorite} onToggle={onToggleFavorite} />
        {action}
      </div>
    </article>
  )
}

export default BakeryRow
