import plusIcon from '../../assets/icons/plus.svg'
import RouteCard from '../../features/course/components/RouteCard/RouteCard'
import type { Transport } from '../../features/course/types'
import Button from '../../shared/components/Button/Button'
import ButtonLink from '../../shared/components/Button/ButtonLink'
import Dropdown from '../../shared/components/Dropdown/Dropdown'
import EmptyState from '../../shared/components/EmptyState/EmptyState'
import Finder from '../../shared/components/Finder/Finder'
import FloatingAction from '../../shared/components/FloatingAction/FloatingAction'
import Icon from '../../shared/components/Icon/Icon'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import ResultCount from '../../shared/components/ResultCount/ResultCount'
import SortButtons from '../../shared/components/SortButtons/SortButtons'
import { REGION_OPTIONS } from '../../shared/lib/region'
import { useCourseFinder, type Sort } from './useCourseFinder'
import styles from './CourseHomePage.module.css'

const TRANSPORT_WORDS: { value: Transport | ''; label: string }[] = [
  { value: '', label: '어떻게든' },
  { value: 'WALK', label: '걸어서' },
  { value: 'TRANSIT', label: '대중교통으로' },
  { value: 'CAR', label: '차로' },
]

const TIME_WORDS = [
  { value: '', label: '시간 상관없이' },
  { value: '120', label: '2시간 안에' },
  { value: '180', label: '3시간 안에' },
  { value: '300', label: '반나절 안에' },
]

const SORTS: { value: Sort; label: string }[] = [
  { value: 'popular', label: '인기순' },
  { value: 'taken', label: '많이 가져간 순' },
  { value: 'recent', label: '최신순' },
]

/** 가고 싶은 조건을 문장으로 고르고, 코스를 동선으로 비교한다. */
function CourseHomePage() {
  const { region, transport, minutes, sort, courses, failed, change, reset } = useCourseFinder()

  return (
    <>
      <Finder title="코스 찾기">
        <span className={styles.phrase}><Dropdown look="inline" label="지역" options={REGION_OPTIONS} value={region} onChange={(value) => change('region', value)} />에서</span>
        <Dropdown look="inline" label="이동수단" options={TRANSPORT_WORDS} value={transport} onChange={(value) => change('transport', value)} />
        <Dropdown look="inline" label="걸리는 시간" options={TIME_WORDS} value={minutes} onChange={(value) => change('minutes', value)} />
        <span>다녀올 빵지순례</span>
      </Finder>

      <div className={`container-inline wide ${styles.content}`}>
        <div className={styles.toolbar}>
          {courses ? <ResultCount count={courses.length} /> : <span />}
          <div className={styles.tools}>
            <SortButtons options={SORTS} selected={sort} onSelect={(value) => change('sort', value)} />
            {courses?.length !== 0 && (
              <FloatingAction>
                <ButtonLink variant="secondary" to="/course/create"><Icon src={plusIcon} size={18} />코스 만들기</ButtonLink>
              </FloatingAction>
            )}
          </div>
        </div>

        {!courses && <PageStatus failed={failed} failedMessage="코스를 불러오지 못했어요." />}
        {courses?.length === 0 && (
          <EmptyState
            look="plain"
            message="이 조건에 맞는 코스가 아직 없어요. 첫 코스를 만들어 볼까요?"
            action={(
              <div className={styles.empty}>
                <ButtonLink to="/course/create"><Icon src={plusIcon} size={18} />코스 만들기</ButtonLink>
                <Button variant="secondary" onClick={reset}>전체 코스 보기</Button>
              </div>
            )}
          />
        )}
        <ul className={styles.grid}>
          {courses?.map((course) => <li key={course.courseId}><RouteCard course={course} /></li>)}
        </ul>
      </div>
    </>
  )
}

export default CourseHomePage
