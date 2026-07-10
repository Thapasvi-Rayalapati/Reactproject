import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Autentication from './Autentication.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Autentication/>
  </StrictMode>,
)
