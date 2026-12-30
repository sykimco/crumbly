interface Coordinate {
  id: number
  latitude: number
  longitude: number
}

export interface Cluster<T> {
  latitude: number
  longitude: number
  points: T[]
}

const TILE_SIZE = 256

/**
 * 화면에서 radius(px)보다 가까운 점들을 한 묶음으로 만든다.
 * 지도 위치가 아니라 확대 단계로만 계산하므로, 지도를 옮겨도 묶음이 바뀌지 않는다.
 * aloneId는 다른 점과 묶지 않는다. 목록에서 고른 빵집이 묶음 속에 숨지 않게 하려고 쓴다.
 */
export function clusterPoints<T extends Coordinate>(points: T[], zoom: number, radius: number, aloneId?: number) {
  const groups: { x: number; y: number; points: T[] }[] = []
  const alone: Cluster<T>[] = []

  for (const point of points) {
    if (point.id === aloneId) {
      alone.push(toCluster([point]))
      continue
    }

    const { x, y } = toWorldPixel(point, zoom)
    const near = groups.find((group) => Math.hypot(group.x - x, group.y - y) < radius)
    if (near) near.points.push(point)
    else groups.push({ x, y, points: [point] })
  }

  return [...groups.map((group) => toCluster(group.points)), ...alone]
}

function toCluster<T extends Coordinate>(points: T[]): Cluster<T> {
  const average = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length
  return {
    latitude: average(points.map((point) => point.latitude)),
    longitude: average(points.map((point) => point.longitude)),
    points,
  }
}

/** 웹 지도에서 쓰는 메르카토르 투영(EPSG:3857)의 픽셀 좌표 */
function toWorldPixel({ latitude, longitude }: Coordinate, zoom: number) {
  const size = TILE_SIZE * 2 ** zoom
  const sin = Math.sin((latitude * Math.PI) / 180)
  return {
    x: ((longitude + 180) / 360) * size,
    y: (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * size,
  }
}
