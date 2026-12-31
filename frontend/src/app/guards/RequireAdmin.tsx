import { Outlet } from 'react-router'
import { useSession } from '../../features/auth/session'
import AdminOnlyPage from '../../pages/error/AdminOnlyPage'
import Header from '../layouts/Header/Header'

/**
 * RequireAuth 안에서 쓴다. 화면을 가릴 뿐이고, 관리 API는 서버가 요청마다 따로 확인한다.
 */
function RequireAdmin() {
  const { profile } = useSession()
  if (profile?.admin) return <Outlet />
  return (
    <>
      <Header />
      <main><AdminOnlyPage nickname={profile?.nickname ?? ''} /></main>
    </>
  )
}

export default RequireAdmin
