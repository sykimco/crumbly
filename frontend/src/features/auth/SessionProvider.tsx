import { isAxiosError } from 'axios'
import { useEffect, useState, type ReactNode } from 'react'
import { http } from '../../shared/api/http'
import { signInSampleMe, signOutSampleMe } from '../../shared/samples/people'
import { SessionContext, type SessionProfile } from './session'

function SessionProvider({ children }: { children: ReactNode }) {
    const [profile, setProfile] = useState<SessionProfile | null>(null)
    const [loading, setLoading] = useState(true)
    const [checkFailed, setCheckFailed] = useState(false)

    useEffect(() => {
        const controller = new AbortController()

        http.get<SessionProfile>('/api/auth/me', { signal: controller.signal })
            .then(({ data }) => {
                // 사용자 API가 생기면 예시 사용자를 맞추는 코드를 지운다.
                signInSampleMe(data.id, data.nickname)
                setProfile(data)
            })
            .catch((cause: unknown) => {
                // 401은 오류가 아니라 비로그인 상태다.
                if (!controller.signal.aborted &&
                    !(isAxiosError(cause) && cause.response?.status === 401)) {
                    setCheckFailed(true)
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false)
            })

        return () => controller.abort()
    }, [])

    async function logout() {
        if (!profile) return
        await http.post('/api/auth/logout', undefined, {
            headers: { [profile.csrfHeader]: profile.csrfToken },
        })
        signOutSampleMe()
        setProfile(null)
    }

    return (
        <SessionContext value={{ profile, loading, checkFailed, logout }}>
            {children}
        </SessionContext>
    )
}

export default SessionProvider
