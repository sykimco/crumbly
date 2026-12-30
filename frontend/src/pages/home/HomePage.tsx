import { useSession } from '../../features/auth/session'
import { getBakeryTips, getPublicCourses } from '../../features/course/api'
import CourseGrid from '../../features/course/components/CourseGrid/CourseGrid'
import TipGrid from '../../features/course/components/TipGrid/TipGrid'
import ButtonLink from '../../shared/components/Button/ButtonLink'
import EmptyState from '../../shared/components/EmptyState/EmptyState'
import MoreLink from '../../shared/components/MoreLink/MoreLink'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import SectionTitle from '../../shared/components/SectionTitle/SectionTitle'
import { useAsync } from '../../shared/hooks/useAsync'
import HomeBanner from './components/HomeBanner/HomeBanner'
import QuickLinks from './components/QuickLinks/QuickLinks'
import styles from './HomePage.module.css'

const COUNT = { banner: 3, tips: 3, courses: 6 }

async function loadPage() {
  const [courses, tips] = await Promise.all([getPublicCourses(), getBakeryTips()])
  return { courses, tips }
}

function HomePage() {
  const { profile } = useSession()
  const { data, failed } = useAsync(loadPage, String(profile?.id))

  if (!data) return <PageStatus failed={failed} failedMessage="코스를 불러오지 못했어요." />

  return (
    <>
      <HomeBanner courses={data.courses.slice(0, COUNT.banner)} />
      <QuickLinks />

      {data.tips.length > 0 && (
        <section className={styles.tips} aria-labelledby="home-tips">
          <div className="container-inline wide">
            <SectionTitle id="home-tips" action={<MoreLink to="/bakery-tips">전체 보기</MoreLink>}>
              다녀온 사람이 남긴 한 줄
            </SectionTitle>
            <div className={styles.content}><TipGrid tips={data.tips.slice(0, COUNT.tips)} /></div>
          </div>
        </section>
      )}

      <section className={`container-inline wide ${styles.courses}`} aria-labelledby="home-courses">
        <SectionTitle id="home-courses" action={<MoreLink to="/course/explore">전체 보기</MoreLink>}>
          최근에 다녀온 코스
        </SectionTitle>
        <div className={styles.content}>
          {data.courses.length > 0
            ? <CourseGrid courses={data.courses.slice(0, COUNT.courses)} />
            : <EmptyState message="아직 공개된 코스가 없어요. 첫 코스를 남겨보세요." action={<ButtonLink to="/course/create">코스 만들기</ButtonLink>} />}
        </div>
      </section>
    </>
  )
}

export default HomePage
