import bagIcon from '../../../../assets/icons/bag.svg'
import starFilledIcon from '../../../../assets/icons/star-filled.svg'
import starIcon from '../../../../assets/icons/star.svg'
import Button from '../../../../shared/components/Button/Button'
import Icon from '../../../../shared/components/Icon/Icon'
import { useBag } from '../../bag'
import type { BakeryPlace } from '../../types'
import styles from './BakeryActions.module.css'

interface BakeryActionsProps {
  /** closed면 코스에 담을 수 없다. */
  bakery: BakeryPlace & { closed: boolean }
  favorite: boolean
  onToggleFavorite: () => void
}

/** 찜하기와 코스에 담기 */
function BakeryActions({ bakery, favorite, onToggleFavorite }: BakeryActionsProps) {
  const { has, toggle } = useBag()
  const added = has(bakery.bakeryId)
  return (
    <div className={styles.actions}>
      <Button variant="secondary" className={styles.favorite} aria-pressed={favorite} onClick={onToggleFavorite}>
        <Icon src={favorite ? starFilledIcon : starIcon} />찜
      </Button>
      {!bakery.closed && (
        <Button className={styles.bag} aria-pressed={added} onClick={() => toggle(bakery)}>
          <Icon src={bagIcon} />{added ? '담았어요' : '코스에 담기'}
        </Button>
      )}
    </div>
  )
}

export default BakeryActions
