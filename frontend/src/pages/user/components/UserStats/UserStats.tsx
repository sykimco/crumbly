import styles from './UserStats.module.css'

function UserStats({ stats }: { stats: { label: string; value: number }[] }) {
  return (
    <dl className={styles.stats}>
      {stats.map(({ label, value }) => (
        <div key={label} className={styles.stat}>
          <dt className={styles.label}>{label}</dt>
          <dd className={styles.value}>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default UserStats
