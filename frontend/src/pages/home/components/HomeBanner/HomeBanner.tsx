import { useState } from 'react'
import { Link } from 'react-router'
import loaf from '../../../../assets/breads/loaf.svg'
import leftIcon from '../../../../assets/icons/arrow-left.svg'
import rightIcon from '../../../../assets/icons/arrow-right.svg'
import { describeCourse } from '../../../../features/course/describe'
import type { Course } from '../../../../features/course/types'
import Icon from '../../../../shared/components/Icon/Icon'
import IconButton from '../../../../shared/components/IconButton/IconButton'
import styles from './HomeBanner.module.css'

/** 코스를 하나씩 크게 넘겨 본다. 저절로 넘어가지 않는다. */
function HomeBanner({ courses }: { courses: Course[] }) {
  const [index, setIndex] = useState(0)
  const course = courses[index]
  if (!course) return null

  const move = (step: number) => setIndex((index + step + courses.length) % courses.length)
  const { coverImageUrl } = course

  return (
    <section className={styles.section} aria-label="추천 코스">
      <div className={`${styles.banner} ${coverImageUrl ? styles.withPhoto : ''}`}>
        {coverImageUrl
          ? <img className={styles.photo} src={coverImageUrl} alt="" />
          : <img className={styles.bread} src={loaf} width={260} height={260} alt="" />}

        <div className={styles.text}>
          <h1 className={styles.title}>{course.title}</h1>
          <p className={styles.meta}>{describeCourse(course)}</p>
          <div className={styles.bottom}>
            <Link to={`/course/${course.courseId}`} className={styles.link}>
              자세히 보기<Icon src={rightIcon} size={18} />
            </Link>
            <span className={styles.page} role="status">{index + 1} / {courses.length}</span>
          </div>
        </div>

        <IconButton className={`${styles.arrow} ${styles.previous}`} icon={leftIcon} label="이전 코스" onClick={() => move(-1)} />
        <IconButton className={`${styles.arrow} ${styles.next}`} icon={rightIcon} label="다음 코스" onClick={() => move(1)} />
      </div>
    </section>
  )
}

export default HomeBanner
