import { createBrowserRouter, Navigate } from 'react-router'
import HomePage from '../pages/home/HomePage'
import LoginPage from '../pages/auth/LoginPage'
import BakerySearchPage from '../pages/bakery-search/BakerySearchPage'
import BakeryDetailPage from '../pages/bakery-detail/BakeryDetailPage'
import MyPage from '../pages/my-page/MyPage'
import BakeryExplorePage from '../pages/bakery-explore/BakeryExplorePage'
import ReviewPage from '../pages/review/ReviewPage'
import ReviewCreatePage from '../pages/review-create/ReviewCreatePage'
import RootLayout from './layouts/RootLayout'
import RequireAuth from './guards/RequireAuth'
import ProfileEditPage from '../pages/my-page/edit/ProfileEditPage'
import TourPage from '../pages/tour/TourPage'
import StampBookPage from "../pages/stamp-book/StampBookPage";
import TourListPage from '../pages/tour-list/TourListPage'
import CourseCreatePage from '../pages/course/course-create/CourseCreatePage'
import CourseExplorePage from '../pages/course/course-explore/CourseExplorePage'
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
                element: <Navigate to="/login" replace/>
            },
            {
                path: '/login',
                element: <LoginPage/>
            },
            {
                path: '/bakery-search',
                element: <BakerySearchPage/>
            },
            {
                path: 'bakery-detail/:bakeryId',
                element: <BakeryDetailPage />
            },
            {
                path: 'bakery-explore',
                element: <BakeryExplorePage />
            },
            {
                path: '/review',
                element: <ReviewPage />
            },
            {
                path: "/tour",
                element: <TourPage/>
            },
            {
                path: '/course/explore',
                element:<CourseExplorePage/>
            },
            {
                element: <RequireAuth/>,
                children: [
                    {
                        path: '/mypage',
                        element: <MyPage/>
                    },
                    {
                        path: '/mypage/edit',
                        element: <ProfileEditPage/>
                    },
                    {
                        path: "/mypage/stamp",
                        element: <StampBookPage/>
                    },
                    {
                        path: "/course/my",
                        element: <TourListPage/>
                    },
                    {
                        path: "/course/create",
                        element: <CourseCreatePage/>
                    },
                    {
                        path: '/review-create',
                        element: <ReviewCreatePage />
                    },
                ]
            }
        ]
    },
])
