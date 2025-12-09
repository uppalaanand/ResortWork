import express from 'express';
import { protect } from '../middleware/authMiddleware';
import { createReview, getRoomReviews, getBanquetReviews } from '../controllers/reviewController';
import upload from '../middleware/upload';

const router = express.Router();

router.route('/').post(protect as any, upload.array("photos", 5), createReview as any);
router.route('/room/:roomId').get(protect as any, getRoomReviews as any);
router.route('/banquet/:banquetId').get(protect as any, getBanquetReviews as any);

export default router;