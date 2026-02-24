import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

/**
 * EXPLICACIÓN DE MAIN.JSX:
 * * 1. FUNCIONAMIENTO: Es el punto de arranque del proyecto. Toma el archivo HTML (el index.html vacío) 
 * y le "inyecta" toda la lógica de React dentro del div con id 'root'.
 * * 2. IMPORTACIONES:
 * - 'index.css': Se importa aquí para que los estilos afecten a toda la jerarquía de componentes.
 * - 'App.jsx': Se carga como el componente raíz que contiene todo lo demás.
 * * 3. STRICT MODE: Es una herramienta que envuelve la app para detectar prácticas de código 
 * que podrían causar errores en el futuro, pero no afecta visualmente al diseño.
 */