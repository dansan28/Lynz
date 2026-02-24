import React from 'react';
import '../styles/LoginModal.css';

const LoginModal = ({ isOpen, onClose, onOpenRegister }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="login-modal" onClick={(e) => e.stopPropagation()}>
        <h2>Iniciar sesión</h2>

        <form className="login-form">
          <input
            type="email"
            placeholder="Correo electrónico"
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            required
          />
          <button type="submit">Entrar</button>
        </form>

        <p className="register-text">
          ¿No tienes cuenta?{' '}
          <span onClick={onOpenRegister}>Regístrate</span>
        </p>
      </div>
    </div>
  );
};

export default LoginModal;
