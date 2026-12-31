import { CONTENT_NAMES, contentKey, describeReason } from '../../../../features/moderation/describe'
import type { ReportGroup } from '../../../../features/moderation/types'
import { formatElapsed } from '../../../../shared/lib/date'
import ReportStatusBadge from '../ReportStatusBadge/ReportStatusBadge'
import styles from './ReportList.module.css'

interface ReportListProps {
  groups: ReportGroup[]
  selected: ReportGroup
  onSelect: (group: ReportGroup) => void
}

function ReportList({ groups, selected, onSelect }: ReportListProps) {
  return (
    <ul className={styles.list} aria-label="신고된 글">
      {groups.map((group) => (
        <li key={contentKey(group)} className={styles.item}>
          <button type="button" className={styles.open} aria-pressed={group === selected} onClick={() => onSelect(group)}>
            <span className={styles.count}>{group.reports.length}<span className={styles.unit}>건</span></span>
            <span className={styles.body}>
              <strong className={styles.title}>{group.content ? group.content.title ?? group.content.text : '작성자가 지운 글'}</strong>
              <span className={styles.meta}>
                {CONTENT_NAMES[group.type].label} · {describeReason(group.topReason)} · {formatElapsed(group.reports[0].createdAt)}
              </span>
            </span>
            <ReportStatusBadge status={group.status} />
          </button>
        </li>
      ))}
    </ul>
  )
}

export default ReportList
