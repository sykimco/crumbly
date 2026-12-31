import { Link } from 'react-router'
import ContentStateBadge from '../../../../features/moderation/components/ContentStateBadge/ContentStateBadge'
import HideButton from '../../../../features/moderation/components/HideButton/HideButton'
import ReportCount from '../../../../features/moderation/components/ReportCount/ReportCount'
import { contentKey, contentPath, CONTENT_NAMES } from '../../../../features/moderation/describe'
import { useAdminOutlet } from '../../../../features/moderation/openReports'
import type { Content } from '../../../../features/moderation/types'
import DataTable from '../../../../shared/components/DataTable/DataTable'
import { formatMonthDay } from '../../../../shared/lib/date'
import styles from './ActivityTable.module.css'

const COLUMNS = [
  { label: '종류', width: '13%' }, { label: '내용', width: '42%' }, { label: '날짜', width: '13%' },
  { label: '신고', width: '8%' }, { label: '상태', width: '10%' }, { hiddenLabel: '숨기기와 복구', width: '14%' },
]

interface ActivityTableProps {
  activity: Content[]
  onChanged: () => void
}

function ActivityTable({ activity, onChanged }: ActivityTableProps) {
  const { onReportsChanged } = useAdminOutlet()
  return (
    <DataTable label="활동 내역" columns={COLUMNS} empty={activity.length === 0 && '아직 쓴 글이 없어요.'}>
      {activity.map((content) => {
        const article = content.type === 'POST' || content.type === 'COURSE'
        return (
          <tr key={contentKey(content)}>
            <td className="muted">{CONTENT_NAMES[content.type].label}</td>
            <td>
              <Link
                to={article ? `/admin/contents?open=${content.type}-${content.id}` : contentPath(content)}
                target={article ? undefined : '_blank'}
                className={styles.text}
              >
                {content.title ?? content.text}
              </Link>
              {content.parent && <span className={styles.parent}>{content.parent.title}</span>}
            </td>
            <td className="muted">{formatMonthDay(content.createdAt.slice(0, 10))}</td>
            <td><ReportCount count={content.reportCount} /></td>
            <td><ContentStateBadge hidden={content.hidden} /></td>
            <td>
              <HideButton
                content={content}
                onChanged={() => {
                  onChanged()
                  onReportsChanged()
                }}
              />
            </td>
          </tr>
        )
      })}
    </DataTable>
  )
}

export default ActivityTable
