import { logout } from '../../features/auth/api'
import Button from '../../shared/components/Button/Button'
import PageMessage from './components/PageMessage/PageMessage'

/** 일반 사용자가 관리자 페이지 주소를 열었을 때 */
function AdminOnlyPage({ nickname }: { nickname: string }) {
  return (
    <PageMessage
      title="관리자만 볼 수 있는 화면이에요"
      description={`지금 로그인한 ${nickname} 님은 일반 사용자예요. 관리자 계정이 있다면 그 계정으로 로그인해주세요.`}
      action={<Button onClick={() => void logout('/admin')}>다른 계정으로 로그인</Button>}
    />
  )
}

export default AdminOnlyPage
