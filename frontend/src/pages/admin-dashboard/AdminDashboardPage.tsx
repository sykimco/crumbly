import PageHeader from '../../shared/components/PageHeader/PageHeader'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import SectionTitle from '../../shared/components/SectionTitle/SectionTitle'
import { useAsync } from '../../shared/hooks/useAsync'
import { formatDate } from '../../shared/lib/date'
import styles from './AdminDashboardPage.module.css'
import { getDashboard } from './api'
import DailyChart from './components/DailyChart/DailyChart'
import TodoList from './components/TodoList/TodoList'

/** 관리자가 처음 보는 화면. 오늘의 숫자와 지금 할 일을 먼저 보여준다. */
function AdminDashboardPage() {
  const { data, failed } = useAsync(getDashboard)
  if (!data) return <PageStatus failed={failed} failedMessage="운영 현황을 불러오지 못했어요." />

  const [yesterday, today] = data.days.slice(-2)
  const numbers = [
    { label: '오늘 새 글', value: today.posts, note: `어제 ${yesterday.posts}` },
    { label: '오늘 새 코스', value: today.courses, note: `어제 ${yesterday.courses}` },
    { label: '오늘 들어온 신고', value: today.reports, note: `어제 ${yesterday.reports}` },
    { label: '영업 중인 빵집', value: data.openBakeries, note: '프랜차이즈를 뺀 수' },
  ]

  return (
    <>
      <PageHeader title="운영 현황" description={formatDate(today.date)} />
      <dl className={styles.numbers}>
        {numbers.map(({ label, value, note }) => (
          <div key={label}>
            <dt className={styles.label}>{label}</dt>
            <dd className={styles.value}>{value.toLocaleString()}</dd>
            <dd className={styles.note}>{note}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.columns}>
        <section>
          <SectionTitle lined>지금 할 일</SectionTitle>
          <TodoList dashboard={data} />
        </section>
        <section>
          <DailyChart days={data.days} />
        </section>
      </div>
    </>
  )
}

export default AdminDashboardPage
