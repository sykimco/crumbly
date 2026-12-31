const QUALITY = 0.85

/**
 * 고른 사진을 올리기 좋은 크기의 JPEG로 바꾼다. 다시 그리면서 촬영 위치 같은 정보도 지워진다.
 * 브라우저가 열 수 없는 형식이면 예외를 던진다.
 */
export async function shrinkPhoto(file: Blob, maxSide: number): Promise<Blob> {
  const image = await createImageBitmap(file)
  const scale = Math.min(1, maxSide / Math.max(image.width, image.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(image.width * scale))
  canvas.height = Math.max(1, Math.round(image.height * scale))

  const context = canvas.getContext('2d')
  if (!context) throw new Error('사진을 그릴 수 없습니다.')
  // JPEG에는 투명한 부분이 없어서, 칠해 두지 않으면 검게 나온다.
  context.fillStyle = '#ffffff'
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.drawImage(image, 0, 0, canvas.width, canvas.height)
  image.close()

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('사진을 바꾸지 못했습니다.')), 'image/jpeg', QUALITY)
  })
}
