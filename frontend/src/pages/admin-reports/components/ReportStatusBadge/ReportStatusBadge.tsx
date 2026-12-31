import type { ReportStatus } from '../../../../features/moderation/types'
import Badge from '../../../../shared/components/Badge/Badge'

const LOOKS = {
  RECEIVED: { tone: 'alert', label: '접수' },
  CHECKING: { tone: 'wash', label: '확인 중' },
  DISMISSED: { tone: 'soft', label: '문제 없음' },
  HIDDEN: { tone: 'dark', label: '숨김 처리' },
} as const

function ReportStatusBadge({ status }: { status: ReportStatus }) {
  const { tone, label } = LOOKS[status]
  return <Badge tone={tone}>{label}</Badge>
}

export default ReportStatusBadge
