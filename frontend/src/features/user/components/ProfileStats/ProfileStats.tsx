import { Link } from 'react-router'
import styles from './ProfileStats.module.css'

interface ProfileStatsProps {
  /** to가 있으면 눌러서 목록을 볼 수 있다. */
  items: { label: string; value: number; to?: string }[]
}

/** 팔로워처럼 닉네임 아래에 글자로만 적는 숫자 */
function ProfileStats({ items }: ProfileStatsProps) {
  return (
    <ul className={styles.stats}>
      {items.map(({ label, value, to }) => {
        const content = <>{label} <strong className={styles.value}>{value}</strong></>
        return (
          <li key={label}>
            {to
              ? <Link to={to} className={`${styles.stat} ${styles.link}`}>{content}</Link>
              : <span className={styles.stat}>{content}</span>}
          </li>
        )
      })}
    </ul>
  )
}

export default ProfileStats
