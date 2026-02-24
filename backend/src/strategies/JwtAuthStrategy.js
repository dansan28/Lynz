const AuthStrategy = require('./AuthStrategy');

class JwtAuthStrategy extends AuthStrategy {
  constructor(userRepository, tokenFactory) {
    super();
    this.userRepository = userRepository;
    this.tokenFactory = tokenFactory;
    this.strategyName = 'jwt';
  }

  async authenticate(credentials) {
    throw new Error(
      'JWT Strategy no utiliza authenticate(). Use verify() en su lugar.'
    );
  }

  async verify(token) {
    try {
      const decoded = this.tokenFactory.verifyToken(token);

      const user = await this.userRepository.findById(decoded.userId);

      if (!user) {
        throw new Error('Usuario no encontrado');
      }

      return {
        ...decoded,
        user: this._sanitizeUser(user),
        strategy: this.strategyName
      };
    } catch (error) {
      throw new Error(`Token JWT inválido: ${error.message}`);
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

  decodeWithoutVerification(token) {
    return this.tokenFactory.decodeToken(token);
  }

  _sanitizeUser(user) {
    const { password, ...sanitized } = user.dataValues || user;
    return sanitized;
  }
}

module.exports = JwtAuthStrategy;
