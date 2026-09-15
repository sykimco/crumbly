import { createBrowserRouter } from 'react-router'
import HomePage from '../pages/home/HomePage'
import SignUpPage from '../pages/auth/SignUpPage'
import LoginPage from '../pages/auth/LoginPage'
import BakerySearchPage from '../pages/bakery-search/BakerySearchPage'
import BakeryDetailPage from '../pages/bakery-detail/BakeryDetailPage'
import MyPage from '../pages/my-page/MyPage'
import BakeryExplorePage from '../pages/bakery-explore/BakeryExplorePage'
import RootLayout from './layouts/RootLayout'
import ProfileEditPage from '../pages/my-page/edit/ProfileEditPage'
import TourPage from '../pages/tour/TourPage'
import StampPage from '../pages'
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
            },
            {
                path: '/mypage',
                element: <MyPage/>
            },
            {
                path: '/bakery-search',
                element: <BakerySearchPage/>
            },
            {
                path: 'bakery-detail',
                element: <BakeryDetailPage />
            },
            {
                path: 'bakery-explore',
                element: <BakeryExplorePage />
            },
            {
                path: '/mypage/edit',
                element: <ProfileEditPage/>
            },
            {
                path: "/tour",
                element: <TourPage/>
            },
            {
                path: "/mypage/stamp",
                element: <StampPage/>
            }
        ]
    },
])