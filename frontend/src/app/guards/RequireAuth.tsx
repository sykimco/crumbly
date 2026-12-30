import { Navigate, Outlet } from 'react-router'
import { useSession } from '../../features/auth/session'

function RequireAuth() {
    const { profile, loading } = useSession()

    if (loading) return <p role="status">로그인 상태를 확인하고 있어요.</p>
    if (!profile) return <Navigate to="/login" replace />
    return <Outlet />
}

export default RequireAuth
