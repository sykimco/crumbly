import { RouterProvider } from 'react-router/dom'
import LoginPromptProvider from '../features/auth/LoginPromptProvider'
import SessionProvider from '../features/auth/SessionProvider'
import { router } from './router'

function App() {
  return (
    <SessionProvider>
      <LoginPromptProvider>
        <RouterProvider router={router} />
      </LoginPromptProvider>
    </SessionProvider>
  )
}

export default App
