import starIcon from '../../../../assets/icons/star-filled.svg'
import { SHOP_POINTS } from '../../../../features/bakery/shopPoints'
import type { BakeryReview, ReviewInput } from '../../../../features/bakery/types'
import { describeWait } from '../../../../features/course/describe'
import ReportMenu from '../../../../features/moderation/components/ReportMenu/ReportMenu'
import EditablePost from '../../../../shared/components/EditablePost/EditablePost'
import Icon from '../../../../shared/components/Icon/Icon'
import { BREADS } from '../../../../shared/lib/bread'
import { formatMonthDay } from '../../../../shared/lib/date'
import ReviewForm from '../ReviewForm/ReviewForm'
import styles from './ReviewItem.module.css'

interface ReviewItemProps {
  review: BakeryReview
  mine: boolean
  onEdit: (input: ReviewInput) => Promise<void>
  onDelete: () => Promise<void>
}

function ReviewItem({ review, mine, onEdit, onDelete }: ReviewItemProps) {
  const { author, rating, kinds, traits, shopPoints, text, waitMinutes, writtenOn, edited, hidden } = review
  return (
    <EditablePost
      author={author}
      when={formatMonthDay(writtenOn)}
      edited={edited}
      hidden={hidden}
      text={text}
      badge={(
        <span className={styles.rating}>
          <span className={styles.star}><Icon src={starIcon} size={18} /></span>
          <span className="sr-only">별점</span>{rating}
          {waitMinutes !== null && <span className={styles.wait}>{describeWait(waitMinutes)}</span>}
        </span>
      )}
      tags={[...kinds.map((kind) => BREADS[kind].label), ...traits, ...shopPoints.map((point) => SHOP_POINTS[point])]}
      mine={mine}
      othersMenu={(
        <ReportMenu
          label={`${author.nickname} 님의 리뷰 메뉴`}
          target={{ type: 'REVIEW', id: review.reviewId, subject: { author: author.nickname, text } }}
        />
      )}
      deleteTitle="리뷰를 삭제할까요?"
      deleteMessage="별점과 평균 대기시간에서도 빠져요. 삭제한 리뷰는 되돌릴 수 없어요."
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
