import ContentStateBadge from '../../../../features/moderation/components/ContentStateBadge/ContentStateBadge'
import ReportCount from '../../../../features/moderation/components/ReportCount/ReportCount'
import { contentKey } from '../../../../features/moderation/describe'
import type { Content, ContentRef } from '../../../../features/moderation/types'
import DataTable from '../../../../shared/components/DataTable/DataTable'
import { formatMonthDay } from '../../../../shared/lib/date'
import styles from './ContentTable.module.css'

const COLUMNS = [
  { label: '종류', width: '9%' }, { label: '제목과 내용', width: '45%' }, { label: '작성자', width: '16%' },
  { label: '작성일', width: '12%' }, { label: '신고', width: '7%' }, { label: '상태', width: '11%' },
]

interface ContentTableProps {
  contents: Content[]
  selected: ContentRef | null
  onSelect: (ref: ContentRef) => void
}

function ContentTable({ contents, selected, onSelect }: ContentTableProps) {
  return (
    <DataTable label="글과 코스" columns={COLUMNS} empty={contents.length === 0 && '조건에 맞는 글이 없어요.'}>
      {contents.map((content) => (
        <tr key={contentKey(content)} aria-current={selected !== null && contentKey(content) === contentKey(selected)}>
          <td className="muted">{content.type === 'POST' ? '글' : '코스'}</td>
          <td>
            <button type="button" className={styles.open} onClick={() => onSelect({ type: content.type, id: content.id })}>
              <strong className={styles.title}>{content.title}</strong>
              <span className={styles.text}>{content.text}</span>
            </button>
          </td>
          <td>{content.author.nickname}</td>
          <td className={`muted ${styles.date}`}>{formatMonthDay(content.createdAt.slice(0, 10))}</td>
          <td><ReportCount count={content.reportCount} /></td>
          <td><ContentStateBadge hidden={content.hidden} /></td>
        </tr>
      ))}
    </DataTable>
  )
}

export default ContentTable
