import axios, { isAxiosError } from 'axios'
import { http, setCsrfToken } from '../../shared/api/http'
import type { SessionProfile } from './session'

let pending: Promise<SessionProfile> | null = null
/** 지금 화면을 연 회원. 다른 탭에서 계정을 바꿨는지 알아낼 때 쓴다. */
let memberId: number | null = null

/**
 * 내 정보와 CSRF 토큰을 받는다. 토큰을 아직 만들지 않은 세션에 요청이 겹치면 서로 다른 토큰을 받을 수 있어서,
 * 이미 받는 중이면 그 결과를 함께 쓴다.
 */
export function fetchSession(): Promise<SessionProfile> {
  pending ??= loadSession().finally(() => { pending = null })
  return pending
}

async function loadSession() {
  const { data } = await http.get<SessionProfile>('/api/auth/me')
  // 화면은 예전 계정인데 새 계정으로 글을 쓰거나 지우지 않게 토큰을 바꾸지 않는다.
  if (memberId !== null && data.id !== memberId) throw new Error('다른 탭에서 계정이 바뀌었습니다.')
  memberId = data.id
  setCsrfToken(data.csrfHeader, data.csrfToken)
  return data
}

/**
 * 다른 탭에서 다시 로그인하면 이 화면의 토큰이 낡아서, 조회는 되고 값을 바꾸는 요청만 403으로 막힌다.
 * 토큰을 새로 받아 한 번만 다시 보낸다. 403이면 서버가 아무것도 바꾸지 않았으므로 다시 보내도 안전하다.
 */
export function retryStaleToken() {
  const interceptor = http.interceptors.response.use(undefined, async (cause: unknown) => {
    if (!isAxiosError(cause) || !cause.config || cause.response?.status !== 403 || cause.config.method === 'get') throw cause
    const session = await fetchSession().catch(() => null)
    if (!session) throw cause
    cause.config.headers.set(session.csrfHeader, session.csrfToken)
    // http가 아닌 axios로 보내서, 또 403이 와도 되풀이하지 않는다.
    return axios.request(cause.config)
  })
  return () => http.interceptors.response.eject(interceptor)
}
