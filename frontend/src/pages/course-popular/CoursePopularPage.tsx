import { useState } from 'react'
import { useSession } from '../../features/auth/session'
import { getPublicCourses } from '../../features/course/api'
import CourseGrid from '../../features/course/components/CourseGrid/CourseGrid'
import PageHeader from '../../shared/components/PageHeader/PageHeader'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import SortButtons from '../../shared/components/SortButtons/SortButtons'
import { useAsync } from '../../shared/hooks/useAsync'
import RankRow from './components/RankRow/RankRow'
import styles from './CoursePopularPage.module.css'

type Sort = 'likeCount' | 'viewCount'

const SORTS: { value: Sort; label: string }[] = [
  { value: 'likeCount', label: '좋아요 많은 순' },
  { value: 'viewCount', label: '많이 본 순' },
]

/** 위에 크게 보여줄 코스 수 */
const TOP_COUNT = 3

function CoursePopularPage() {
  const { profile } = useSession()
  const { data: courses, failed } = useAsync(getPublicCourses, String(profile?.id))
  const [sort, setSort] = useState<Sort>('likeCount')

  if (!courses) return <PageStatus failed={failed} failedMessage="코스를 불러오지 못했어요." />

  const ranked = courses.toSorted((a, b) => b[sort] - a[sort])

  return (
    <div className="container">
      <PageHeader eyebrow="코스" title="인기 코스" description="다른 사람들이 많이 좋아하고 많이 본 코스예요." />
      <div className={styles.sort}><SortButtons options={SORTS} selected={sort} onSelect={setSort} /></div>
      <CourseGrid ranked courses={ranked.slice(0, TOP_COUNT)} />
      <ul className={styles.rest}>
        {ranked.slice(TOP_COUNT).map((course, index) => (
          <RankRow key={course.courseId} course={course} rank={TOP_COUNT + index + 1} />
        ))}
      </ul>
    </div>
  )
}

export default CoursePopularPage
