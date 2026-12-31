import { RouterProvider } from 'react-router/dom'
import LoginPromptProvider from '../features/auth/LoginPromptProvider'
import SessionProvider from '../features/auth/SessionProvider'
import BagProvider from '../features/bakery/BagProvider'
import ReportProvider from '../features/moderation/ReportProvider'
import { router } from './router'

function App() {
  return (
    <SessionProvider>
      <LoginPromptProvider>
        <ReportProvider>
          <BagProvider>
            <RouterProvider router={router} />
          </BagProvider>
        </ReportProvider>
      </LoginPromptProvider>
    </SessionProvider>
  )
}

export default App
