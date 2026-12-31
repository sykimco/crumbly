import { useState } from 'react'
import { useSearchParams } from 'react-router'
import ContentFilters from '../../features/moderation/components/ContentFilters/ContentFilters'
import { useAdminOutlet } from '../../features/moderation/openReports'
import type { ContentRef, ContentType } from '../../features/moderation/types'
import { useContentList } from '../../features/moderation/useContentList'
import PageHeader from '../../shared/components/PageHeader/PageHeader'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import Pagination from '../../shared/components/Pagination/Pagination'
import SearchField from '../../shared/components/SearchField/SearchField'
import styles from './AdminContentsPage.module.css'
import ContentPanel from './components/ContentPanel/ContentPanel'
import ContentTable from './components/ContentTable/ContentTable'

const ARTICLES: ContentType[] = ['POST', 'COURSE']
const KINDS = [
  { label: '전체', types: ARTICLES }, { label: '커뮤니티 글', types: ['POST'] as ContentType[] },
  { label: '코스', types: ['COURSE'] as ContentType[] },
]

/** 다른 관리 화면에서 글 하나를 바로 열 때 쓰는 주소. 예: ?open=POST-12 */
function readOpened(value: string | null): ContentRef | null {
  const [type, id] = value?.split('-') ?? []
  return ARTICLES.includes(type as ContentType) && Number(id) ? { type: type as ContentType, id: Number(id) } : null
}

/** 왼쪽 표에서 고른 글을 오른쪽에서 자세히 보고 숨기거나 되돌린다. */
function AdminContentsPage() {
  const [searchParams] = useSearchParams()
  const { onReportsChanged } = useAdminOutlet()
  const list = useContentList(ARTICLES)
  const [picked, setPicked] = useState(() => readOpened(searchParams.get('open')))
  const shown = picked ?? list.result?.items[0] ?? null

  return (
    <>
      <PageHeader
        title="글·코스"
        description="공개된 커뮤니티 글과 코스를 찾아 확인하고, 부적절하면 숨겨요."
        action={(
          <div className={styles.search}>
            <SearchField label="글과 코스 찾기" placeholder="제목, 내용, 작성자" value={list.query.keyword} onChange={list.setKeyword} />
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
      <div className={styles.columns}>
        <div className={styles.list}>
          {list.result ? (
            <>
              <ContentTable contents={list.result.items} selected={shown} onSelect={setPicked} />
              <Pagination {...list.result} onChange={list.setPage} />
            </>
          ) : <PageStatus failed={list.failed} failedMessage="글을 불러오지 못했어요." />}
        </div>
        {shown && (
          <ContentPanel
            target={shown}
            onChanged={() => {
              list.reload()
              onReportsChanged()
            }}
          />
        )}
      </div>
    </>
  )
}

export default AdminContentsPage
