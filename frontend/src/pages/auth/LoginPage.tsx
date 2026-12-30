import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { useSession } from '../../features/auth/session'
import styles from './LoginPage.module.css'

function LoginPage() {
    const [searchParams] = useSearchParams()
    const { profile, loading, checkFailed, logout } = useSession()
    const [loggingOut, setLoggingOut] = useState(false)
    const [logoutError, setLogoutError] = useState('')
    const error = logoutError ||
        (checkFailed ? '로그인 상태를 확인하지 못했어요. 잠시 후 다시 시도해주세요.' : '')

    async function handleLogout() {
        setLoggingOut(true)
        setLogoutError('')
        try {
            await logout()
        } catch {
            setLogoutError('로그아웃하지 못했어요. 다시 시도하거나 페이지를 새로고침해주세요.')
        } finally {
            setLoggingOut(false)
        }
    }

    return (
        <section className="centered-page" aria-labelledby="login-title">
            <div className={`${styles.loginContainer} flex-column w-full text`}>
                <h1 className="text-center" id="login-title">로그인</h1>
                {(error || searchParams.has('error')) && (
                    <p role="alert">{error || 'Google 로그인에 실패했어요. 다시 시도해주세요.'}</p>
                )}
                {loading ? (
                    <p role="status">로그인 상태를 확인하고 있어요.</p>
                ) : profile ? (
                    <>
                        <p>{profile.nickname}님, 로그인했어요.</p>
                        <Link to="/mypage">마이페이지</Link>
                        <button type="button" disabled={loggingOut} onClick={handleLogout}>
                            {loggingOut ? '로그아웃 중…' : '로그아웃'}
                        </button>
                    </>
                ) : (
                    <a className={`${styles.loginButton} flex-center`} href="/oauth2/authorization/google">
                        Google로 계속하기
                    </a>
                )}
            </div>
        </section>
    )
}

export default LoginPage
