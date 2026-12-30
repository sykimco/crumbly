import type { ReactNode } from 'react'
import { Link } from 'react-router'
import styles from './BackLink.module.css'

function BackLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link to={to} className={styles.link}>← {children}</Link>
}

export default BackLink
