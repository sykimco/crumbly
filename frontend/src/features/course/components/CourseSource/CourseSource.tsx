import { Link } from 'react-router'
import type { Course } from '../../types'
import styles from './CourseSource.module.css'

/** 가져온 코스의 원본을 밝히는 한 줄 */
function CourseSource({ source }: { source: NonNullable<Course['source']> }) {
  return (
    <>
      {source.authorNickname} 님의{' '}
      <Link className={styles.link} to={`/course/${source.courseId}`}>{source.title}</Link>에서 가져왔어요.
    </>
  )
}

export default CourseSource
