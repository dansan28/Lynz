import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Mail, User, LogIn, Bell, Menu, Music, Trophy, X, Home, Compass } from 'lucide-react';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-content-wrapper">
          
          {/* IZQUIERDA: Menú y Logo */}
          <div className="nav-group-left">
            <button className="menu-toggle-btn" onClick={() => setIsSidebarOpen(true)}>
              <Menu size={24} />
            </button>
            <Link to="/" className="logo">Lynz</Link>
          </div>

          {/* CENTRO: Buscador (Se mantiene limpio) */}
          <div className="nav-group-center">
            <div className="search-bar-container">
              <Search size={18} className="search-icon" />
              <input type="text" placeholder="Buscar..." className="search-input-field" />
            </div>
          </div>

          {/* DERECHA: Navegación (Aquí corregimos el amontonamiento) */}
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

      {/* SIDEBAR INTEGRADO (Para que no dé errores de archivo) */}
      <aside className={`sidebar-drawer ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <span className="logo">Lynz</span>
          <button className="close-menu" onClick={() => setIsSidebarOpen(false)}>
            <X size={24} />
          </button>
        </div>
        <div className="sidebar-content">
          <Link to="/" className="sidebar-link" onClick={() => setIsSidebarOpen(false)}>
            <Home size={20} /> Inicio
          </Link>
          <Link to="/recommendations" className="sidebar-link" onClick={() => setIsSidebarOpen(false)}>
            <Music size={20} /> Recomendaciones
          </Link>
          <Link to="/tops" className="sidebar-link" onClick={() => setIsSidebarOpen(false)}>
            <Trophy size={20} /> Tops
          </Link>
        </div>
      </aside>

      {isSidebarOpen && <div className="sidebar-overlay" onClick={() => setIsSidebarOpen(false)}></div>}
    </>
  );
};

export default Navbar;