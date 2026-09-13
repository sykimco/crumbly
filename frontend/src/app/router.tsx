import { createBrowserRouter } from 'react-router'
import HomePage from '../pages/home/HomePage'
import SignUpPage from '../pages/auth/SignUpPage'
import LoginPage from '../pages/auth/LoginPage'
import RootLayout from './layouts/RootLayout'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout/>,
        children: [
            {
                index: true,
                element: <HomePage/>
            },
            {
                path: '/signup',
                element: <SignUpPage/>
            },
            {
                path: '/login',
                element: <LoginPage/>
            }
        ]
    },
])