import express from 'express';
import * as productController from '../controllers/productController.js';
import { authenticate, isAdmin } from '../middleware/auth.js';
import upload from '../utils/uploader.js';

const router = express.Router();

router.get('/', productController.getAll);
router.get('/featured', productController.getFeatured);
router.get('/new', productController.getNew);
router.get('/best-seller', productController.getBestSeller);
router.get('/sale', productController.getSale);
router.get('/search', productController.search);
router.get('/suggestions', productController.suggestions);
router.get('/slug/:slug', productController.getBySlug);
router.get('/:id', productController.getById);

router.post('/', authenticate, isAdmin, upload.single('image'), productController.create);
router.put('/:id', authenticate, isAdmin, upload.single('image'), productController.update);
router.delete('/:id', authenticate, isAdmin, productController.remove);

export default router;
