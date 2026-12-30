import starIcon from '../../../../assets/icons/star-filled.svg'
import { useRequireLogin } from '../../../../features/auth/loginPrompt'
import { addBakeryReview } from '../../../../features/bakery/api'
import type { BakeryReview, ReviewInput } from '../../../../features/bakery/types'
import Icon from '../../../../shared/components/Icon/Icon'
import PostItem from '../../../../shared/components/PostItem/PostItem'
import SectionTitle from '../../../../shared/components/SectionTitle/SectionTitle'
import { BREADS } from '../../../../shared/lib/bread'
import ReviewForm from '../ReviewForm/ReviewForm'
import ReviewSummary from '../ReviewSummary/ReviewSummary'
import styles from './ReviewSection.module.css'

interface ReviewSectionProps {
  bakeryName: string
  reviews: BakeryReview[]
  onAdd: (review: BakeryReview) => void
}

function ReviewSection({ bakeryName, reviews, onAdd }: ReviewSectionProps) {
  const requireLogin = useRequireLogin()

  async function handleSubmit(input: ReviewInput) {
    if (!requireLogin('리뷰를 남기려면 로그인이 필요해요.')) return false
    onAdd(await addBakeryReview(bakeryName, input))
    return true
  }

  return (
    <section className={styles.section} aria-labelledby="reviews-title">
      <SectionTitle id="reviews-title" lined count={reviews.length}>리뷰</SectionTitle>
      {reviews.length > 0 && <ReviewSummary reviews={reviews} />}
      <ReviewForm onSubmit={handleSubmit} />
      <ul>
        {reviews.map(({ reviewId, author, rating, kind, traits, text, writtenOn }) => (
          <PostItem
            key={reviewId}
            author={author}
            writtenOn={writtenOn}
            text={text}
            badge={(
              <span className={styles.rating}>
                <span className={styles.star}><Icon src={starIcon} size={18} /></span>
                <span className="sr-only">별점</span>{rating}
              </span>
            )}
            tags={kind ? [BREADS[kind].label, ...traits] : traits}
          />
        ))}
      </ul>
    </section>
  )
}

export default ReviewSection
