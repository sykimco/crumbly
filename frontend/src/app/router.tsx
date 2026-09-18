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
                path: '/review-create',
                element: <ReviewCreatePage />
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
                path: '/course/explore',
                element:<CourseExplorePage/>
            }
        ]
    },
])