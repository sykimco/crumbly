import { createContext, useContext } from 'react'

export interface SessionProfile {
    id: number
    nickname: string
    csrfHeader: string
    csrfToken: string
}

export interface Session {
    profile: SessionProfile | null
    loading: boolean
    checkFailed: boolean
    logout: () => Promise<void>
}

export const SessionContext = createContext<Session | null>(null)

export function useSession() {
    const session = useContext(SessionContext)
    if (!session) throw new Error('useSession은 SessionProvider 안에서 사용해야 합니다.')
    return session
}
