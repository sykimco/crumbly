import { createContext, useContext } from 'react'
import type { BreadKind } from '../../shared/lib/bread'

export interface SessionProfile {
    id: number
    nickname: string
    avatar: BreadKind
    photoUrl: string | null
    /** 관리자 메뉴를 보여줄지. 관리 API는 서버가 따로 막는다. */
    admin: boolean
    /** 이용이 제한됐으면 그 기간과 이유. until이 null이면 관리자가 풀 때까지 */
    restriction: { until: string | null; reason: string } | null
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
