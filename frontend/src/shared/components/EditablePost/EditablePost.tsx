import { useState, type ComponentProps, type ReactNode } from 'react'
import Button from '../Button/Button'
import ConfirmDialog from '../ConfirmDialog/ConfirmDialog'
import PostItem from '../PostItem/PostItem'

interface EditablePostProps extends Omit<ComponentProps<typeof PostItem>, 'actions'> {
  /** 내가 쓴 글이면 고치고 지울 수 있다. */
  mine: boolean
  /** 고치는 칸. 다 고쳤거나 취소하면 close를 부른다. */
  renderEditor: (close: () => void) => ReactNode
  deleteTitle: string
  deleteMessage: string
  onDelete: () => Promise<void>
}

/** 내가 쓴 것이면 그 자리에서 고치고 지울 수 있는 댓글이나 리뷰 */
function EditablePost({ mine, renderEditor, deleteTitle, deleteMessage, onDelete, ...post }: EditablePostProps) {
  const [mode, setMode] = useState<'read' | 'edit' | 'delete'>('read')
  const close = () => setMode('read')

  if (mode === 'edit') return <li>{renderEditor(close)}</li>

  return (
    <>
      <PostItem
        {...post}
        actions={mine && (
          <>
            <Button variant="text" onClick={() => setMode('edit')}>수정</Button>
            <Button variant="text" onClick={() => setMode('delete')}>삭제</Button>
          </>
        )}
      />
      {mode === 'delete' && (
        <ConfirmDialog
          title={deleteTitle}
          message={deleteMessage}
          confirmLabel="지우기"
          onConfirm={onDelete}
          onClose={close}
        />
      )}
    </>
  )
}

export default EditablePost
