import { useState } from 'react'
import { uploadImage } from '../../shared/api/images'

/** 대표 사진과 본문 사진의 긴 변(px) */
export const PHOTO_SIDE = 1600

/** 사진을 올리는 중인지, 실패했는지를 함께 알려준다. */
export function usePhotoUpload() {
  const [uploading, setUploading] = useState(0)
  const [failed, setFailed] = useState(false)

  /** 올린 사진의 번호. 실패하면 null */
  async function upload(prepare: () => Promise<Blob>) {
    setUploading((count) => count + 1)
    setFailed(false)
    try {
      return await uploadImage(await prepare())
    } catch {
      setFailed(true)
      return null
    } finally {
      setUploading((count) => count - 1)
    }
  }

  return { uploading: uploading > 0, failed, upload }
}
