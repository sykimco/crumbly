import axios from "axios"

// 개발 환경에서는 Vite가 /api 요청을 백엔드로 전달한다.
export const http = axios.create()

/** 백엔드는 값을 바꾸는 요청에 로그인할 때 받은 CSRF 토큰을 요구한다. */
export function setCsrfToken(header: string, token: string) {
  http.defaults.headers.post[header] = token
  http.defaults.headers.put[header] = token
  http.defaults.headers.delete[header] = token
}
