import heartFilledIcon from '../../../assets/icons/heart-filled.svg'
import heartIcon from '../../../assets/icons/heart.svg'
import Icon from '../Icon/Icon'
import styles from './CommentLikeButton.module.css'

interface CommentLikeButtonProps {
  liked: boolean
  count: number
  onClick: () => void
}

function CommentLikeButton({ liked, count, onClick }: CommentLikeButtonProps) {
  return (
    <button type="button" className={styles.button} aria-label={`댓글 좋아요 ${count}`} aria-pressed={liked} onClick={onClick}>
      <Icon src={liked ? heartFilledIcon : heartIcon} size={19} />
      <span>{count > 0 ? count : '좋아요'}</span>
    </button>
  )
}

export default CommentLikeButton
