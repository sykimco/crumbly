import styles from './ResultCount.module.css'

function ResultCount({ count }: { count: number }) {
  return <p className={styles.count} role="status">총 <span className={styles.number}>{count}</span>개</p>
}

export default ResultCount
