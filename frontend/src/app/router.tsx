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
<<<<<<< HEAD
import StampBookPage from '../pages/stamp-book/StampBookPage'
=======
// import StampPage from '../pages/stamp'
import TourListPage from '../pages/tour-list/TourListPage'
import CourseCreatePage from '../pages/course/course-create/CourseCreatePage'
>>>>>>> origin/develop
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
<<<<<<< HEAD
                path: "/stamp-book",
                element: <StampBookPage/>
=======
                path: "/mypage/stamp",
                // element: <StampPage/>
            },
            {
                path: "/course/my",
                element: <TourListPage/>
            },
            {
                path: "/course/create",
                element: <CourseCreatePage/>
>>>>>>> origin/develop
            }
        ]
    },
])