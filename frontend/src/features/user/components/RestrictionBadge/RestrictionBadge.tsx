import Badge from '../../../../shared/components/Badge/Badge'
import { formatMonthDay } from '../../../../shared/lib/date'
import type { Restriction } from '../../adminApi'

function RestrictionBadge({ restriction }: { restriction: Restriction | null }) {
  if (!restriction) return <Badge>정상</Badge>
  return <Badge tone="dark">{restriction.until ? `${formatMonthDay(restriction.until.slice(0, 10))}까지 제한` : '이용 제한 중'}</Badge>
}

export default RestrictionBadge
