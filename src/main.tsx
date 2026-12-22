import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Estilos globais primeiro: os CSS dos componentes vêm depois e podem sobrescrevê-los.
import './styles/global.css'
import App from './App'
import { preload3D } from './three/preload'

preload3D()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
