import { isAxiosError } from 'axios'
import { useEffect, useState, type ReactNode } from 'react'
import { http, setCsrfToken } from '../../shared/api/http'
import { SessionContext, type SessionProfile } from './session'

function SessionProvider({ children }: { children: ReactNode }) {
    const [profile, setProfile] = useState<SessionProfile | null>(null)
    const [loading, setLoading] = useState(true)
    const [checkFailed, setCheckFailed] = useState(false)

    useEffect(() => {
        const controller = new AbortController()

        http.get<SessionProfile>('/api/auth/me', { signal: controller.signal })
            .then(({ data }) => {
                setCsrfToken(data.csrfHeader, data.csrfToken)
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

    function updateProfile(change: Pick<SessionProfile, 'nickname' | 'avatar' | 'photoUrl'>) {
        setProfile((current) => current && { ...current, ...change })
    }

    return (
        <SessionContext value={{ profile, loading, checkFailed, updateProfile }}>
            {children}
        </SessionContext>
    )
}

export default SessionProvider
