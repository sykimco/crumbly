import type { CourseComment } from '../../../../features/course/types'
import Composer from '../../../../shared/components/Composer/Composer'
import EditablePost from '../../../../shared/components/EditablePost/EditablePost'
import Tag from '../../../../shared/components/Tag/Tag'

interface CommentItemProps {
  comment: CourseComment
  mine: boolean
  byCourseAuthor: boolean
  onEdit: (text: string) => Promise<void>
  onDelete: () => Promise<void>
}

function CommentItem({ comment, mine, byCourseAuthor, onEdit, onDelete }: CommentItemProps) {
  const { author, writtenOn, edited, text } = comment
  return (
    <EditablePost
      author={author}
      writtenOn={writtenOn}
      edited={edited}
      text={text}
      badge={byCourseAuthor && <Tag>작성자</Tag>}
      mine={mine}
      deleteTitle="댓글을 지울까요?"
      deleteMessage="지운 댓글은 되돌릴 수 없어요."
      onDelete={onDelete}
      renderEditor={(close) => (
        <Composer
          label="수정"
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
