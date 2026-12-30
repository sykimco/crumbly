import { createBrowserRouter, Navigate } from 'react-router'
import LoginPage from '../pages/auth/LoginPage'
import BakeryDetailPage from '../pages/bakery-detail/BakeryDetailPage'
import BakeryListPage from '../pages/bakery-list/BakeryListPage'
import BakeryTipsPage from '../pages/bakery-tips/BakeryTipsPage'
import CourseDetailPage from '../pages/course-detail/CourseDetailPage'
import CourseDistrictPage from '../pages/course-district/CourseDistrictPage'
import CourseEditorPage from '../pages/course-editor/CourseEditorPage'
import CourseListPage from '../pages/course-list/CourseListPage'
import CoursePopularPage from '../pages/course-popular/CoursePopularPage'
import CourseRecordPage from '../pages/course-record/CourseRecordPage'
import CourseTransportPage from '../pages/course-transport/CourseTransportPage'
import HomePage from '../pages/home/HomePage'
import MyCoursesPage from '../pages/my-courses/MyCoursesPage'
import MyPage from '../pages/my-page/MyPage'
import PlanDetailPage from '../pages/plan-detail/PlanDetailPage'
import ProfileEditPage from '../pages/profile-edit/ProfileEditPage'
import ReviewCreatePage from '../pages/review-create/ReviewCreatePage'
import ReviewPage from '../pages/review/ReviewPage'
import StampBookPage from '../pages/stamp-book/StampBookPage'
import UserPage from '../pages/user/UserPage'
import RequireAuth from './guards/RequireAuth'
import RootLayout from './layouts/RootLayout'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'course/explore', element: <CourseListPage /> },
      { path: 'course/popular', element: <CoursePopularPage /> },
      { path: 'course/district', element: <CourseDistrictPage /> },
      { path: 'course/transport', element: <CourseTransportPage /> },
      { path: 'course/:courseId', element: <CourseDetailPage /> },
      { path: 'bakery-explore', element: <BakeryListPage /> },
      { path: 'bakery-tips', element: <BakeryTipsPage /> },
      { path: 'bakery-detail/:bakeryId', element: <BakeryDetailPage /> },
      { path: 'user/:userId', element: <UserPage /> },

      {
        element: <RequireAuth />,
        children: [
          { path: 'course/create', element: <CourseEditorPage /> },
          { path: 'course/my', element: <MyCoursesPage /> },
          { path: 'course/my/:courseId', element: <PlanDetailPage /> },
          { path: 'course/my/:courseId/edit', element: <CourseEditorPage /> },
          { path: 'course/my/:courseId/record', element: <CourseRecordPage /> },
          { path: 'mypage', element: <MyPage /> },
          { path: 'mypage/edit', element: <ProfileEditPage /> },
        ],
      },

      // 합쳐진 화면의 예전 주소
      { path: 'signup', element: <Navigate to="/login" replace /> },
      { path: 'tour', element: <Navigate to="/course/explore" replace /> },
      { path: 'bakery-search', element: <Navigate to="/bakery-explore" replace /> },

      // 아직 동작하지 않아 메뉴에서 뺀 화면
      { path: 'review', element: <ReviewPage /> },
      {
        element: <RequireAuth />,
        children: [
          { path: 'review-create', element: <ReviewCreatePage /> },
          { path: 'mypage/stamp', element: <StampBookPage /> },
        ],
      },
    ],
  },
])
