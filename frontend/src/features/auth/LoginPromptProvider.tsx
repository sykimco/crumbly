import { useState, type ReactNode } from 'react'
import Modal from '../../shared/components/Modal/Modal'
import LoginPanel from './components/LoginPanel/LoginPanel'
import { LoginPromptContext } from './loginPrompt'
import { useSession } from './session'

const DEFAULT_REASON = '코스를 가져오고, 만들고, 다녀온 기록을 남겨보세요.'

function LoginPromptProvider({ children }: { children: ReactNode }) {
  const { profile } = useSession()
  const [reason, setReason] = useState<string | null>(null)

  function requireLogin(nextReason = DEFAULT_REASON) {
    if (profile) return true
    setReason(nextReason)
    return false
  }

  return (
    <LoginPromptContext value={requireLogin}>
      {children}
      {reason !== null && (
        <Modal label="로그인" onClose={() => setReason(null)}>
          <LoginPanel reason={reason} />
        </Modal>
      )}
    </LoginPromptContext>
  )
}

export default LoginPromptProvider
