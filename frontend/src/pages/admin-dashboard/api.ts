import { http } from '../../shared/api/http'

export interface Day {
  date: string
  posts: number
  courses: number
  reports: number
}

export interface Dashboard {
  /** 오늘까지 2주. 마지막이 오늘이다. */
  days: Day[]
  openBakeries: number
  /** 처리할 신고가 온 글의 수 */
  openReports: number
  /** 같은 가게로 보이는 빵집의 짝 */
  duplicatePairs: number
  /** 이름, 주소, 좌표가 온전하지 않아 저장하지 못한 빵집 */
  unsavedBakeries: number
}

export async function getDashboard(signal?: AbortSignal): Promise<Dashboard> {
  const { data } = await http.get<Dashboard>('/api/admin/dashboard', { signal })
  return data
}
