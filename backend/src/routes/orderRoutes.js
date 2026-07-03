import express from 'express';
import * as orderController from '../controllers/orderController.js';
import { authenticate, isAdmin } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.post('/', orderController.create);
router.get('/my-orders', orderController.getMyOrders);
router.get('/all', isAdmin, orderController.getAll);
router.get('/:id', orderController.getDetails);
router.put('/:id/status', isAdmin, orderController.updateStatus);

export default router;
