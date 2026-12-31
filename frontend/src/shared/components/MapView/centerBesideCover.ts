interface Box {
  left: number
  top: number
  right: number
  bottom: number
}

interface Coordinate {
  latitude: number
  longitude: number
}

interface Bounds {
  south: () => number
  west: () => number
  north: () => number
  east: () => number
}

/** 핀과 그 아래 이름이 들어갈 여백 */
const MARGIN = 70

/**
 * 카드에 가려진 점이 남은 자리의 가운데에 오도록 지도의 새 중심을 구한다. 이미 잘 보이면 null
 * 카드는 PC에서 지도 왼쪽에, 휴대폰에서 아래쪽에 놓인다. 한 화면 안에서는 위도도 고르게 늘어난다고 본다.
 */
export function centerBesideCover(point: Coordinate, map: Box, cover: Box, bounds: Bounds): Coordinate | null {
  const [width, height] = [map.right - map.left, map.bottom - map.top]
  const besideLeft = cover.right < map.right - MARGIN * 2
  const free = {
    left: besideLeft ? Math.max(0, cover.right - map.left) : 0,
    top: 0,
    right: width,
    bottom: besideLeft ? height : Math.min(height, Math.max(0, cover.top - map.top)),
  }
  const degreesPerX = (bounds.east() - bounds.west()) / width
  const degreesPerY = (bounds.north() - bounds.south()) / height
  const x = (point.longitude - bounds.west()) / degreesPerX
  const y = (bounds.north() - point.latitude) / degreesPerY

  const margin = Math.min(MARGIN, (free.right - free.left) / 3, (free.bottom - free.top) / 3)
  if (x > free.left + margin && x < free.right - margin && y > free.top + margin && y < free.bottom - margin) return null

  return {
    longitude: point.longitude + (width / 2 - (free.left + free.right) / 2) * degreesPerX,
    latitude: point.latitude - (height / 2 - (free.top + free.bottom) / 2) * degreesPerY,
  }
}
