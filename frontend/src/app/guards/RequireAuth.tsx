import { Navigate, Outlet, useLocation } from 'react-router'
import { useAppSelector } from '../hooks'

function RequireAuth() {
    const location = useLocation()

    const status = useAppSelector(
        (state) => state.auth.status,
    )

    if (status === 'checking') {
        return <div>로그인 상태 확인 중...</div>
    }

    if (status !== 'authenticated') {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location }}
            />
        )
    }
    return <Outlet />
}

export default RequireAuth