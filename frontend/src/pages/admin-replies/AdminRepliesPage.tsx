import { Link } from 'react-router'
import ContentFilters from '../../features/moderation/components/ContentFilters/ContentFilters'
import ContentStateBadge from '../../features/moderation/components/ContentStateBadge/ContentStateBadge'
import HideButton from '../../features/moderation/components/HideButton/HideButton'
import ReportCount from '../../features/moderation/components/ReportCount/ReportCount'
import { contentKey, contentPath, CONTENT_NAMES } from '../../features/moderation/describe'
import { useAdminOutlet } from '../../features/moderation/openReports'
import type { ContentType } from '../../features/moderation/types'
import { useContentList } from '../../features/moderation/useContentList'
import DataTable from '../../shared/components/DataTable/DataTable'
import PageHeader from '../../shared/components/PageHeader/PageHeader'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import Pagination from '../../shared/components/Pagination/Pagination'
import SearchField from '../../shared/components/SearchField/SearchField'
import { formatMonthDay } from '../../shared/lib/date'
import styles from './AdminRepliesPage.module.css'

const COMMENTS: ContentType[] = ['POST_COMMENT', 'COURSE_COMMENT']
const REPLIES: ContentType[] = [...COMMENTS, 'REVIEW']
const KINDS = [
  { label: '전체', types: REPLIES }, { label: '댓글', types: COMMENTS }, { label: '리뷰', types: ['REVIEW'] as ContentType[] },
]
const COLUMNS = [
  { label: '종류', width: '7%' }, { label: '내용', width: '42%' }, { label: '작성자', width: '13%' }, { label: '작성일', width: '11%' },
  { label: '신고', width: '6%' }, { label: '상태', width: '9%' }, { hiddenLabel: '숨기기와 복구', width: '12%' },
]
const PARENTS = { POST: '글', COURSE: '코스', BAKERY: '빵집' }

/** 짧은 글이라 목록에서 전부 읽고 바로 처리한다. */
function AdminRepliesPage() {
  const { onReportsChanged } = useAdminOutlet()
  const list = useContentList(REPLIES)

  return (
    <>
      <PageHeader
        title="댓글·리뷰"
        description="짧은 글이라 목록에서 전부 읽고 숨기거나 복구해요."
        action={(
          <div className={styles.search}>
            <SearchField label="댓글과 리뷰 찾기" placeholder="내용, 작성자, 빵집 이름" value={list.query.keyword} onChange={list.setKeyword} />
          </div>
        )}
      />
      <ContentFilters
        kinds={KINDS}
        types={list.query.types}
        onTypesChange={list.setTypes}
        state={list.query.state}
        onStateChange={list.setState}
      />
      {list.result ? (
        <>
          <DataTable label="댓글과 리뷰" columns={COLUMNS} empty={list.result.items.length === 0 && '조건에 맞는 글이 없어요.'}>
            {list.result.items.map((content) => (
              <tr key={contentKey(content)}>
                <td className="muted">{CONTENT_NAMES[content.type].label}</td>
                <td>
                  <p className={styles.text}>{content.rating !== null && <strong>{content.rating}점 · </strong>}{content.text}</p>
                  {content.parent && (
                    <Link to={contentPath(content)} target="_blank" className={styles.parent}>
                      {PARENTS[content.parent.type]} · {content.parent.title}
                    </Link>
                  )}
                </td>
                <td><Link to={`/admin/users/${content.author.userId}`} className={styles.author}>{content.author.nickname}</Link></td>
                <td className={`muted ${styles.date}`}>{formatMonthDay(content.createdAt.slice(0, 10))}</td>
                <td><ReportCount count={content.reportCount} /></td>
                <td><ContentStateBadge hidden={content.hidden} /></td>
                <td>
                  <HideButton
                    content={content}
                    onChanged={() => {
                      list.reload()
                      onReportsChanged()
                    }}
                  />
                </td>
              </tr>
            ))}
          </DataTable>
          <Pagination {...list.result} onChange={list.setPage} />
        </>
      ) : <PageStatus failed={list.failed} failedMessage="댓글과 리뷰를 불러오지 못했어요." />}
    </>
  )
}

export default AdminRepliesPage
