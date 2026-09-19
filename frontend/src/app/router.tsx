import { createBrowserRouter } from 'react-router'
import HomePage from '../pages/home/HomePage'
import SignUpPage from '../pages/auth/SignUpPage'
import LoginPage from '../pages/auth/LoginPage'
import BakerySearchPage from '../pages/bakery-search/BakerySearchPage'
import BakeryDetailPage from '../pages/bakery-detail/BakeryDetailPage'
import MyPage from '../pages/my-page/MyPage'
import BakeryExplorePage from '../pages/bakery-explore/BakeryExplorePage'
import ReviewPage from '../pages/review/ReviewPage'
import ReviewCreatePage from '../pages/review-create/ReviewCreatePage'
import RootLayout from './layouts/RootLayout'
import ProfileEditPage from '../pages/my-page/edit/ProfileEditPage'
import TourPage from '../pages/tour/TourPage'
import StampBookPage from '../pages/stamp-book/StampBookPage'
import TourListPage from '../pages/tour-list/TourListPage'
import CourseCreatePage from '../pages/course/course-create/CourseCreatePage'
import CourseExplorePage from '../pages/course/course-explore/CourseExplorePage'
import RequireAuth from './guards/RequireAuth'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,
        children: [
            // 공개
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: 'signup',
                element: <SignUpPage />,
            },
            {
                path: 'login',
                element: <LoginPage />,
            },

            {
                path: 'bakery',
                children: [
                    {
                        path: 'search',
                        element: <BakerySearchPage />,
                    },
                    {
                        path: ':bakeryId',
                        element: <BakeryDetailPage />,
                    },
                    {
                        path: 'explore',
                        element: <BakeryExplorePage />,
                    },
                ],
            },

            {
                path: 'course',
                children: [
                    {
                        path: 'explore',
                        element: <CourseExplorePage />,
                    },
                ],
            },

            {
                path: 'review',
                element: <ReviewPage />,
            },

            {
                path: 'tour',
                element: <TourPage />,
            },

            // 로그인 필요
            {
                element: <RequireAuth />,
                children: [
                    {
                        path: 'mypage',
                        children: [
                            {
                                index: true,
                                element: <MyPage />,
                            },
                            {
                                path: 'edit',
                                element: <ProfileEditPage />,
                            },
                            {
                                path: 'stamp',
                                element: <StampBookPage />,
                            },
                        ],
                    },

                    {
                        path: 'course',
                        children: [
                            {
                                path: 'my',
                                element: <TourListPage />,
                            },
                            {
                                path: 'create',
                                element: <CourseCreatePage />,
                            },
                        ],
                    },

                    {
                        path: 'review-create',
                        element: <ReviewCreatePage />,
                    },
                ],
            },
        ],
    },
])