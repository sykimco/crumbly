import { Outlet, ScrollRestoration } from 'react-router'
import Header from './Header/Header'

function RootLayout() {
  return (
    <>
      <Header />
      <main><Outlet /></main>
      <ScrollRestoration />
    </>
  )
}

export default RootLayout
