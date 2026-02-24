import BaseRepository from './BaseRepository.js';

class UserRepository extends BaseRepository {
  constructor(userModel) {
    super(userModel);
  }

  async findByEmail(email) {
    try {
      return await this.findOne({ email });
    } catch (error) {
      throw new Error(`Error al buscar usuario por email: ${error.message}`);
    }
  }

  async findByUsername(username) {
    try {
      return await this.findOne({ username });
    } catch (error) {
      throw new Error(`Error al buscar usuario por username: ${error.message}`);
    }
  }

  async createUser(userData) {
    try {
      const user = await this.create(userData);
      return this._sanitizeUser(user);
    } catch (error) {
      throw new Error(`Error al crear usuario: ${error.message}`);
    }
  }

  async findFollowing(userId, options = {}) {
    try {
      return await this.findAll({
        include: [
          {
            association: 'follows',
            where: { followerId: userId },
            through: { attributes: [] }
          }
        ],
        ...options
      });
    } catch (error) {
      throw new Error(`Error al obtener seguidos: ${error.message}`);
    }
  }

  async findFollowers(userId, options = {}) {
    try {
      return await this.findAll({
        include: [
          {
            association: 'followedBy',
            where: { followingId: userId },
            through: { attributes: [] }
          }
        ],
        ...options
      });
    } catch (error) {
      throw new Error(`Error al obtener seguidores: ${error.message}`);
    }
  }

  async updateUser(userId, updates) {
    try {
      const { password, ...safeUpdates } = updates;

      await this.update(safeUpdates, { id: userId });
      return await this.findById(userId);
    } catch (error) {
      throw new Error(`Error al actualizar usuario: ${error.message}`);
    }
  }

  async deleteUser(userId) {
    try {
      return await this.deleteById(userId);
    } catch (error) {
      throw new Error(`Error al eliminar usuario: ${error.message}`);
    }
  }

  async emailExists(email) {
    try {
      return await this.exists({ email });
    } catch (error) {
      throw new Error(`Error al verificar email: ${error.message}`);
    }
  }

  async usernameExists(username) {
    try {
      return await this.exists({ username });
    } catch (error) {
      throw new Error(`Error al verificar username: ${error.message}`);
    }
  }

  _sanitizeUser(user) {
    if (!user) return null;
    const { password, ...sanitized } = user.dataValues || user;
    return sanitized;
  }
}

export default UserRepository;
