import type { ComponentType } from 'react'
import { createBrowserRouter, Navigate } from 'react-router'
import LoginPage from '../pages/auth/LoginPage'
import BakeryDetailPage from '../pages/bakery-detail/BakeryDetailPage'
import BakeryListPage from '../pages/bakery-list/BakeryListPage'
import CourseDetailPage from '../pages/course-detail/CourseDetailPage'
import CourseHomePage from '../pages/course-home/CourseHomePage'
import ErrorPage from '../pages/error/ErrorPage'
import NotFoundPage from '../pages/error/NotFoundPage'
import CommunityPage from '../pages/community/CommunityPage'
import MyFavoritesPage from '../pages/my-favorites/MyFavoritesPage'
import MyFollowsPage from '../pages/my-follows/MyFollowsPage'
import MyPage from '../pages/my-page/MyPage'
import PlanDetailPage from '../pages/plan-detail/PlanDetailPage'
import PostDetailPage from '../pages/post-detail/PostDetailPage'
import ProfileEditPage from '../pages/profile-edit/ProfileEditPage'
import UserPage from '../pages/user/UserPage'
import RequireAdmin from './guards/RequireAdmin'
import RequireAuth from './guards/RequireAuth'
import RootLayout from './layouts/RootLayout'

/** 편집기가 커서 글이나 코스를 쓸 때만 내려받는다. */
const loadCourseEditorPage = async () => ({ Component: (await import('../pages/course-editor/CourseEditorPage')).default })
const loadPostWritePage = async () => ({ Component: (await import('../pages/post-write/PostWritePage')).default })

/** 관리자 화면은 관리자만 내려받는다. */
const admin = (load: () => Promise<{ default: ComponentType }>) => async () => ({ Component: (await load()).default })

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        // 화면 하나에서 오류가 나도 헤더는 남아 다른 메뉴로 갈 수 있다.
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <CourseHomePage /> },
          { path: 'login', element: <LoginPage /> },
          { path: 'course/:courseId', element: <CourseDetailPage /> },
          { path: 'bakery-explore', element: <BakeryListPage /> },
          { path: 'bakery-detail/:bakeryId', element: <BakeryDetailPage /> },
          { path: 'community', element: <CommunityPage /> },
          { path: 'user/:userId', element: <UserPage /> },
          { path: 'user/:userId/feed/:postId', element: <PostDetailPage /> },
          { path: 'posts/:postId', element: <PostDetailPage /> },

          {
            element: <RequireAuth />,
            children: [
              { path: 'course/create', lazy: loadCourseEditorPage },
              { path: 'course/my', element: <Navigate to="/mypage" replace /> },
              { path: 'course/my/:courseId', element: <PlanDetailPage /> },
              { path: 'course/my/:courseId/edit', lazy: loadCourseEditorPage },
              { path: 'course/my/:courseId/record', element: <Navigate to="/mypage" replace /> },
              { path: 'community/write', lazy: loadPostWritePage },
              { path: 'user/:userId/feed/:postId/edit', lazy: loadPostWritePage },
              { path: 'mypage', element: <MyPage /> },
              { path: 'mypage/follows', element: <MyFollowsPage /> },
              { path: 'mypage/favorites', element: <MyFavoritesPage /> },
              { path: 'mypage/edit', element: <ProfileEditPage /> },
            ],
          },

          // 합쳐진 화면의 예전 주소
          { path: 'signup', element: <Navigate to="/login" replace /> },
          ...['course', 'tour', 'course/explore', 'course/popular', 'course/district', 'course/transport'].map((path) => ({
            path, element: <Navigate to="/" replace />,
          })),
          { path: 'bakery-search', element: <Navigate to="/bakery-explore" replace /> },

          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
  {
    path: '/admin',
    element: <RequireAuth />,
    errorElement: <ErrorPage />,
    children: [
      {
        element: <RequireAdmin />,
        children: [
          {
            lazy: admin(() => import('./layouts/AdminLayout/AdminLayout')),
            children: [
              {
                errorElement: <ErrorPage />,
                children: [
                  { index: true, lazy: admin(() => import('../pages/admin-dashboard/AdminDashboardPage')) },
                  { path: 'contents', lazy: admin(() => import('../pages/admin-contents/AdminContentsPage')) },
                  { path: 'replies', lazy: admin(() => import('../pages/admin-replies/AdminRepliesPage')) },
                  { path: 'reports', lazy: admin(() => import('../pages/admin-reports/AdminReportsPage')) },
                  { path: 'bakeries', lazy: admin(() => import('../pages/admin-bakeries/AdminBakeriesPage')) },
                  { path: 'users', lazy: admin(() => import('../pages/admin-users/AdminUsersPage')) },
                  { path: 'users/:userId', lazy: admin(() => import('../pages/admin-user/AdminUserPage')) },
                  { path: 'members', lazy: admin(() => import('../pages/admin-members/AdminMembersPage')) },
                  { path: '*', element: <NotFoundPage /> },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
])
