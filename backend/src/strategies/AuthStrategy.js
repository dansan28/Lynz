class AuthStrategy {
  constructor() {
    if (new.target === AuthStrategy) {
      throw new TypeError(
        'AuthStrategy es una clase abstracta y no puede ser instanciada directamente'
      );
    }
  }

  async authenticate(credentials) {
    throw new Error('authenticate() debe ser implementado por subclases');
  }

  async verify(token) {
    throw new Error('verify() debe ser implementado por subclases');
  }

  async refresh(refreshToken) {
    throw new Error('refresh() debe ser implementado por subclases');
  }
}

module.exports = AuthStrategy;
