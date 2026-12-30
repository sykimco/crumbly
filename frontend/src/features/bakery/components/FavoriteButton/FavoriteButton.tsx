import starFilledIcon from '../../../../assets/icons/star-filled.svg'
import starIcon from '../../../../assets/icons/star.svg'
import IconButton from '../../../../shared/components/IconButton/IconButton'

interface FavoriteButtonProps {
  bakeryName: string
  favorite: boolean
  onToggle: () => void
}

function FavoriteButton({ bakeryName, favorite, onToggle }: FavoriteButtonProps) {
  return (
    <IconButton
      icon={favorite ? starFilledIcon : starIcon}
      label={`${bakeryName} 찜하기`}
      aria-pressed={favorite}
      onClick={onToggle}
    />
  )
}

export default FavoriteButton
