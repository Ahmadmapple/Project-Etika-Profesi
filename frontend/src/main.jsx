import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import LoginScreen from './screens/loginScreen.jsx'
import RegisterScreen from './screens/registerScreen.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RegisterScreen/>
  </StrictMode>,
)
