class AuthService {
  constructor(authStrategy, tokenFactory, userRepository) {
    this.authStrategy = authStrategy;
    this.tokenFactory = tokenFactory;
    this.userRepository = userRepository;
  }

  switchStrategy(newStrategy) {
    if (!newStrategy || typeof newStrategy.authenticate !== 'function') {
      throw new Error('La estrategia debe implementar el método authenticate()');
    }
    this.authStrategy = newStrategy;
  }

  async authenticate(credentials) {
    try {
      if (!credentials || typeof credentials !== 'object') {
        throw new Error('Credenciales inválidas');
      }

      const authResult = await this.authStrategy.authenticate(credentials);

      return {
        success: true,
        ...authResult
      };
    } catch (error) {
      throw new Error(`Error de autenticación: ${error.message}`);
    }
  }

  async verifyToken(token) {
    try {
      if (!token) {
        throw new Error('Token no proporcionado');
      }

      const verified = await this.authStrategy.verify(token);

      return {
        success: true,
        ...verified
      };
    } catch (error) {
      throw new Error(`Verificación de token fallida: ${error.message}`);
    }
  }

  async refreshToken(refreshToken) {
    try {
      if (!refreshToken) {
        throw new Error('Refresh token no proporcionado');
      }

      const result = await this.authStrategy.refresh(refreshToken);

      return {
        success: true,
        ...result
      };
    } catch (error) {
      throw new Error(`Error al refrescar token: ${error.message}`);
    }
  }

  async register(userData) {
    try {
      const { email, username, password } = userData;

      if (!email || !username || !password) {
        throw new Error('Email, username y contraseña son requeridos');
      }

      const emailExists = await this.userRepository.emailExists(email);
      const usernameExists = await this.userRepository.usernameExists(username);

      if (emailExists || usernameExists) {
        throw new Error('El email o username ya está registrado');
      }

      const bcrypt = require('bcryptjs');
      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await this.userRepository.createUser({
        email,
        username,
        password: hashedPassword
      });

      const accessToken = this.tokenFactory.createToken({
        userId: user.id,
        email: user.email,
        username: user.username,
        role: user.role || 'user'
      });

      const refreshToken = this.tokenFactory.createToken({
        userId: user.id,
        email: user.email
      });

      return {
        success: true,
        user,
        accessToken,
        refreshToken,
        message: 'Usuario registrado exitosamente'
      };
    } catch (error) {
      throw new Error(`Error en registro: ${error.message}`);
    }
  }

  async logout(token) {
    try {
      return {
        success: true,
        message: 'Logout exitoso'
      };
    } catch (error) {
      throw new Error(`Error en logout: ${error.message}`);
    }
  }

  async changePassword(userId, currentPassword, newPassword) {
    try {
      const user = await this.userRepository.findById(userId);

      if (!user) {
        throw new Error('Usuario no encontrado');
      }

      const bcrypt = require('bcryptjs');
      const isValid = await bcrypt.compare(currentPassword, user.password);

      if (!isValid) {
        throw new Error('Contraseña actual incorrecta');
      }

      const hashedPassword = await bcrypt.hash(newPassword, 10);

      await this.userRepository.updateUser(userId, {
        password: hashedPassword
      });

      return {
        success: true,
        message: 'Contraseña actualizada exitosamente'
      };
    } catch (error) {
      throw new Error(`Error al cambiar contraseña: ${error.message}`);
    }
  }

  getCurrentStrategy() {
    return this.authStrategy.strategyName || 'unknown';
  }
}

module.exports = AuthService;
