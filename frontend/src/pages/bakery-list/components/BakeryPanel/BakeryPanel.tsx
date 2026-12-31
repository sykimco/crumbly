import { useEffect, type Ref } from 'react'
import closeIcon from '../../../../assets/icons/close.svg'
import BakeryActions from '../../../../features/bakery/components/BakeryActions/BakeryActions'
import BreadTile from '../../../../features/bakery/components/BreadTile/BreadTile'
import RatingSummary from '../../../../features/bakery/components/RatingSummary/RatingSummary'
import type { BakerySummary } from '../../../../features/bakery/types'
import IconButton from '../../../../shared/components/IconButton/IconButton'
import { BREADS } from '../../../../shared/lib/bread'
import { formatPlace } from '../../../../shared/lib/region'
import BakeryPanelBody from '../BakeryPanelBody/BakeryPanelBody'
import styles from './BakeryPanel.module.css'

interface BakeryPanelProps {
  ref: Ref<HTMLElement>
  bakery: BakerySummary
  favorite: boolean
  favoriteFailed: boolean
  onToggleFavorite: () => void
  onClose: () => void
}

/** 지도 위에 뜨는 가게 정보. PC에서는 지도 왼쪽에, 휴대폰에서는 화면 아래에 놓인다. */
function BakeryPanel({ ref, bakery, favorite, favoriteFailed, onToggleFavorite, onClose }: BakeryPanelProps) {
  const { bakeryId, name, topKind, rating, reviewCount } = bakery

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  return (
    <section ref={ref} className={styles.panel} aria-label={`${name} 정보`}>
      <div className={styles.head}>
        <BreadTile kind={topKind} breadSize={52} className={styles.bread} />
        <div className={styles.title}>
          <h2 className={styles.name}>{name}</h2>
          <p className={styles.place}>{formatPlace(bakery)}{topKind && ` · ${BREADS[topKind].label}`}</p>
          <RatingSummary rating={rating} reviewCount={reviewCount} />
        </div>
        <IconButton icon={closeIcon} label="가게 정보 닫기" onClick={onClose} />
      </div>
      <div className={styles.scroll}>
        <div className={styles.actions}>
          <BakeryActions bakery={bakery} favorite={favorite} onToggleFavorite={onToggleFavorite} />
          {favoriteFailed && <p className="error-text" role="alert">찜을 저장하지 못했어요. 잠시 뒤 다시 눌러주세요.</p>}
        </div>
        <BakeryPanelBody key={bakeryId} bakery={bakery} />
      </div>
    </section>
  )
}

export default BakeryPanel
