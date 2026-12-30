import { Link } from 'react-router'
import routeIcon from '../../../../assets/icons/route.svg'
import StopTags from '../../../../features/course/components/StopTags/StopTags'
import { describeDistricts, describePlan, listCourseTags } from '../../../../features/course/describe'
import type { Course } from '../../../../features/course/types'
import Cover from '../../../../shared/components/Cover/Cover'
import HashTags from '../../../../shared/components/HashTags/HashTags'
import Icon from '../../../../shared/components/Icon/Icon'
import ViewLikeCount from '../../../../shared/components/ViewLikeCount/ViewLikeCount'
import { formatMonthDay } from '../../../../shared/lib/date'
import styles from './CourseListItem.module.css'

function CourseListItem({ course }: { course: Course }) {
  const { courseId, title, coverImageUrl, stops, author, visitedOn, viewCount, likeCount } = course
  return (
    <li className={styles.item}>
      <Link to={`/course/${courseId}`} className={styles.link}>
        <Cover imageUrl={coverImageUrl} breadSize={65} className={styles.cover} />
        <div className={styles.text}>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.line}>
            <span>대전 {describeDistricts(stops)}</span>
            <span className={styles.plan}><Icon src={routeIcon} />{describePlan(course)}</span>
          </p>
          <div className={`${styles.line} ${styles.sub}`}>
            <span>{author.nickname}{visitedOn && ` · ${formatMonthDay(visitedOn)}에 다녀왔어요`}</span>
            <ViewLikeCount views={viewCount} likes={likeCount} />
          </div>
        </div>
      </Link>
      <div className={styles.tags}>
        <StopTags stops={stops} />
        <HashTags tags={listCourseTags(course)} />
      </div>
    </li>
  )
}

export default CourseListItem
