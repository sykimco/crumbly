import { Node } from '@tiptap/react'
import { imageUrl } from '../../../../shared/api/images'

/**
 * 본문에 넣는 사진. 주소가 아니라 우리 서버에 올린 사진의 번호만 담아서,
 * 다른 사이트의 그림이나 이상한 주소가 글에 들어오지 못한다.
 */
export const Photo = Node.create({
  name: 'photo',
  group: 'block',
  atom: true,
  draggable: true,

  addAttributes() {
    return {
      imageId: { default: null, parseHTML: (element) => Number(element.dataset.imageId) || null, renderHTML: () => ({}) },
    }
  },

  parseHTML() {
    return [{ tag: 'img[data-image-id]' }]
  },

  renderHTML({ node }) {
    const imageId = Number(node.attrs.imageId)
    return ['img', { src: imageUrl(imageId), 'data-image-id': imageId, alt: '글에 넣은 사진' }]
  },
})
