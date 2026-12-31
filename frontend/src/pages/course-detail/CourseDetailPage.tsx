import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { useRequireLogin } from '../../features/auth/loginPrompt'
import { useSession } from '../../features/auth/session'
import { getPublicCourse, setLiked } from '../../features/course/api'
import CourseActionsMenu from '../../features/course/components/CourseActionsMenu/CourseActionsMenu'
import CourseSource from '../../features/course/components/CourseSource/CourseSource'
import { describePlaces } from '../../features/course/describe'
import ReportMenu from '../../features/moderation/components/ReportMenu/ReportMenu'
import StoryBody from '../../features/editor/components/StoryBody/StoryBody'
import ArticleHead from '../../shared/components/ArticleHead/ArticleHead'
import BackLink from '../../shared/components/BackLink/BackLink'
import Notice from '../../shared/components/Notice/Notice'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import Tag from '../../shared/components/Tag/Tag'
import { useAsync } from '../../shared/hooks/useAsync'
import { formatDate } from '../../shared/lib/date'
import AuthorFollow from './components/AuthorFollow/AuthorFollow'
import CommentSection from './components/CommentSection/CommentSection'
import RelatedCourses from './components/RelatedCourses/RelatedCourses'
import RoutePanel from './components/RoutePanel/RoutePanel'
import styles from './CourseDetailPage.module.css'

/** 왼쪽에서 글을 읽고, 오른쪽에서 동선을 보며 코스를 가져간다. */
function CourseDetailPage() {
  const { courseId = '' } = useParams()
  const navigate = useNavigate()
  const requireLogin = useRequireLogin()
  const { profile } = useSession()
  const { data: course, failed, setData } = useAsync(() => getPublicCourse(Number(courseId)), courseId)

  const [likeFailed, setLikeFailed] = useState(false)

  if (!course) return <PageStatus failed={failed} failedMessage="코스를 찾을 수 없어요." />

  async function handleLike(liked: boolean) {
    if (!requireLogin('좋아요를 누르려면 로그인이 필요해요.')) return
    setLikeFailed(false)
    try {
      setData(await setLiked(Number(courseId), liked))
    } catch {
      setLikeFailed(true)
    }
  }

  function handleTake() {
    if (requireLogin('코스를 가져오려면 로그인이 필요해요.')) navigate(`/course/create?from=${courseId}`)
  }

  const { author, content, introduction, source, stops, tags, takenCount, title } = course
  const mine = author.userId === profile?.id
  const meta = [formatDate(course.createdAt), `조회 ${course.viewCount}`, takenCount > 0 && `${takenCount}명이 가져갔어요`]

  return (
    <div className={`container ${styles.page}`}>
      <BackLink to="/">코스 찾기</BackLink>
      <div className={styles.columns}>
        <div className={styles.head}>
          <ArticleHead
            kicker={`${describePlaces(stops)} · ${stops.length}곳`}
            title={title}
            author={author}
            meta={meta.filter(Boolean).join(' · ')}
            action={mine ? <CourseActionsMenu course={course} /> : (
              <>
                <AuthorFollow key={author.userId} userId={author.userId} />
                <ReportMenu label="코스 메뉴" target={{ type: 'COURSE', id: course.courseId, subject: { author: author.nickname, text: title } }} />
              </>
            )}
          />
          {course.hidden && <div className={styles.notice}><Notice>관리자가 숨긴 코스라 나에게만 보여요.</Notice></div>}
          {source && <p className={styles.source}><CourseSource source={source} /></p>}
        </div>
        <div className={styles.side}>
          <RoutePanel course={course} likeFailed={likeFailed} onLike={handleLike} onTake={mine ? undefined : handleTake} />
        </div>
        <div className={styles.main}>
          {(introduction || content) && (
            <section aria-label="코스 이야기"><StoryBody text={introduction} content={content} /></section>
          )}
          {tags.length > 0 && <div className={styles.tags}>{tags.map((tag) => <Tag key={tag}>#{tag}</Tag>)}</div>}
          <CommentSection courseId={course.courseId} courseAuthorId={author.userId} />
        </div>
      </div>
      <RelatedCourses course={course} />
    </div>
  )
}

export default CourseDetailPage
