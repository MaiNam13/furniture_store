import express from 'express';
import * as cartController from '../controllers/cartController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All cart routes require user login
router.use(authenticate);

router.get('/', cartController.getCart);
router.get('/count', cartController.getCartCount);
router.post('/', cartController.addToCart);
router.delete('/clear', cartController.clear);
router.put('/:id', cartController.updateItem);
router.delete('/:id', cartController.removeItem);

export default router;
