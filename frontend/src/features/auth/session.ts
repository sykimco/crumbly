import { createContext, useContext } from 'react'
import type { BreadKind } from '../../shared/lib/bread'

export interface SessionProfile {
    id: number
    nickname: string
    avatar: BreadKind
    photoUrl: string | null
    csrfHeader: string
    csrfToken: string
}

export interface Session {
    profile: SessionProfile | null
    loading: boolean
    checkFailed: boolean
    /** 프로필을 고친 뒤 헤더의 그림도 바꾼다. */
    updateProfile: (change: Pick<SessionProfile, 'nickname' | 'avatar' | 'photoUrl'>) => void
}

export const SessionContext = createContext<Session | null>(null)

export function useSession() {
    const session = useContext(SessionContext)
    if (!session) throw new Error('useSession은 SessionProvider 안에서 사용해야 합니다.')
    return session
}
