import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/globals.css'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { ResumeProvider } from './context/ResumeContext.jsx'
import { initSentry } from './lib/sentry'

// Initialize Sentry if the DSN is provided via env.
initSentry(import.meta.env.VITE_SENTRY_DSN, import.meta.env.MODE)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <ResumeProvider>
        <App />
      </ResumeProvider>
    </AuthProvider>
  </StrictMode>,
)
