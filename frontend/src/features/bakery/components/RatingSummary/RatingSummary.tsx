import starIcon from '../../../../assets/icons/star-filled.svg'
import Icon from '../../../../shared/components/Icon/Icon'
import styles from './RatingSummary.module.css'

interface RatingSummaryProps {
  /** 리뷰가 없으면 null. 0점으로 보이지 않게 글자로 적는다. */
  rating: number | null
  reviewCount: number
}

function RatingSummary({ rating, reviewCount }: RatingSummaryProps) {
  return (
    <p className={styles.summary}>
      {rating === null ? '별점 없음' : (
        <span className={styles.rating}>
          <span className={styles.star}><Icon src={starIcon} size={18} /></span>
          <span className="sr-only">별점</span>
          {rating.toFixed(1)}
        </span>
      )}
      <span>리뷰 {reviewCount.toLocaleString()}개</span>
    </p>
  )
}

export default RatingSummary
