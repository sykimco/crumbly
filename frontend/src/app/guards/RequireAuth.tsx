import { Navigate, Outlet, useLocation } from 'react-router'
import { useAppSelector } from '../hooks'

function RequireAuth() {
    const location = useLocation()

    const isLoggedIn = useAppSelector(
        (state) =>
            state.auth.status === 'authenticated',
    )

    if (!isLoggedIn) {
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