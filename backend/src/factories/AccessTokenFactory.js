const TokenFactory = require('./TokenFactory');

class AccessTokenFactory extends TokenFactory {
  constructor(secret, expiresIn = '15m') {
    super(secret, expiresIn);
    this.tokenType = 'access';
  }

  createToken(payload) {
    if (!payload || typeof payload !== 'object') {
      throw new Error('El payload debe ser un objeto válido');
    }

    const enrichedPayload = {
      ...payload,
      type: this.tokenType,
      iat: Math.floor(Date.now() / 1000)
    };

    return this._signToken(enrichedPayload, {
      algorithm: 'HS256'
    });
  }

  verifyAccessToken(token) {
    const decoded = this.verifyToken(token);

    if (decoded.type !== this.tokenType) {
      throw new Error('Tipo de token inválido. Se esperaba un access token');
    }

    return decoded;
  }
}

module.exports = AccessTokenFactory;
