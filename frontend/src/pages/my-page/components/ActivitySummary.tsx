import { Link } from 'react-router'
import styles from './ActivitySummary.module.css'
import type { ActivityItem } from '../types'

type ActivitySummaryProps = {
  items: ActivityItem[]
}

function ActivitySummary({
  items,
}: ActivitySummaryProps) {
    return (
        <section aria-label="내 활동 요약">
        <ul className={styles.list}>
            {items.map((item) => (
            <li key={item.label}>
                <Link
                to={item.path}
                className={`${styles.card} flex-column`}
                >
                <span>{item.label}</span>

                <span>
                    <strong>{item.value}</strong>
                    {item.unit}
                </span>

                <span aria-hidden="true">›</span>
                </Link>
            </li>
            ))}
        </ul>
        </section>
  )
}

export default ActivitySummary