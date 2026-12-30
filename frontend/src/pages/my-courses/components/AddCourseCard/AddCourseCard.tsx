import { Link } from 'react-router'
import styles from './AddCourseCard.module.css'

interface AddCourseCardProps {
  to: string
  question: string
  action: string
}

function AddCourseCard({ to, question, action }: AddCourseCardProps) {
  return (
    <Link to={to} className={styles.card}>
      {question}
      <span className={styles.action}>{action}</span>
    </Link>
  )
}

export default AddCourseCard
