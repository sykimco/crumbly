import { Navigate, useLocation, useSearchParams } from 'react-router'
import LoginPanel from '../../features/auth/components/LoginPanel/LoginPanel'
import { readReturnPath } from '../../features/auth/returnPath'
import { useSession } from '../../features/auth/session'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import styles from './LoginPage.module.css'

/** Google에서 돌아오는 주소이자, 로그인이 필요한 화면을 바로 열었을 때 보이는 화면 */
function LoginPage() {
  const [searchParams] = useSearchParams()
  const { state } = useLocation()
  const { profile, loading, checkFailed } = useSession()

  if (loading) return <PageStatus failed={false} failedMessage="" />
  if (profile) return <Navigate to={readReturnPath()} replace />

  const error = checkFailed
    ? '로그인 상태를 확인하지 못했어요. 잠시 후 다시 시도해주세요.'
    : searchParams.has('error') ? 'Google 로그인에 실패했어요. 다시 시도해주세요.' : null

  return (
    <div className={styles.page}>
      {error && <p className={`error-text ${styles.error}`} role="alert">{error}</p>}
      <div className={styles.panel}>
        <LoginPanel
          reason="코스를 가져오고, 만들고, 다녀온 기록을 남겨보세요."
          returnPath={typeof state?.from === 'string' ? state.from : '/'}
        />
      </div>
    </div>
  )
}

export default LoginPage
