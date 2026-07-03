import express from 'express';
import * as voucherController from '../controllers/voucherController.js';
import { authenticate, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Publicly validate a voucher for checkout
router.post('/validate', voucherController.validate);
router.get('/active', voucherController.getActive);

// Admin-only voucher list/creation/deletion
router.get('/', authenticate, isAdmin, voucherController.getAll);
router.get('/:id', authenticate, isAdmin, voucherController.getById);
router.post('/', authenticate, isAdmin, voucherController.create);
router.delete('/:id', authenticate, isAdmin, voucherController.remove);

export default router;
