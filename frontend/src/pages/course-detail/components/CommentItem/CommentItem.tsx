import type { CourseComment } from '../../../../features/course/types'
import ReportMenu from '../../../../features/moderation/components/ReportMenu/ReportMenu'
import CommentLikeButton from '../../../../shared/components/CommentLikeButton/CommentLikeButton'
import Composer from '../../../../shared/components/Composer/Composer'
import EditablePost from '../../../../shared/components/EditablePost/EditablePost'
import Tag from '../../../../shared/components/Tag/Tag'
import { formatMonthDay } from '../../../../shared/lib/date'

interface CommentItemProps {
  comment: CourseComment
  mine: boolean
  byCourseAuthor: boolean
  onEdit: (text: string) => Promise<void>
  onDelete: () => Promise<void>
  onLike: () => void
}

function CommentItem({ comment, mine, byCourseAuthor, onEdit, onDelete, onLike }: CommentItemProps) {
  const { author, writtenOn, edited, hidden, text, likeCount, liked } = comment
  return (
    <EditablePost
      id={`comment-${comment.commentId}`}
      author={author}
      when={formatMonthDay(writtenOn)}
      edited={edited}
      hidden={hidden}
      text={text}
      badge={byCourseAuthor && <Tag>작성자</Tag>}
      mine={mine}
      othersMenu={(
        <ReportMenu
          label={`${author.nickname} 님의 댓글 메뉴`}
          target={{ type: 'COURSE_COMMENT', id: comment.commentId, subject: { author: author.nickname, text } }}
        />
      )}
      deleteTitle="댓글을 삭제할까요?"
      deleteMessage="삭제한 댓글은 되돌릴 수 없어요."
      onDelete={onDelete}
      actions={<CommentLikeButton liked={liked} count={likeCount} onClick={onLike} />}
      renderEditor={(close) => (
        <Composer
          compact
          label="댓글 수정"
          initialText={text}
          submitLabel="저장"
          onCancel={close}
          onSubmit={async (next) => {
            await onEdit(next)
            close()
            return true
          }}
        />
      )}
    />
  )
}

export default CommentItem
