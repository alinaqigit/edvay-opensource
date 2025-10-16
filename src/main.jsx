import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// In src/main.jsx or App.jsx
import './styles/hero.css';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
