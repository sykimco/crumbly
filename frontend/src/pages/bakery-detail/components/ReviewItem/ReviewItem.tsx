import starIcon from '../../../../assets/icons/star-filled.svg'
import type { BakeryReview, ReviewInput } from '../../../../features/bakery/types'
import EditablePost from '../../../../shared/components/EditablePost/EditablePost'
import Icon from '../../../../shared/components/Icon/Icon'
import { BREADS } from '../../../../shared/lib/bread'
import ReviewForm from '../ReviewForm/ReviewForm'
import styles from './ReviewItem.module.css'

interface ReviewItemProps {
  review: BakeryReview
  mine: boolean
  onEdit: (input: ReviewInput) => Promise<void>
  onDelete: () => Promise<void>
}

function ReviewItem({ review, mine, onEdit, onDelete }: ReviewItemProps) {
  const { author, rating, kinds, traits, text, writtenOn, edited } = review
  return (
    <EditablePost
      author={author}
      writtenOn={writtenOn}
      edited={edited}
      text={text}
      badge={(
        <span className={styles.rating}>
          <span className={styles.star}><Icon src={starIcon} size={18} /></span>
          <span className="sr-only">별점</span>{rating}
        </span>
      )}
      tags={[...kinds.map((kind) => BREADS[kind].label), ...traits]}
      mine={mine}
      deleteTitle="리뷰를 지울까요?"
      deleteMessage="별점에서도 빠져요. 지운 리뷰는 되돌릴 수 없어요."
      onDelete={onDelete}
      renderEditor={(close) => (
        <ReviewForm
          initial={review}
          onCancel={close}
          onSubmit={async (input) => {
            await onEdit(input)
            close()
            return true
          }}
        />
      )}
    />
  )
}

export default ReviewItem
