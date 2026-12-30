import { useState } from 'react'
import { useSession } from '../../features/auth/session'
import { getPublicCourses } from '../../features/course/api'
import type { CourseFilter as Filter } from '../../features/course/types'
import Button from '../../shared/components/Button/Button'
import EmptyState from '../../shared/components/EmptyState/EmptyState'
import PageHeader from '../../shared/components/PageHeader/PageHeader'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import ResultCount from '../../shared/components/ResultCount/ResultCount'
import SortButtons from '../../shared/components/SortButtons/SortButtons'
import { useAsync } from '../../shared/hooks/useAsync'
import CourseFilter from './components/CourseFilter/CourseFilter'
import CourseListItem from './components/CourseListItem/CourseListItem'
import styles from './CourseListPage.module.css'

type Sort = 'recent' | 'popular'

const SORTS: { value: Sort; label: string }[] = [
  { value: 'recent', label: '최신순' },
  { value: 'popular', label: '인기순' },
]

function CourseListPage() {
  const { profile } = useSession()
  const [filter, setFilter] = useState<Filter>({})
  const [sort, setSort] = useState<Sort>('recent')
  const { data: courses, failed } = useAsync(
    (signal) => getPublicCourses(filter, signal), `${profile?.id}/${filter.district}/${filter.transport}`)

  // 서버가 최신순으로 전부 주므로, 인기순은 받은 목록의 순서만 바꾼다.
  const visible = sort === 'popular' ? courses?.toSorted((a, b) => b.likeCount - a.likeCount) : courses

  return (
    <div className={`container ${styles.page}`}>
      <PageHeader eyebrow="코스" title={`# ${filter.district || '대전 전체'}`} />
      <div className={styles.columns}>
        <section className={styles.results} aria-label="코스 목록">
          <div className={styles.toolbar}>
            {visible ? <ResultCount count={visible.length} /> : <span />}
            <SortButtons options={SORTS} selected={sort} onSelect={setSort} />
          </div>
          {!visible && <PageStatus failed={failed} failedMessage="코스를 불러오지 못했어요." />}
          <ul>{visible?.map((course) => <CourseListItem key={course.courseId} course={course} />)}</ul>
          {visible?.length === 0 && (
            <div className={styles.empty}>
              <EmptyState
                message="조건에 맞는 코스가 아직 없어요."
                action={<Button variant="secondary" onClick={() => setFilter({})}>전체 코스 보기</Button>}
              />
            </div>
          )}
        </section>
        <CourseFilter filter={filter} onChange={setFilter} />
      </div>
    </div>
  )
}

export default CourseListPage
