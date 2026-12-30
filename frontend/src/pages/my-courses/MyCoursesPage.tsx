import { useState } from 'react'
import { useSearchParams } from 'react-router'
import plusIcon from '../../assets/icons/plus.svg'
import { deleteCourse, getMyCourses, setPublic } from '../../features/course/api'
import type { Course } from '../../features/course/types'
import ButtonLink from '../../shared/components/Button/ButtonLink'
import ConfirmDialog from '../../shared/components/ConfirmDialog/ConfirmDialog'
import EmptyState from '../../shared/components/EmptyState/EmptyState'
import Icon from '../../shared/components/Icon/Icon'
import PageHeader from '../../shared/components/PageHeader/PageHeader'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import Tabs from '../../shared/components/Tabs/Tabs'
import { useAsync } from '../../shared/hooks/useAsync'
import PlanRow from './components/PlanRow/PlanRow'
import VisitedRow from './components/VisitedRow/VisitedRow'
import styles from './MyCoursesPage.module.css'

type Tab = 'plan' | 'visited'

function MyCoursesPage() {
  // 위쪽 메뉴에서 "다녀온 코스"로 바로 들어올 수 있게 고른 탭을 주소에 둔다.
  const [params, setParams] = useSearchParams()
  const tab: Tab = params.get('tab') === 'visited' ? 'visited' : 'plan'
  const { data: courses, failed, setData } = useAsync(getMyCourses)
  const [saveFailed, setSaveFailed] = useState(false)
  /** 지울지 묻고 있는 코스 */
  const [deleting, setDeleting] = useState<Course | null>(null)

  if (!courses) return <PageStatus failed={failed} failedMessage="내 코스를 불러오지 못했어요." />

  const plans = courses.filter((course) => course.visitedOn === null)
  const visited = courses.filter((course) => course.visitedOn !== null)

  async function handlePublic(courseId: number, isPublic: boolean) {
    setSaveFailed(false)
    try {
      await setPublic(courseId, isPublic)
      setData(await getMyCourses())
    } catch {
      setSaveFailed(true)
    }
  }

  async function handleDelete({ courseId }: Course) {
    await deleteCourse(courseId)
    setData(await getMyCourses())
    setDeleting(null)
  }

  return (
    <div className="container">
      <PageHeader
        eyebrow="내 빵지순례"
        title="내 코스"
        description="가고 싶은 코스를 모아두고, 다녀온 뒤에는 기록을 남겨요."
        action={<ButtonLink to="/course/create"><Icon src={plusIcon} />코스 만들기</ButtonLink>}
      />
      <div className={styles.tabs}>
        <Tabs
          label="코스 종류"
          options={[
            { value: 'plan', label: '갈 코스', count: plans.length },
            { value: 'visited', label: '다녀온 코스', count: visited.length },
          ]}
          selected={tab}
          onSelect={(next) => setParams(next === 'plan' ? {} : { tab: next }, { replace: true })}
        />
      </div>
      {saveFailed && <p className="error-text" role="alert">공개 상태를 바꾸지 못했어요. 다시 시도해주세요.</p>}

      {tab === 'plan' && <ul>{plans.map((course) => <PlanRow key={course.courseId} course={course} onDelete={() => setDeleting(course)} />)}</ul>}
      {tab === 'plan' && plans.length === 0 && (
        <EmptyState
          message="아직 갈 코스가 없어요. 마음에 드는 코스를 가져와보세요."
          action={<ButtonLink variant="secondary" to="/course/explore">코스 둘러보기</ButtonLink>}
        />
      )}

      {tab === 'visited' && (
        <ul>
          {visited.map((course) => (
            <VisitedRow
              key={course.courseId}
              course={course}
              onPublicChange={(isPublic) => handlePublic(course.courseId, isPublic)}
              onDelete={() => setDeleting(course)}
            />
          ))}
        </ul>
      )}
      {tab === 'visited' && visited.length === 0 && <EmptyState message="다녀온 코스가 아직 없어요. 갈 코스에서 '다녀왔어요'를 눌러보세요." />}

      {deleting && (
        <ConfirmDialog
          title={`'${deleting.title}' 코스를 지울까요?`}
          message={deleting.visitedOn ? '다녀온 기록과 한 줄도 함께 지워지고, 되돌릴 수 없어요.' : '지우면 되돌릴 수 없어요.'}
          confirmLabel="지우기"
          onConfirm={() => handleDelete(deleting)}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  )
}

export default MyCoursesPage
