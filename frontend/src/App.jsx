import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Profile from './pages/profile';
import Moderators from './pages/Moderators';

function App() {
  const user = { role: 'moderator' }; // Example user object, replace with actual auth logic

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route
          path="/login"
          element={
            <div style={{ padding: '100px', textAlign: 'center' }}>
              Login Page (Coming Soon)
            </div>
          }
        />

        <Route path="/profile" element={<Profile />} />

        <Route
          path="/recommendations"
          element={
            <div style={{ padding: '100px', textAlign: 'center' }}>
              Recommendations Page (Coming Soon)
            </div>
          }
        />

        <Route
          path="/tops"
          element={
            <div style={{ padding: '100px', textAlign: 'center' }}>
              Tops Page (Coming Soon)
            </div>
          }
        />

        {user.role === 'moderator' && (
          <Route path="/moderators" element={<Moderators />} />
        )}
      </Routes>
    </Router>
  );
}

export default App;

/**
 * EXPLICACIÓN DE APP.JSX:
 * 1. FUNCIONAMIENTO:
 * Este archivo es el "Enrutador". Se encarga de leer la URL del navegador
 * y decidir qué contenido mostrar sin recargar la página.
 *
 * 2. COMPONENTES DE ROUTER:
 * - <Router>: Envuelve toda la aplicación para habilitar la navegación.
 * - <Routes>: Evalúa las rutas disponibles.
 * - <Route>: Relaciona una URL (path) con un componente (element).
 *
 * 3. ESCALABILIDAD:
 * - Cada pantalla real vive en /pages
 * - Los placeholders se reemplazarán por componentes reales más adelante
 */
