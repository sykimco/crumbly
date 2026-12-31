import type { WaitSummary } from './types'

/** 예: '평균 대기 15분' */
export function describeAverageWait({ averageMinutes }: WaitSummary) {
  return averageMinutes === 0 ? '대기 없음' : `평균 대기 ${averageMinutes}분`
}
