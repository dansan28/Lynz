const bcrypt = require('bcryptjs');
const AuthStrategy = require('./AuthStrategy');

class LocalAuthStrategy extends AuthStrategy {
  constructor(userRepository, tokenFactory) {
    super();
    this.userRepository = userRepository;
    this.tokenFactory = tokenFactory;
    this.strategyName = 'local';
  }

  async authenticate(credentials) {
    const { email, password } = credentials;

    if (!email || !password) {
      throw new Error('Email y contraseña son requeridos');
    }

    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw new Error('Usuario no encontrado');
    }

    const isPasswordValid = await this._verifyPassword(password, user.password);

    if (!isPasswordValid) {
      throw new Error('Contraseña incorrecta');
    }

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
      user: this._sanitizeUser(user),
      accessToken,
      refreshToken,
      strategy: this.strategyName
    };
  }

  async verify(token) {
    try {
      const decoded = this.tokenFactory.verifyToken(token);
      return decoded;
    } catch (error) {
      throw new Error(`Token inválido: ${error.message}`);
    }
  }

  async refresh(refreshToken) {
    try {
      const decoded = this.tokenFactory.verifyToken(refreshToken);

      const user = await this.userRepository.findById(decoded.userId);

      if (!user) {
        throw new Error('Usuario no encontrado');
      }

      const accessToken = this.tokenFactory.createToken({
        userId: user.id,
        email: user.email,
        username: user.username,
        role: user.role || 'user'
      });

      return {
        accessToken,
        strategy: this.strategyName
      };
    } catch (error) {
      throw new Error(`No se puede refrescar el token: ${error.message}`);
    }
  }

  async _verifyPassword(password, hashedPassword) {
    try {
      return await bcrypt.compare(password, hashedPassword);
    } catch (error) {
      throw new Error(`Error al verificar contraseña: ${error.message}`);
    }
  }

  _sanitizeUser(user) {
    const { password, ...sanitized } = user.dataValues || user;
    return sanitized;
  }
}

module.exports = LocalAuthStrategy;
