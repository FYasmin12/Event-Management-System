import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { EventSiteProvider } from './context/EventSiteProvider.jsx'
import './styles.css'
import './refined-theme.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <EventSiteProvider><App /></EventSiteProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
