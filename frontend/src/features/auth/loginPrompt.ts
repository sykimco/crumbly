import { createContext, useContext } from 'react'

/** 로그인했으면 true를 돌려준다. 아니면 이유를 적은 로그인 창을 띄우고 false를 돌려준다. */
export type RequireLogin = (reason?: string) => boolean

export const LoginPromptContext = createContext<RequireLogin | null>(null)

export function useRequireLogin() {
  const requireLogin = useContext(LoginPromptContext)
  if (!requireLogin) throw new Error('useRequireLogin은 LoginPromptProvider 안에서 사용해야 합니다.')
  return requireLogin
}
