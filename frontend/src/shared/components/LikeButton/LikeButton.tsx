import heartFilledIcon from '../../../assets/icons/heart-filled.svg'
import heartIcon from '../../../assets/icons/heart.svg'
import Icon from '../Icon/Icon'
import styles from './LikeButton.module.css'

interface LikeButtonProps {
  liked: boolean
  count: number
  onChange: (liked: boolean) => void
}

/** 코스와 글의 좋아요. 댓글에는 더 작은 CommentLikeButton을 쓴다. */
function LikeButton({ liked, count, onChange }: LikeButtonProps) {
  return (
    <button type="button" className={styles.button} aria-pressed={liked} aria-label={`좋아요 ${count}`} onClick={() => onChange(!liked)}>
      <Icon src={liked ? heartFilledIcon : heartIcon} size={22} />{count}
    </button>
  )
}

export default LikeButton
