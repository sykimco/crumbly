import { isAxiosError } from 'axios'
import { useEffect, useState, type ReactNode } from 'react'
import { SessionContext, type SessionProfile } from './session'
import { fetchSession, retryStaleToken } from './sessionApi'

function SessionProvider({ children }: { children: ReactNode }) {
    const [profile, setProfile] = useState<SessionProfile | null>(null)
    const [loading, setLoading] = useState(true)
    const [checkFailed, setCheckFailed] = useState(false)

    useEffect(retryStaleToken, [])

    useEffect(() => {
        let active = true

        fetchSession()
            .then((data) => { if (active) setProfile(data) })
            .catch((cause: unknown) => {
                // 401은 오류가 아니라 비로그인 상태다.
                if (active && !(isAxiosError(cause) && cause.response?.status === 401)) setCheckFailed(true)
            })
            .finally(() => { if (active) setLoading(false) })

        return () => { active = false }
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
