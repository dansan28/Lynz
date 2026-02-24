import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Mail, User, LogIn, Bell, Menu, Music, Trophy, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import '../styles/Navbar.css';
import Sidebar from './Sidebar';
import LoginModal from './LoginModal';
import RegisterModal from './RegisterModal';

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const { user, logout } = useAuth();

  const handleLoginClick = () => {
    setLoginOpen(true);
  };

  const handleLogout = async () => {
    await logout();
  };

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
            <Link to="/" className="logo">Lynz</Link>
          </div>

          {/* CENTRO: Buscador */}
          <div className="nav-group-center">
            <div className="search-bar-container">
              <Search size={18} className="search-icon" />
              <input type="text" placeholder="Buscar..." className="search-input-field" />
            </div>
          </div>

          <div className="nav-group-right">
            <div className="desktop-links">
              {!user ? (
                <>
                  <button 
                    className="nav-link-item"
                    onClick={handleLoginClick}
                  >
                    <LogIn size={18} />
                    <span>Iniciar Sesión</span>
                  </button>
                </>
              ) : (
                <>
                  <span style={{ color: '#fff', marginRight: '15px' }}>
                    Hola, {user.username || user.email}
                  </span>
                  <Link to="/profile" className="nav-link-item">
                    <User size={18} />
                    <span>Mi Perfil</span>
                  </Link>

                  <button 
                    className="nav-link-item"
                    onClick={handleLogout}
                  >
                    <LogOut size={18} />
                    <span>Cerrar Sesión</span>
                  </button>
                </>
              )}

              <Link to="/recommendations" className="nav-link-item">
                <Music size={18} />
                <span>Recomendaciones</span>
              </Link>

              <Link to="/tops" className="nav-link-item">
                <Trophy size={18} />
                <span>Tops</span>
              </Link>

              <button className="icon-btn-only"><Mail size={20} /></button>

              {user && user.role === 'moderator' && (
                <Link to="/moderators" className="nav-link-item mod-panel">
                  <span>Panel de Moderadores</span>
                </Link>
              )}
            </div>
          </div>

        </div>
      </nav>

      {Sidebar && <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />}
      {isSidebarOpen && <div className="sidebar-overlay-blur" onClick={() => setIsSidebarOpen(false)}></div>}
      
      <LoginModal 
        isOpen={loginOpen} 
        onClose={() => setLoginOpen(false)}
        onOpenRegister={() => {
          setLoginOpen(false);
          setRegisterOpen(true);
        }}
      />
      
      <RegisterModal 
        isOpen={registerOpen} 
        onClose={() => setRegisterOpen(false)}
        onOpenLogin={() => {
          setRegisterOpen(false);
          setLoginOpen(true);
        }}
      />
    </>
  );
};

export default Navbar;