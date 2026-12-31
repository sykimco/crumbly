import styles from './ReportCount.module.css'

/** 표에 적는 신고 수. 없으면 줄표를 둔다. */
function ReportCount({ count }: { count: number }) {
  if (count === 0) return <span className={styles.none}>–<span className="sr-only">없음</span></span>
  return <strong className={styles.some}>{count}</strong>
}

export default ReportCount
