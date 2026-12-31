import MoreMenu from '../../../../shared/components/MoreMenu/MoreMenu'
import { useReporting, type ReportTarget } from '../../report'

interface ReportMenuProps {
  /** 화면 낭독기가 읽을 이름. 예: "도윤 님의 댓글 메뉴" */
  label: string
  target: ReportTarget
}

/** 다른 사람이 쓴 글의 ⋯ 메뉴 */
function ReportMenu({ label, target }: ReportMenuProps) {
  const { isReported, open } = useReporting()
  const reported = isReported(target)
  return (
    <MoreMenu
      label={label}
      items={[{ label: reported ? '신고했어요' : '신고하기', disabled: reported, onSelect: () => open(target) }]}
    />
  )
}

export default ReportMenu
