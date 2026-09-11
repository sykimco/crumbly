import { createBrowserRouter } from 'react-router'
import HomePage from '../pages/home/HomePage'
import RootLayout from './layouts/RootLayout'
import SignUpPage from '../pages/auth/SignUpPage'
import LoginPage from '../pages/auth/LoginPage'
export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout/>,
        children: [
            {
                index:true,
                element:<HomePage/>
            },
            {
                path:'/signup',
                element: <SignUpPage/>
            },
            {
                path:"/login",
                element: <LoginPage/>
            }
        ]
    },
])