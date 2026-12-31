import type { ReactNode } from 'react'
import breadImage from '../../../../assets/breads/loaf.svg'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import styles from './PageMessage.module.css'

interface PageMessageProps {
  title: string
  description: string
  /** 홈으로 가는 버튼 앞에 놓는 버튼 */
  action?: ReactNode
}

function PageMessage({ title, description, action }: PageMessageProps) {
  return (
    <div className={styles.message} role="alert">
      <img src={breadImage} width={130} height={130} alt="" />
      <h1 className={styles.title}>{title}</h1>
      <p className="muted">{description}</p>
      <div className={styles.actions}>
        {action}
        <ButtonLink variant="secondary" to="/">홈으로</ButtonLink>
      </div>
    </div>
  )
}

export default PageMessage
