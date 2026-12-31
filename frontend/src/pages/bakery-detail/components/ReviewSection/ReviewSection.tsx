import { useRequireLogin } from '../../../../features/auth/loginPrompt'
import { useSession } from '../../../../features/auth/session'
import { addReview, deleteReview, editReview } from '../../../../features/bakery/reviewApi'
import type { BakeryReview, ReviewInput } from '../../../../features/bakery/types'
import SectionTitle from '../../../../shared/components/SectionTitle/SectionTitle'
import ReviewForm from '../ReviewForm/ReviewForm'
import ReviewItem from '../ReviewItem/ReviewItem'
import ReviewSummary from '../ReviewSummary/ReviewSummary'
import styles from './ReviewSection.module.css'

interface ReviewSectionProps {
  bakeryId: number
  reviews: BakeryReview[]
  /** 별점 평균도 함께 바뀌도록 목록은 화면이 갖고 있다. */
  onChange: (reviews: BakeryReview[]) => void
}

function ReviewSection({ bakeryId, reviews, onChange }: ReviewSectionProps) {
  const requireLogin = useRequireLogin()
  const { profile } = useSession()
  const isMine = (review: BakeryReview) => review.author.userId === profile?.id

  async function handleAdd(input: ReviewInput) {
    if (!requireLogin('리뷰를 남기려면 로그인이 필요해요.')) return false
    onChange([await addReview(bakeryId, input), ...reviews])
    return true
  }

  async function handleEdit(reviewId: number, input: ReviewInput) {
    const edited = await editReview(bakeryId, reviewId, input)
    onChange(reviews.map((review) => (review.reviewId === reviewId ? edited : review)))
  }

  async function handleDelete(reviewId: number) {
    await deleteReview(bakeryId, reviewId)
    onChange(reviews.filter((review) => review.reviewId !== reviewId))
  }

  return (
    <section className={styles.section} aria-labelledby="reviews-title">
      <SectionTitle id="reviews-title" lined count={reviews.length}>리뷰</SectionTitle>
      {reviews.length > 0 && <ReviewSummary reviews={reviews} />}
      {reviews.some(isMine)
        ? <p className={`muted ${styles.written}`}>이 빵집에는 이미 리뷰를 남겼어요. 내 리뷰에서 고칠 수 있어요.</p>
        : <ReviewForm onSubmit={handleAdd} />}
      <ul>
        {reviews.map((review) => (
          <ReviewItem
            key={review.reviewId}
            review={review}
            mine={isMine(review)}
            onEdit={(input) => handleEdit(review.reviewId, input)}
            onDelete={() => handleDelete(review.reviewId)}
          />
        ))}
      </ul>
    </section>
  )
}

export default ReviewSection
