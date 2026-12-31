import StarterKit from '@tiptap/starter-kit'
import { Photo } from './photo'

/** 글을 쓸 때와 읽을 때 함께 쓰는 서식. 여기에 없는 서식과 http가 아닌 링크는 그리지 않는다. */
export const RICH_TEXT = [
  StarterKit.configure({
    heading: { levels: [1, 2, 3] },
    link: { openOnClick: false, protocols: ['http', 'https'] },
  }),
  Photo,
]
