import express from 'express';
import * as reviewController from '../controllers/reviewController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/latest', reviewController.getLatest);
router.get('/product/:productId', reviewController.getByProduct);
router.post('/', authenticate, reviewController.create);
router.delete('/:id', authenticate, reviewController.remove);

export default router;
