import eyeIcon from '../../../../assets/icons/eye.svg'
import heartFilledIcon from '../../../../assets/icons/heart-filled.svg'
import heartIcon from '../../../../assets/icons/heart.svg'
import AuthorButton from '../../../../features/course/components/AuthorButton/AuthorButton'
import CourseCover from '../../../../features/course/components/CourseCover/CourseCover'
import { describeCourse } from '../../../../features/course/describe'
import type { Course } from '../../../../features/course/types'
import Icon from '../../../../shared/components/Icon/Icon'
import { formatMonthDay } from '../../../../shared/lib/date'
import styles from './CourseHero.module.css'

interface CourseHeroProps {
  course: Course
  onLike: (liked: boolean) => void
  onAuthorClick: (userId: number) => void
}

function CourseHero({ course, onLike, onAuthorClick }: CourseHeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <p className={styles.meta}>{describeCourse(course)}</p>
        <h1 className={styles.title}>{course.title}</h1>
        <div className={styles.author}>
          <AuthorButton author={course.author} onClick={onAuthorClick} />
          {course.visitedOn && <span>{formatMonthDay(course.visitedOn)}에 다녀왔어요</span>}
        </div>
        <div className={styles.counts}>
          <button
            type="button"
            className={`${styles.like} ${course.liked ? styles.liked : ''}`}
            aria-pressed={course.liked}
            aria-label={`좋아요 ${course.likeCount}`}
            onClick={() => onLike(!course.liked)}
          >
            <Icon src={course.liked ? heartFilledIcon : heartIcon} />
            {course.likeCount}
          </button>
          <span className={styles.views}>
            <Icon src={eyeIcon} /><span className="sr-only">조회</span>{course.viewCount}
          </span>
        </div>
      </div>
      <div className={styles.cover}><CourseCover imageUrl={course.coverImageUrl} /></div>
    </section>
  )
}

export default CourseHero
