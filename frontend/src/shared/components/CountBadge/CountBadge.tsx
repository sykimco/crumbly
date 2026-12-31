import styles from './CountBadge.module.css'

interface CountBadgeProps {
  count: number
  /** 화면 낭독기가 읽을 말. 예: "처리할 신고 5건" */
  label: string
}

/** 메뉴 옆에 붙는, 처리할 일의 수. 0이면 그리지 않는다. */
function CountBadge({ count, label }: CountBadgeProps) {
  if (count === 0) return null
  return <span className={styles.count} role="img" aria-label={label}>{count > 99 ? '99+' : count}</span>
}

export default CountBadge
