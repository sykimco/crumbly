import { CharacterCount, Placeholder } from '@tiptap/extensions'
import { useEditor, useEditorState, type Editor } from '@tiptap/react'
import { useState } from 'react'
import { shrinkPhoto } from '../../shared/lib/photo'
import { RICH_TEXT } from './components/RichText/extensions'
import { PHOTO_SIDE, usePhotoUpload } from './usePhotoUpload'

export const MAX_LENGTH = 10_000

interface SavedStory {
  /** 서식을 뺀 글 */
  text: string
  /** 서식 있는 글(JSON). 서식 없이 쓴 옛 글이면 null */
  content: string | null
  coverImageId: number | null
}

/** 블로그처럼 쓰는 글의 편집기. 화면이 붙은 뒤에 만들어지므로 처음에는 null이다. */
export function useStoryEditor(initial: Pick<SavedStory, 'text' | 'content'>, placeholder: string) {
  return useEditor({
    // 화면이 붙기 전에 만들면 늦게 그려질 때 Tiptap이 편집기를 먼저 없앤다.
    immediatelyRender: false,
    extensions: [
      ...RICH_TEXT,
      Placeholder.configure({ placeholder }),
      CharacterCount.configure({ limit: MAX_LENGTH }),
    ],
    content: initial.content ? JSON.parse(initial.content) : toDocument(initial.text),
    editorProps: { attributes: { role: 'textbox', 'aria-multiline': 'true', 'aria-label': '글 내용' } },
  })
}

/** 쓰고 있는 글과 대표 사진의 상태. 사진은 고르는 대로 올린다. */
export function useStory(editor: Editor, initialCoverId: number | null) {
  const [coverImageId, setCoverImageId] = useState(initialCoverId)
  const { uploading, failed, upload } = usePhotoUpload()
  const { length, blank, edited } = useEditorState({
    editor,
    selector: ({ editor: current }) => ({
      length: current.state.doc.textContent.length,
      blank: current.getText().trim() === '' && !hasPhoto(current),
      edited: current.can().undo(),
    }),
  })

  return {
    length,
    /** 글자도 사진도 없는지 */
    blank,
    changed: edited || coverImageId !== initialCoverId,
    coverImageId,
    uploading,
    uploadFailed: failed,
    changeCover: async (photo: Blob) => {
      const imageId = await upload(async () => photo)
      if (imageId !== null) setCoverImageId(imageId)
    },
    removeCover: () => setCoverImageId(null),
    /** 고른 순서대로 커서 자리에 넣는다. */
    insertPhotos: async (files: File[]) => {
      for (const file of files) {
        const imageId = await upload(() => shrinkPhoto(file, PHOTO_SIDE))
        if (imageId !== null) {
          editor.chain().focus().insertContent([{ type: 'photo', attrs: { imageId } }, { type: 'paragraph' }]).run()
        }
      }
    },
    /** 저장할 때 서버에 보낼 값 */
    read: () => ({
      text: editor.getText({ blockSeparator: '\n' }).trim(),
      content: JSON.stringify(editor.getJSON()),
      coverImageId,
    }),
  }
}

export type Story = ReturnType<typeof useStory>

function hasPhoto(editor: Editor) {
  let found = false
  editor.state.doc.descendants((node) => { found ||= node.type.name === 'photo' })
  return found
}

/** 서식 없이 쓴 글을 한 줄에 한 문단씩 옮긴다. */
function toDocument(text: string) {
  return {
    type: 'doc',
    content: text.split('\n').map((line) => ({ type: 'paragraph', content: line ? [{ type: 'text', text: line }] : [] })),
  }
}
