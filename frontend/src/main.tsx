import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { fetchCurrentUser } from './features/auth/authSlice.ts'

import './index.css'
import App from './App.tsx'
import {store} from './app/store.ts'

void store.dispatch(fetchCurrentUser())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
