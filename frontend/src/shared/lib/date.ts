/** '2026-12-20' → '12월 20일' */
export function formatMonthDay(date: string) {
  const [, month, day] = date.split('-').map(Number)
  return `${month}월 ${day}일`
}

/** 사용자의 시간대를 기준으로 한 오늘. 예: '2026-12-30' */
export function today() {
  const now = new Date()
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}
