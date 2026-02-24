import { Router } from 'express';
import { getHotReviews, getPopularReviews, getRecentReviews, createReview, getReviewById, updateReview, deleteReview } from '../../controllers/Reviews/review.controller.js';

const router = Router();

router.get('/hot', getHotReviews);
router.get('/popular', getPopularReviews);
router.get('/recent', getRecentReviews);
router.get('/:id', getReviewById);

router.post('/', createReview);
router.put('/:id', updateReview);
router.delete('/:id', deleteReview);

export default router;
