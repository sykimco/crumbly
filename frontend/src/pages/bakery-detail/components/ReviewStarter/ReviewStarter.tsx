import { useState } from 'react'
import { useRequireLogin } from '../../../../features/auth/loginPrompt'
import type { ReviewInput } from '../../../../features/bakery/types'
import RatingInput from '../RatingInput/RatingInput'
import ReviewForm from '../ReviewForm/ReviewForm'
import styles from './ReviewStarter.module.css'

interface ReviewStarterProps {
  title: string
  onSubmit: (input: ReviewInput) => Promise<void>
}

/** 평소에는 별만 보여주고, 별을 누르면 나머지 입력 칸을 편다. */
function ReviewStarter({ title, onSubmit }: ReviewStarterProps) {
  const requireLogin = useRequireLogin()
  /** 0이면 아직 별을 누르지 않았다. */
  const [rating, setRating] = useState(0)

  if (rating > 0) {
    return (
      <ReviewForm
        startRating={rating}
        onCancel={() => setRating(0)}
        onSubmit={async (input) => {
          await onSubmit(input)
          return true
        }}
      />
    )
  }

  return (
    <div className={styles.starter}>
      <strong className={styles.title}>{title}</strong>
      <p className="muted">별을 누르면 리뷰를 쓸 수 있어요.</p>
      <RatingInput
        compact
        value={0}
        onChange={(next) => { if (requireLogin('리뷰를 남기려면 로그인이 필요해요.')) setRating(next) }}
      />
    </div>
  )
}

export default ReviewStarter
