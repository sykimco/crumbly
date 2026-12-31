import { EditorContent, useEditor } from '@tiptap/react'
import { RICH_TEXT } from './extensions'
import styles from './richText.module.css'

/** 편집기가 만든 글(JSON)을 서식대로 보여준다. */
function RichText({ content }: { content: string }) {
  const editor = useEditor({
    immediatelyRender: false,
    editable: false,
    extensions: RICH_TEXT,
    content: JSON.parse(content),
  }, [content])
  return <EditorContent editor={editor} className={styles.richText} />
}

export default RichText
