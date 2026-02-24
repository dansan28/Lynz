import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';

import Home from './pages/Home';
import Profile from './pages/profile';
import Moderators from './pages/Moderators';

function ProtectedRoute({ element }) {
  const { user, loading } = useAuth();

  if (loading) return <div style={{ padding: '100px', textAlign: 'center' }}>Cargando...</div>;
  
  if (!user) {
    return <div style={{ padding: '100px', textAlign: 'center' }}>
      Inicia sesión para acceder a esta página
    </div>;
  }

  return element;
}

function ModeratorRoute({ element }) {
  const { user, loading } = useAuth();

  if (loading) return <div style={{ padding: '100px', textAlign: 'center' }}>Cargando...</div>;
  
  if (!user || user.role !== 'moderator') {
    return <div style={{ padding: '100px', textAlign: 'center' }}>
      Solo los moderadores pueden acceder a esta página
    </div>;
  }

  return element;
}

function AppContent() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<ProtectedRoute element={<Profile />} />} />
        <Route path="/moderators" element={<ModeratorRoute element={<Moderators />} />} />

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
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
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
