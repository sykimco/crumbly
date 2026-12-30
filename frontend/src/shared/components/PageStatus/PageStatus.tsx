import styles from './PageStatus.module.css'

interface PageStatusProps {
  failed: boolean
  /** 실패했을 때 보여줄 문구 */
  failedMessage: string
}

/** 화면 데이터를 불러오는 중이거나 실패했을 때 보여준다. */
function PageStatus({ failed, failedMessage }: PageStatusProps) {
  return failed
    ? <p className={styles.status} role="alert">{failedMessage}</p>
    : <p className={styles.status} role="status">불러오고 있어요.</p>
}

export default PageStatus
