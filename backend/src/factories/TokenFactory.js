const jwt = require('jsonwebtoken');

class TokenFactory {
  constructor(secret, expiresIn = 3600) {
    if (new.target === TokenFactory) {
      throw new TypeError(
        'TokenFactory es una clase abstracta y no puede ser instanciada directamente'
      );
    }
    this.secret = secret;
    this.expiresIn = expiresIn;
  }

  createToken(payload) {
    throw new Error('createToken() debe ser implementado por subclases');
  }

  _signToken(payload, options = {}) {
    return jwt.sign(payload, this.secret, {
      expiresIn: this.expiresIn,
      ...options
    });
  }

  verifyToken(token) {
    try {
      return jwt.verify(token, this.secret);
    } catch (error) {
      throw new Error(`Token inválido: ${error.message}`);
    }
  }

  decodeToken(token) {
    return jwt.decode(token);
  }
}

module.exports = TokenFactory;
