import { RouterProvider } from 'react-router/dom'
import LoginPromptProvider from '../features/auth/LoginPromptProvider'
import SessionProvider from '../features/auth/SessionProvider'
import BagProvider from '../features/bakery/BagProvider'
import { router } from './router'

function App() {
  return (
    <SessionProvider>
      <LoginPromptProvider>
        <BagProvider>
          <RouterProvider router={router} />
        </BagProvider>
      </LoginPromptProvider>
    </SessionProvider>
  )
}

export default App
