const TokenFactory = require('./TokenFactory');

class RefreshTokenFactory extends TokenFactory {
  constructor(secret, expiresIn = '7d') {
    super(secret, expiresIn);
    this.tokenType = 'refresh';
  }

  createToken(payload) {
    if (!payload || typeof payload !== 'object') {
      throw new Error('El payload debe ser un objeto válido');
    }

    const enrichedPayload = {
      ...payload,
      type: this.tokenType,
      iat: Math.floor(Date.now() / 1000),
      tokenFamily: this._generateTokenFamily()
    };

    return this._signToken(enrichedPayload, {
      algorithm: 'HS256'
    });
  }

  verifyRefreshToken(token) {
    const decoded = this.verifyToken(token);

    if (decoded.type !== this.tokenType) {
      throw new Error('Tipo de token inválido. Se esperaba un refresh token');
    }

    return decoded;
  }


  _generateTokenFamily() {
    return `family_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}

module.exports = RefreshTokenFactory;
