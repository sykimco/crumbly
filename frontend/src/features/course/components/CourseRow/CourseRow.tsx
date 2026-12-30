import type { ReactNode } from 'react'
import { Link } from 'react-router'
import Cover from '../../../../shared/components/Cover/Cover'
import styles from './CourseRow.module.css'

interface CourseRowProps {
  to: string
  title: string
  imageUrl: string | null
  /** 제목 오른쪽에 놓는 것. 예: 공개 상태, 조회 수 */
  aside?: ReactNode
  meta: ReactNode
  children?: ReactNode
}

/** 사진을 왼쪽에 둔 코스 한 줄. 아래에 놓는 내용은 화면마다 다르다. */
function CourseRow({ to, title, imageUrl, aside, meta, children }: CourseRowProps) {
  return (
    <li className={styles.row}>
      <Link to={to} className={styles.picture} tabIndex={-1} aria-hidden="true">
        <Cover imageUrl={imageUrl} breadSize={91} className={styles.cover} />
      </Link>
      <div className={styles.content}>
        <div className={styles.heading}>
          <h3 className={styles.title}><Link to={to}>{title}</Link></h3>
          {aside}
        </div>
        <div className={styles.meta}>{meta}</div>
        {children}
      </div>
    </li>
  )
}

export default CourseRow
