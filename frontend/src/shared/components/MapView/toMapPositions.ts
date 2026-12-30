interface Coordinate {
  latitude: number
  longitude: number
}

const MIN = 16
const MAX = 84

/** 실제 좌표의 상대 위치를 그림 지도 안의 백분율(16~84%)로 바꾼다. */
export function toMapPositions(points: Coordinate[]) {
  const latitudes = points.map((point) => point.latitude)
  const longitudes = points.map((point) => point.longitude)

  return points.map(({ latitude, longitude }) => ({
    x: scale(longitude, longitudes),
    // 위도는 북쪽으로 갈수록 커지고 화면은 아래로 갈수록 커진다.
    y: MIN + MAX - scale(latitude, latitudes),
  }))
}

function scale(value: number, values: number[]) {
  const min = Math.min(...values)
  const range = Math.max(...values) - min
  if (range === 0) return (MIN + MAX) / 2
  return MIN + ((value - min) / range) * (MAX - MIN)
}
