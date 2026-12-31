import { http } from '../../shared/api/http'

/** 로그아웃하고 화면을 새로 연다. 화면이 들고 있던 내 정보가 남지 않는다. */
export async function logout(nextPath = '/') {
  await http.post('/api/auth/logout')
  window.location.assign(nextPath)
}

/** 탈퇴하면 서버가 로그아웃까지 한다. */
export async function withdraw() {
  await http.delete('/api/auth/me')
  window.location.assign('/')
}
