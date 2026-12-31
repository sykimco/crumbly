import { http } from './http'

/** 커뮤니티 글이나 코스에 넣을 사진을 먼저 올리고 번호를 받는다. */
export async function uploadImage(photo: Blob): Promise<number> {
  const { data } = await http.post<{ imageId: number }>('/api/images', photo, { headers: { 'Content-Type': 'image/jpeg' } })
  return data.imageId
}

export function imageUrl(imageId: number) {
  return `/api/images/${imageId}`
}

/** 대표 사진의 주소. 사진이 없으면 null */
export function coverUrl(imageId: number | null) {
  return imageId ? imageUrl(imageId) : null
}
