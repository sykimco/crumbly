import { useState, type ComponentProps, type ReactNode } from 'react'
import ConfirmDialog from '../ConfirmDialog/ConfirmDialog'
import MoreMenu from '../MoreMenu/MoreMenu'
import PostItem from '../PostItem/PostItem'

interface EditablePostProps extends Omit<ComponentProps<typeof PostItem>, 'menu' | 'editor'> {
  /** 내가 쓴 글이면 고치고 지울 수 있다. */
  mine: boolean
  /** 다른 사람이 쓴 글의 메뉴. 예: 신고하기 */
  othersMenu?: ReactNode
  /** 고치는 칸. 다 고쳤거나 취소하면 close를 부른다. */
  renderEditor: (close: () => void) => ReactNode
  deleteTitle: string
  deleteMessage: string
  onDelete: () => Promise<void>
}

/** 내가 쓴 것이면 그 자리에서 고치고 지울 수 있는 댓글이나 리뷰 */
function EditablePost({ mine, othersMenu, renderEditor, deleteTitle, deleteMessage, onDelete, ...post }: EditablePostProps) {
  const [mode, setMode] = useState<'read' | 'edit' | 'delete'>('read')
  const close = () => setMode('read')

  return (
    <>
      <PostItem
        {...post}
        editor={mode === 'edit' ? renderEditor(close) : undefined}
        menu={mine ? (
          <MoreMenu
            label="내가 쓴 글 메뉴"
            items={[
              { label: '수정', onSelect: () => setMode('edit') },
              { label: '삭제', danger: true, onSelect: () => setMode('delete') },
            ]}
          />
        ) : othersMenu}
      />
      {mode === 'delete' && (
        <ConfirmDialog
          title={deleteTitle}
          message={deleteMessage}
          confirmLabel="삭제"
          onConfirm={onDelete}
          onClose={close}
        />
      )}
    </>
  )
}

export default EditablePost
