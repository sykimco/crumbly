import { useState } from 'react'
import ReportCount from '../../features/moderation/components/ReportCount/ReportCount'
import { getUsers, type UserFilter } from '../../features/user/adminApi'
import MemberCell from '../../features/user/components/MemberCell/MemberCell'
import RestrictionBadge from '../../features/user/components/RestrictionBadge/RestrictionBadge'
import ChipGroup from '../../shared/components/ChipGroup/ChipGroup'
import DataTable from '../../shared/components/DataTable/DataTable'
import PageHeader from '../../shared/components/PageHeader/PageHeader'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import Pagination from '../../shared/components/Pagination/Pagination'
import SearchField from '../../shared/components/SearchField/SearchField'
import { useAsync } from '../../shared/hooks/useAsync'
import { useDebounced } from '../../shared/hooks/useDebounced'
import { formatDate } from '../../shared/lib/date'
import styles from './AdminUsersPage.module.css'

const FILTERS: { value: UserFilter; label: string }[] = [
  { value: 'ALL', label: '전체' }, { value: 'REPORTED', label: '신고 받은 사람' }, { value: 'RESTRICTED', label: '이용 제한 중' },
]
const COLUMNS = [
  { label: '사용자', width: '40%' }, { label: '글·코스', width: '11%' }, { label: '댓글', width: '10%' },
  { label: '리뷰', width: '10%' }, { label: '받은 신고', width: '11%' }, { label: '상태', width: '18%' },
]

function AdminUsersPage() {
  const [filter, setFilter] = useState<UserFilter>('ALL')
  const [keyword, setKeyword] = useState('')
  const [page, setPage] = useState(0)
  const searched = useDebounced(keyword.trim())
  const { data, failed } = useAsync((signal) => getUsers(filter, searched, page, signal), `${filter}/${page}/${searched}`)

  return (
    <>
      <PageHeader
        title="사용자"
        description="닉네임이나 이메일로 찾고, 문제가 이어지면 이용을 제한해요."
        action={(
          <div className={styles.search}>
            <SearchField
              label="사용자 찾기"
              placeholder="닉네임이나 이메일"
              value={keyword}
              onChange={(next) => { setKeyword(next); setPage(0) }}
            />
          </div>
        )}
      />
      <div className={styles.filters}>
        <ChipGroup label="상태" options={FILTERS} selected={filter} onSelect={(next) => { setFilter(next); setPage(0) }} />
      </div>
      {data ? (
        <>
          <DataTable label="사용자" columns={COLUMNS} empty={data.items.length === 0 && '조건에 맞는 사용자가 없어요.'}>
            {data.items.map(({ member, email, joinedAt, articleCount, commentCount, reviewCount, reportCount, restriction }) => (
              <tr key={member.userId}>
                <td><MemberCell member={member} note={[email, `${formatDate(joinedAt)} 가입`].filter(Boolean).join(' · ')} /></td>
                <td>{articleCount}개</td>
                <td>{commentCount}개</td>
                <td>{reviewCount}개</td>
                <td><ReportCount count={reportCount} /></td>
                <td><RestrictionBadge restriction={restriction} /></td>
              </tr>
            ))}
          </DataTable>
          <Pagination {...data} onChange={setPage} />
        </>
      ) : <PageStatus failed={failed} failedMessage="사용자를 불러오지 못했어요." />}
    </>
  )
}

export default AdminUsersPage
