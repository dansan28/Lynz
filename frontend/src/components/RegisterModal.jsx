import React from 'react';
import '../styles/RegisterModal.css';

const RegisterModal = ({ isOpen, onClose, onOpenLogin }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="login-modal" onClick={(e) => e.stopPropagation()}>
        <h2>Registrarse</h2>

        <form className="login-form">
          <input
            type="text"
            placeholder="Nombre de usuario"
            required
          />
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
          <input
            type="password"
            placeholder="Confirmar contraseña"
            required
          />
          <button type="submit">Registrarse</button>
        </form>

        <p className="register-text">
          ¿Ya tienes cuenta?{' '}
          <span onClick={onOpenLogin}>Inicia sesión</span>
        </p>
      </div>
    </div>
  );
};

export default RegisterModal;
