import BaseRepository from './BaseRepository.js';

class ReviewRepository extends BaseRepository {
  constructor(reviewModel) {
    super(reviewModel);
  }

  async findByUserId(userId, options = {}) {
    try {
      return await this.findAll({
        where: { userId },
        ...options
      });
    } catch (error) {
      throw new Error(`Error al buscar reseñas del usuario: ${error.message}`);
    }
  }

  async findHotReviews(options = {}) {
    try {
      return await this.findAll({
        where: { isHotTake: true },
        order: [['createdAt', 'DESC']],
        ...options
      });
    } catch (error) {
      throw new Error(`Error al obtener hot takes: ${error.message}`);
    }
  }

  async findPopularReviews(startDate, endDate, options = {}) {
    try {
      return await this.findAll({
        where: {
          createdAt: {
            [this.model.sequelize.Sequelize.Op.between]: [startDate, endDate]
          }
        },
        order: [['rating', 'DESC']],
        ...options
      });
    } catch (error) {
      throw new Error(`Error al obtener reseñas populares: ${error.message}`);
    }
  }

  async createReview(reviewData) {
    try {
      if (!reviewData.userId || !reviewData.content || reviewData.rating === undefined) {
        throw new Error('Datos incompletos para crear reseña');
      }

      if (reviewData.rating < 1 || reviewData.rating > 5) {
        throw new Error('La calificación debe estar entre 1 y 5');
      }

      return await this.create(reviewData);
    } catch (error) {
      throw new Error(`Error al crear reseña: ${error.message}`);
    }
  }

  async updateReview(reviewId, updates) {
    try {
      if (updates.rating !== undefined) {
        if (updates.rating < 1 || updates.rating > 5) {
          throw new Error('La calificación debe estar entre 1 y 5');
        }
      }

      await this.update(updates, { id: reviewId });
      return await this.findById(reviewId);
    } catch (error) {
      throw new Error(`Error al actualizar reseña: ${error.message}`);
    }
  }

  async findRecentReviews(limit = 10) {
    try {
      return await this.findAll({
        order: [['createdAt', 'DESC']],
        limit
      });
    } catch (error) {
      throw new Error(`Error al obtener reseñas recientes: ${error.message}`);
    }
  }

  async countByUserId(userId) {
    try {
      return await this.count({ userId });
    } catch (error) {
      throw new Error(`Error al contar reseñas: ${error.message}`);
    }
  }

  async hasUserReviewedEntity(userId, entityType, entityId) {
    try {
      return await this.exists({
        userId,
        entityType,
        entityId
      });
    } catch (error) {
      throw new Error(`Error al verificar reseña: ${error.message}`);
    }
  }

  async getEntityAverageRating(entityType, entityId) {
    try {
      const result = await this.model.findAll({
        attributes: [
          [this.model.sequelize.fn('AVG', this.model.sequelize.col('rating')), 'avgRating']
        ],
        where: { entityType, entityId },
        raw: true
      });

      return result[0]?.avgRating || 0;
    } catch (error) {
      throw new Error(`Error al obtener calificación promedio: ${error.message}`);
    }
  }
}

export default ReviewRepository;
