import type { ReactNode } from 'react'
import { Link } from 'react-router'
import arrowIcon from '../../../assets/icons/arrow-right.svg'
import Icon from '../Icon/Icon'
import styles from './MoreLink.module.css'

/** "전체 보기"처럼 이어지는 화면으로 가는 링크 */
function MoreLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link to={to} className={styles.link}>{children}<Icon src={arrowIcon} size={18} /></Link>
}

export default MoreLink
