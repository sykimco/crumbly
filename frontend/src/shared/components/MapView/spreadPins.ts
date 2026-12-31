import { toWorldPixel } from './clusterPoints'

const MAX_ROUNDS = 100

/**
 * 겹치는 동그란 핀을 서로 반씩 밀어내, 핀마다 화면에서 얼마나 옮길지(px)를 구한다.
 * 겹치지 않는 핀은 제자리에 있으므로, 지도를 확대할수록 모든 핀이 실제 위치로 돌아간다.
 */
export function spreadPins(points: { latitude: number; longitude: number }[], zoom: number, size: number) {
  const origins = points.map((point) => toWorldPixel(point, zoom))
  const moved = origins.map(({ x, y }) => ({ x, y }))

  for (let round = 0; round < MAX_ROUNDS; round++) {
    let overlapped = false
    for (let i = 0; i < moved.length; i++) {
      for (let j = i + 1; j < moved.length; j++) {
        const [a, b] = [moved[i], moved[j]]
        const distance = Math.hypot(a.x - b.x, a.y - b.y)
        // 자리가 똑같으면 밀어낼 방향이 없으므로 그대로 둔다. 1px 안쪽으로 닿은 것도 눈에 띄지 않는다.
        if (distance === 0 || size - distance <= 1) continue
        overlapped = true
        const push = (size - distance) / 2 / distance
        const [dx, dy] = [(a.x - b.x) * push, (a.y - b.y) * push]
        moved[i] = { x: a.x + dx, y: a.y + dy }
        moved[j] = { x: b.x - dx, y: b.y - dy }
      }
    }
    if (!overlapped) break
  }

  return moved.map(({ x, y }, index) => ({ x: Math.round(x - origins[index].x), y: Math.round(y - origins[index].y) }))
}
