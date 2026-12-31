import { EditorContent, type Editor } from '@tiptap/react'
import { useState, type ClipboardEvent, type DragEvent } from 'react'
import type { Story } from '../../useStoryEditor'
import EditorToolbar from '../EditorToolbar/EditorToolbar'
import LinkForm from '../LinkForm/LinkForm'
import richTextStyles from '../RichText/richText.module.css'
import styles from './StoryField.module.css'

/** 꾸미기 도구와 본문을 쓰는 곳. 사진을 붙여넣거나 끌어다 놓을 수 있다. */
function StoryField({ editor, story }: { editor: Editor; story: Story }) {
  const [linking, setLinking] = useState(false)

  function handleLink(href: string) {
    setLinking(false)
    const chain = editor.chain().focus()
    if (editor.state.selection.empty) chain.insertContent({ type: 'text', text: href, marks: [{ type: 'link', attrs: { href } }] }).run()
    else chain.setLink({ href }).run()
  }

  function takePhotos(event: ClipboardEvent | DragEvent, data: DataTransfer) {
    const files = [...data.files].filter((file) => file.type.startsWith('image/'))
    if (files.length === 0) return
    // 편집기가 같은 사진을 한 번 더 처리하지 않게 한다.
    event.preventDefault()
    event.stopPropagation()
    void story.insertPhotos(files)
  }

  function handleDrop(event: DragEvent) {
    // 이미 넣은 사진을 옮기는 것은 편집기가 한다. 그때는 HTML이 함께 온다.
    if (!event.dataTransfer.types.includes('text/html')) takePhotos(event, event.dataTransfer)
  }

  return (
    <div>
      <div className={styles.tools}>
        <EditorToolbar editor={editor} onLink={() => setLinking(true)} onPhotos={story.insertPhotos} />
        {linking && <LinkForm submitLabel="글자에 걸기" onSubmit={handleLink} onCancel={() => setLinking(false)} />}
        {story.uploadFailed && (
          <p className={`error-text ${styles.error}`} role="alert">올리지 못한 사진이 있어요. JPG나 PNG 사진인지 확인하고 다시 넣어주세요.</p>
        )}
      </div>
      <EditorContent
        editor={editor}
        className={`${styles.editor} ${richTextStyles.richText}`}
        onPasteCapture={(event) => takePhotos(event, event.clipboardData)}
        onDropCapture={handleDrop}
      />
    </div>
  )
}

export default StoryField
