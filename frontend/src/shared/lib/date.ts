/** '2026-12-20' → '12월 20일' */
export function formatMonthDay(date: string) {
  const [, month, day] = date.split('-').map(Number)
  return `${month}월 ${day}일`
}

/** '2026-12-20'이나 '2026-12-20T09:30:00' → '2026년 12월 20일' */
export function formatDate(date: string) {
  return `${date.slice(0, 4)}년 ${formatMonthDay(date.slice(0, 10))}`
}

/** '2026-12-30T18:20:00' → '12월 30일 18:20' */
export function formatDateTime(dateTime: string) {
  return `${formatMonthDay(dateTime.slice(0, 10))} ${dateTime.slice(11, 16)}`
}

/** '방금', '5분 전', '3시간 전'. 하루가 지나면 '12월 29일' */
export function formatElapsed(dateTime: string, now = new Date()) {
  const minutes = Math.floor((now.getTime() - new Date(dateTime).getTime()) / 60_000)
  if (minutes < 1) return '방금'
  if (minutes < 60) return `${minutes}분 전`
  if (minutes < 24 * 60) return `${Math.floor(minutes / 60)}시간 전`
  return formatMonthDay(dateTime.slice(0, 10))
}

/** 사용자의 시간대를 기준으로 한 오늘. 예: '2026-12-30' */
export function today() {
  const now = new Date()
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}
