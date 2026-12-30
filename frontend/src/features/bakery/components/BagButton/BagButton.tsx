import bagFilledIcon from '../../../../assets/icons/bag-filled.svg'
import bagIcon from '../../../../assets/icons/bag.svg'
import IconButton from '../../../../shared/components/IconButton/IconButton'
import { useBag } from '../../bag'
import type { BakeryPlace } from '../../types'

/** 누르면 위쪽 장바구니에 담거나 뺀다. */
function BagButton({ bakery }: { bakery: BakeryPlace }) {
  const { has, toggle } = useBag()
  const added = has(bakery.bakeryId)
  return (
    <IconButton
      icon={added ? bagFilledIcon : bagIcon}
      label={`${bakery.name} 담기`}
      aria-pressed={added}
      onClick={() => toggle(bakery)}
    />
  )
}

export default BagButton
