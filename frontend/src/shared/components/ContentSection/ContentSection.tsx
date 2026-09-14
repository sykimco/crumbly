import { useId, type ReactNode } from 'react'
import { Link } from 'react-router'
import styles from './ContentSection.module.css'

type ContentSectionProps = {
  title: string
  morePath?: string
  children: ReactNode
  className?: string
}

function ContentSection({
  title,
  morePath,
  children,
  className = '',
}: ContentSectionProps) {
  const titleId = useId()

  return (
    <section
      className={`${styles.section} ${className}`}
      aria-labelledby={titleId}
    >
      <header className={`${styles.header} flex-between`}>
        <h2 id={titleId}>{title}</h2>

        {morePath && (
          <Link to={morePath}>
            전체보기 ›
          </Link>
        )}
      </header>

      <div className={styles.content}>
        {children}
      </div>
    </section>
  )
}

export default ContentSection