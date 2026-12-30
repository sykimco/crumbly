import eyeIcon from '../../../assets/icons/eye.svg'
import heartIcon from '../../../assets/icons/heart.svg'
import Icon from '../Icon/Icon'
import styles from './ViewLikeCount.module.css'

function ViewLikeCount({ views, likes }: { views: number; likes: number }) {
  return (
    <span className={styles.counts}>
      <span className={styles.count}><Icon src={eyeIcon} /><span className="sr-only">조회</span>{views}</span>
      <span className={styles.count}><Icon src={heartIcon} /><span className="sr-only">좋아요</span>{likes}</span>
    </span>
  )
}

export default ViewLikeCount
