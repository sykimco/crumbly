import { Outlet, ScrollRestoration } from 'react-router'
import Header from './Header/Header'
import RestrictionNotice from './RestrictionNotice'

function RootLayout() {
  return (
    <>
      <Header />
      <RestrictionNotice />
      <main><Outlet /></main>
      <ScrollRestoration />
    </>
  )
}

export default RootLayout
