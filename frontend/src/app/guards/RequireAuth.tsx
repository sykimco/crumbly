import { Navigate, Outlet, useLocation } from 'react-router'
import { useSession } from '../../features/auth/session'
import PageStatus from '../../shared/components/PageStatus/PageStatus'

function RequireAuth() {
  const { profile, loading } = useSession()
  const { pathname, search } = useLocation()

  if (loading) return <PageStatus failed={false} failedMessage="" />
  if (!profile) return <Navigate to="/login" replace state={{ from: pathname + search }} />
  return <Outlet />
}

export default RequireAuth
