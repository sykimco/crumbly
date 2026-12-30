import { estimateCourse } from '../../features/course/api'
import type { Transport } from '../../features/course/types'
import { useAsync } from '../../shared/hooks/useAsync'
import type { DraftStop } from './useCourseDraft'

/** 빵집이나 이동수단을 바꿀 때마다 예상 시간을 다시 구한다. 담은 빵집이 없으면 null */
export function useEstimate(transport: Transport, stops: DraftStop[]) {
  const input = stops.map(({ bakeryId, transportToNext }) => ({ bakeryId, transportToNext }))
  const { data } = useAsync(
    async (signal) => input.length > 0 ? estimateCourse(transport, input, signal) : null,
    JSON.stringify([transport, input]),
  )
  return data
}
