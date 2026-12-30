import { useState } from 'react'
import type { CourseComment } from '../../../../features/course/types'
import Button from '../../../../shared/components/Button/Button'
import Composer from '../../../../shared/components/Composer/Composer'
import ConfirmDialog from '../../../../shared/components/ConfirmDialog/ConfirmDialog'
import PostItem from '../../../../shared/components/PostItem/PostItem'
import Tag from '../../../../shared/components/Tag/Tag'

interface CommentItemProps {
  comment: CourseComment
  /** 내가 쓴 댓글이면 고치고 지울 수 있다. */
  mine: boolean
  byCourseAuthor: boolean
  onEdit: (text: string) => Promise<void>
  onDelete: () => Promise<void>
}

function CommentItem({ comment, mine, byCourseAuthor, onEdit, onDelete }: CommentItemProps) {
  const { author, writtenOn, edited, text } = comment
  const [mode, setMode] = useState<'read' | 'edit' | 'delete'>('read')

  async function handleEdit(next: string) {
    await onEdit(next)
    setMode('read')
    return true
  }

  if (mode === 'edit') {
    return (
      <li>
        <Composer
          label="댓글 고치기"
          initialText={text}
          submitLabel="저장"
          onSubmit={handleEdit}
          onCancel={() => setMode('read')}
        />
      </li>
    )
  }

  return (
    <>
      <PostItem
        author={author}
        writtenOn={writtenOn}
        edited={edited}
        text={text}
        badge={byCourseAuthor && <Tag>작성자</Tag>}
        actions={mine && (
          <>
            <Button variant="text" onClick={() => setMode('edit')}>고치기</Button>
            <Button variant="text" onClick={() => setMode('delete')}>지우기</Button>
          </>
        )}
      />
      {mode === 'delete' && (
        <ConfirmDialog
          title="댓글을 지울까요?"
          message="지운 댓글은 되돌릴 수 없어요."
          confirmLabel="지우기"
          onConfirm={onDelete}
          onClose={() => setMode('read')}
        />
      )}
    </>
  )
}

export default CommentItem
