import React, { useState } from 'react';
import { Link } from 'react-router-dom';
// Asegúrate de que lucide-react esté instalado (npm install lucide-react)
import { Search, Mail, User, LogIn, Bell, Menu, Music, Trophy } from 'lucide-react';
import '../styles/Navbar.css';

// --- INTENTO DE IMPORTACIÓN ---
// Si estos archivos fallan, React pondrá la pantalla en blanco.
// Si no tienes el archivo Sidebar.jsx en la carpeta components, cámbialo.
import Sidebar from './Sidebar'; 

// He comentado estos dos por si acaso el error está ahí. 
// Pruébalo así primero, y si funciona, descoméntalos uno por uno.
// import LoginModal from './LoginModal';
// import RegisterModal from './RegisterModal';

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-content-wrapper">
          
          {/* IZQUIERDA: Menú y Logo */}
          <div className="nav-group-left">
            <button 
              className="menu-toggle-btn" 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              <Menu size={24} />
            </button>
            <Link to="/" className="logo">Musicahh</Link>
          </div>

          {/* CENTRO: Buscador */}
          <div className="nav-group-center">
            <div className="search-bar-container">
              <Search size={18} className="search-icon" />
              <input type="text" placeholder="Buscar..." className="search-input-field" />
            </div>
          </div>

          {/* DERECHA: Navegación pegada al borde */}
          <div className="nav-group-right">
            <div className="desktop-links">
              <button className="nav-link-item">
                <LogIn size={18} />
                <span>Iniciar Sesión</span>
              </button>
              
              <Link to="/profile" className="nav-link-item">
                <User size={18} />
                <span>Mi Perfil</span>
              </Link>

              <Link to="/recommendations" className="nav-link-item">
                <Music size={18} />
                <span>Recomendaciones</span>
              </Link>

              <Link to="/tops" className="nav-link-item">
                <Trophy size={18} />
                <span>Tops</span>
              </Link>

              <button className="icon-btn-only"><Mail size={20} /></button>

              <Link to="/admin" className="nav-link-item mod-panel">
                <span>Panel de Moderadores</span>
              </Link>
            </div>
          </div>

        </div>
      </nav>

      {/* Solo renderiza el Sidebar si existe */}
      {Sidebar && <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />}
      
      {isSidebarOpen && <div className="sidebar-overlay-blur" onClick={() => setIsSidebarOpen(false)}></div>}
    </>
  );
};

export default Navbar;