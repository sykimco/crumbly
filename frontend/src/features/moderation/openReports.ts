import { useOutletContext } from 'react-router'
import { useAsync } from '../../shared/hooks/useAsync'
import { getOpenReportCount } from './adminApi'

/** 처리할 신고 수. 받지 못하면 0으로 보고 숫자를 감춘다. */
export function useOpenReports() {
  const { data, setData } = useAsync(getOpenReportCount)
  return { count: data ?? 0, reload: () => { getOpenReportCount().then(setData, () => {}) } }
}

/** 관리 화면이 신고를 처리한 뒤 메뉴의 숫자를 다시 받게 한다. AdminLayout이 넣어 준다. */
export interface AdminOutlet {
  onReportsChanged: () => void
}

export function useAdminOutlet() {
  return useOutletContext<AdminOutlet>()
}
