import axios from "axios"

// 개발 환경에서는 Vite가 /api 요청을 백엔드로 전달한다.
export const http = axios.create()
