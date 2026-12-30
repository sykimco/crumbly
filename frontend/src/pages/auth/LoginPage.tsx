import { isAxiosError } from 'axios'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { http } from '../../shared/api/http'
import styles from './LoginPage.module.css'

interface SessionProfile {
    id: number
    nickname: string
    csrfHeader: string
    csrfToken: string
}

function LoginPage() {
    const [searchParams] = useSearchParams()
    const [profile, setProfile] = useState<SessionProfile | null>(null)
    const [loading, setLoading] = useState(true)
    const [loggingOut, setLoggingOut] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        const controller = new AbortController()

        http.get<SessionProfile>('/api/auth/me', { baseURL: '', signal: controller.signal })
            .then(({ data }) => setProfile(data))
            .catch((cause: unknown) => {
                if (!controller.signal.aborted &&
                    !(isAxiosError(cause) && cause.response?.status === 401)) {
                    setError('로그인 상태를 확인하지 못했어요. 잠시 후 다시 시도해주세요.')
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false)
            })

        return () => controller.abort()
    }, [])

    async function handleLogout() {
        if (!profile) return

        setLoggingOut(true)
        setError('')
        try {
            await http.post('/api/auth/logout', undefined, {
                baseURL: '',
                headers: { [profile.csrfHeader]: profile.csrfToken },
            })
            setProfile(null)
        } catch {
            setError('로그아웃하지 못했어요. 다시 시도하거나 페이지를 새로고침해주세요.')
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
