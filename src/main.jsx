import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext'
import { ProfileProvider } from './context/ProfileContext'
import { ReportsProvider } from './context/ReportsContext'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <AuthProvider>
        <ProfileProvider>
          <ReportsProvider>
            <App />
          </ReportsProvider>
        </ProfileProvider>
      </AuthProvider>
    </HashRouter>
  </React.StrictMode>
)
