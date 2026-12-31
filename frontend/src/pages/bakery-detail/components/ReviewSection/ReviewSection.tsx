import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { useSession } from '../../../../features/auth/session'
import { addReview, deleteReview, editReview } from '../../../../features/bakery/reviewApi'
import { countedReviews } from '../../../../features/bakery/summarizeReviews'
import type { BakeryReview, ReviewInput } from '../../../../features/bakery/types'
import Button from '../../../../shared/components/Button/Button'
import SectionTitle from '../../../../shared/components/SectionTitle/SectionTitle'
import RatingBreakdown from '../RatingBreakdown/RatingBreakdown'
import ReviewItem from '../ReviewItem/ReviewItem'
import ReviewStarter from '../ReviewStarter/ReviewStarter'
import styles from './ReviewSection.module.css'

/** 한 번에 펴는 리뷰 수 */
const PAGE_SIZE = 5

interface ReviewSectionProps {
  bakeryId: number
  reviews: BakeryReview[]
  /** 별점 평균도 함께 바뀌도록 목록은 화면이 갖고 있다. */
  onChange: (reviews: BakeryReview[]) => void
}

function ReviewSection({ bakeryId, reviews, onChange }: ReviewSectionProps) {
  const { profile } = useSession()
  const [limit, setLimit] = useState(PAGE_SIZE)
  const sectionRef = useRef<HTMLElement>(null)
  const { hash } = useLocation()
  const hiddenCount = reviews.length - limit
  const isMine = (review: BakeryReview) => review.author.userId === profile?.id
  // 내 리뷰는 고치기 쉽게 맨 앞에 둔다.
  const shown = reviews.toSorted((a, b) => Number(isMine(b)) - Number(isMine(a))).slice(0, limit)

  // 다른 화면의 '리뷰 쓰기'에서 오면 여기까지 내려온다.
  useEffect(() => {
    if (hash === '#reviews') sectionRef.current?.scrollIntoView()
  }, [hash])

  async function handleAdd(input: ReviewInput) {
    onChange([await addReview(bakeryId, input), ...reviews])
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
    <section ref={sectionRef} id="reviews" className={styles.section} aria-labelledby="reviews-title">
      <SectionTitle id="reviews-title" lined count={reviews.length}>리뷰</SectionTitle>
      <RatingBreakdown reviews={countedReviews(reviews)} />
      {reviews.some(isMine)
        ? <p className={`muted ${styles.written}`}>이 빵집에는 이미 리뷰를 남겼어요. 내 리뷰에서 수정할 수 있어요.</p>
        : <ReviewStarter title={reviews.length > 0 ? '다녀오셨나요?' : '첫 리뷰를 남겨주세요'} onSubmit={handleAdd} />}
      <ul>
        {shown.map((review) => (
          <ReviewItem
            key={review.reviewId}
            review={review}
            mine={isMine(review)}
            onEdit={(input) => handleEdit(review.reviewId, input)}
            onDelete={() => handleDelete(review.reviewId)}
          />
        ))}
      </ul>
      {hiddenCount > 0 && (
        <Button variant="secondary" className={styles.more} onClick={() => setLimit(limit + PAGE_SIZE)}>
          리뷰 {Math.min(hiddenCount, PAGE_SIZE)}개 더 보기
        </Button>
      )}
    </section>
  )
}

export default ReviewSection
