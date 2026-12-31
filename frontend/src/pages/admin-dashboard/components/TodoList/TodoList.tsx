import { Link } from 'react-router'
import arrowIcon from '../../../../assets/icons/arrow-right.svg'
import Icon from '../../../../shared/components/Icon/Icon'
import type { Dashboard } from '../../api'
import styles from './TodoList.module.css'

/** 관리자가 손대야 끝나는 일. 누르면 처리하는 화면으로 간다. */
function TodoList({ dashboard }: { dashboard: Dashboard }) {
  const todos = [
    { to: '/admin/reports', count: dashboard.openReports, title: '처리할 신고', note: '신고된 글을 읽고 숨길지 정해요', urgent: true },
    { to: '/admin/bakeries?tab=duplicates', count: dashboard.duplicatePairs, title: '같은 가게로 보이는 빵집', note: '합칠지 확인해주세요' },
    { to: '/admin/bakeries', count: dashboard.unsavedBakeries, title: '저장하지 못한 빵집', note: '주소나 좌표가 비어 있어요' },
  ]
  return (
    <ul>
      {todos.map(({ to, count, title, note, urgent }) => (
        <li key={to} className={styles.item}>
          <Link to={to} className={styles.link}>
            <strong className={`${styles.count} ${urgent && count > 0 ? styles.urgent : ''}`}>{count.toLocaleString()}</strong>
            <span className={styles.text}><strong className={styles.title}>{title}</strong><span className="muted">{note}</span></span>
            <span className={styles.arrow}><Icon src={arrowIcon} /></span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default TodoList
