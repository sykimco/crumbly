import { useEditorState, type Editor } from '@tiptap/react'
import type { ChangeEvent } from 'react'
import boldIcon from '../../../../assets/icons/bold.svg'
import codeIcon from '../../../../assets/icons/code.svg'
import imageIcon from '../../../../assets/icons/image.svg'
import linkIcon from '../../../../assets/icons/link-text.svg'
import bulletIcon from '../../../../assets/icons/list-bullet.svg'
import numberIcon from '../../../../assets/icons/list-number.svg'
import quoteIcon from '../../../../assets/icons/quote.svg'
import strikeIcon from '../../../../assets/icons/strike.svg'
import underlineIcon from '../../../../assets/icons/underline.svg'
import Icon from '../../../../shared/components/Icon/Icon'
import styles from './EditorToolbar.module.css'

const MARKS = [
  { name: 'bold', label: '굵게', icon: boldIcon },
  { name: 'underline', label: '밑줄', icon: underlineIcon },
  { name: 'strike', label: '취소선', icon: strikeIcon },
  { name: 'code', label: '코드', icon: codeIcon },
] as const

const BLOCKS = [
  { name: 'bulletList', label: '글머리 목록', icon: bulletIcon, run: (editor: Editor) => editor.chain().focus().toggleBulletList().run() },
  { name: 'orderedList', label: '번호 목록', icon: numberIcon, run: (editor: Editor) => editor.chain().focus().toggleOrderedList().run() },
  { name: 'blockquote', label: '인용', icon: quoteIcon, run: (editor: Editor) => editor.chain().focus().toggleBlockquote().run() },
]

const HEADINGS = [1, 2, 3] as const

interface EditorToolbarProps {
  editor: Editor
  onLink: () => void
  onPhotos: (files: File[]) => void
}

/** 사진을 넣고, 고른 글자의 모양을 바꾸는 버튼들 */
function EditorToolbar({ editor, onLink, onPhotos }: EditorToolbarProps) {
  const active = useEditorState({
    editor,
    selector: ({ editor: current }) => ({
      names: [...MARKS, ...BLOCKS].map(({ name }) => name as string).concat('link', 'photo').filter((name) => current.isActive(name)),
      heading: HEADINGS.find((level) => current.isActive('heading', { level })),
    }),
  })
  const isActive = (name: string) => active.names.includes(name)

  function handleLink() {
    if (isActive('link')) editor.chain().focus().extendMarkRange('link').unsetLink().run()
    else onLink()
  }

  function handlePhotos(event: ChangeEvent<HTMLInputElement>) {
    onPhotos([...event.target.files ?? []])
    event.target.value = ''
  }

  return (
    <div className={styles.toolbar} role="group" aria-label="글 꾸미기">
      <label className={styles.photo}>
        <Icon src={imageIcon} />사진
        <input type="file" accept="image/*" multiple className="sr-only" aria-label="본문에 사진 넣기" onChange={handlePhotos} />
      </label>
      {isActive('photo') && (
        <button type="button" className={styles.tool} onClick={() => editor.chain().focus().deleteSelection().run()}>사진 빼기</button>
      )}
      {MARKS.map(({ name, label, icon }) => (
        <ToolButton key={name} label={label} icon={icon} active={isActive(name)} onClick={() => editor.chain().focus().toggleMark(name).run()} />
      ))}
      <ToolButton label="글자에 링크 걸기" icon={linkIcon} active={isActive('link')} onClick={handleLink} />
      {BLOCKS.map(({ name, label, icon, run }) => (
        <ToolButton key={name} label={label} icon={icon} active={isActive(name)} onClick={() => run(editor)} />
      ))}
      {HEADINGS.map((level) => (
        <ToolButton
          key={level}
          label={`제목${level}`}
          active={active.heading === level}
          onClick={() => editor.chain().focus().toggleHeading({ level }).run()}
        />
      ))}
    </div>
  )
}

interface ToolButtonProps {
  label: string
  icon?: string
  active: boolean
  onClick: () => void
}

function ToolButton({ label, icon, active, onClick }: ToolButtonProps) {
  return (
    <button type="button" className={styles.tool} title={label} aria-label={label} aria-pressed={active} onClick={onClick}>
      {icon ? <Icon src={icon} /> : label}
    </button>
  )
}

export default EditorToolbar
