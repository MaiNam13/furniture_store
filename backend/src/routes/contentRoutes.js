import express from 'express';
import * as contentController from '../controllers/contentController.js';
import { authenticate, isAdmin } from '../middleware/auth.js';
import upload from '../utils/uploader.js';

const router = express.Router();

// ==========================================
// BANNERS
// ==========================================
router.get('/banners', contentController.getBanners);
router.post('/banners', authenticate, isAdmin, upload.single('image'), contentController.createBanner);
router.put('/banners/:id', authenticate, isAdmin, upload.single('image'), contentController.updateBanner);
router.delete('/banners/:id', authenticate, isAdmin, contentController.deleteBanner);

// ==========================================
// BLOGS
// ==========================================
router.get('/blogs', contentController.getBlogs);
router.get('/blogs/latest', contentController.getLatestBlogs);
router.get('/home/statistics', contentController.getHomeStatistics);
router.get('/blogs/slug/:slug', contentController.getBlogBySlug);
router.get('/blogs/:id', contentController.getBlogById);
router.post('/blogs', authenticate, isAdmin, upload.single('image'), contentController.createBlog);
router.put('/blogs/:id', authenticate, isAdmin, upload.single('image'), contentController.updateBlog);
router.delete('/blogs/:id', authenticate, isAdmin, contentController.deleteBlog);

// ==========================================
// SHOWROOMS
// ==========================================
router.get('/showrooms', contentController.getShowrooms);
router.post('/showrooms', authenticate, isAdmin, contentController.createShowroom);
router.put('/showrooms/:id', authenticate, isAdmin, contentController.updateShowroom);
router.delete('/showrooms/:id', authenticate, isAdmin, contentController.deleteShowroom);

export default router;
