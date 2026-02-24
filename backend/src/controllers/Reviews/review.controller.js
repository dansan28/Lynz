import { Review } from "../../models/index.js";

export const getHotReviews = async (req, res, next) => {
  try {
    const reviews = await Review.findAll({
      where: { isHotTake: true },
      order: [['createdAt', 'DESC']],
      limit: 10
    });

    res.json({
      success: true,
      reviews: reviews || []
    });
  } catch (error) {
    console.error('Error al obtener hot reviews:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener reseñas: ' + error.message,
      reviews: []
    });
  }
};

export const getPopularReviews = async (req, res, next) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const reviews = await Review.findAll({
      order: [['rating', 'DESC']],
      limit: 10
    });

    res.json({
      success: true,
      reviews: reviews || []
    });
  } catch (error) {
    console.error('Error al obtener popular reviews:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener reseñas populares: ' + error.message,
      reviews: []
    });
  }
};

export const getRecentReviews = async (req, res, next) => {
  try {
    const reviews = await Review.findAll({
      order: [['createdAt', 'DESC']],
      limit: 10
    });

    res.json({
      success: true,
      reviews: reviews || []
    });
  } catch (error) {
    console.error('Error al obtener recent reviews:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener reseñas recientes: ' + error.message,
      reviews: []
    });
  }
};

export const createReview = async (req, res, next) => {
  try {
    const { userId, content, rating, title, artist, image, isHotTake } = req.body;

    const review = await Review.create({
      userId,
      content,
      rating,
      title,
      artist,
      image,
      isHotTake: isHotTake || false
    });

    res.status(201).json({
      success: true,
      review
    });
  } catch (error) {
    console.error('Error al crear review:', error);
    res.status(400).json({
      success: false,
      message: 'Error al crear reseña: ' + error.message
    });
  }
};

export const getReviewById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const review = await Review.findByPk(id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Reseña no encontrada'
      });
    }

    res.json({
      success: true,
      review
    });
  } catch (error) {
    console.error('Error al obtener review:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener reseña: ' + error.message
    });
  }
};

export const updateReview = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const review = await Review.findByPk(id);
    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Reseña no encontrada'
      });
    }

    await review.update(updates);

    res.json({
      success: true,
      review
    });
  } catch (error) {
    console.error('Error al actualizar review:', error);
    res.status(400).json({
      success: false,
      message: 'Error al actualizar reseña: ' + error.message
    });
  }
};

export const deleteReview = async (req, res, next) => {
  try {
    const { id } = req.params;
    const review = await Review.findByPk(id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Reseña no encontrada'
      });
    }

    await review.destroy();

    res.json({
      success: true,
      message: 'Reseña eliminada correctamente'
    });
  } catch (error) {
    console.error('Error al eliminar review:', error);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar reseña: ' + error.message
    });
  }
};
