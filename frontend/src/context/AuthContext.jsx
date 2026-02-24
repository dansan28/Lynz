import React, { createContext, useState, useEffect } from 'react';
import { authService } from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (token && !user) {
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, [token, user]);

  const login = async (email, password) => {
    setError(null);
    try {
      const response = await authService.login(email, password);
      if (response.success || response.accessToken) {
        const userData = response.user || response;
        const accessToken = response.accessToken || response.token;
        
        setUser(userData);
        setToken(accessToken);
        localStorage.setItem('token', accessToken);
        return { success: true };
      } else {
        throw new Error(response.message || 'Error al iniciar sesión');
      }
    } catch (err) {
      const errorMsg = err.message || 'Error al iniciar sesión';
      setError(errorMsg);
      return { success: false, message: errorMsg };
    }
  };

  const register = async (email, username, password) => {
    setError(null);
    try {
      const response = await authService.register(email, username, password);
      if (response.success || response.accessToken) {
        const userData = response.user || response;
        const accessToken = response.accessToken || response.token;
        
        setUser(userData);
        setToken(accessToken);
        localStorage.setItem('token', accessToken);
        return { success: true };
      } else {
        throw new Error(response.message || 'Error al registrarse');
      }
    } catch (err) {
      const errorMsg = err.message || 'Error al registrarse';
      setError(errorMsg);
      return { success: false, message: errorMsg };
    }
  };

  const logout = async () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    await authService.logout();
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, error, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
