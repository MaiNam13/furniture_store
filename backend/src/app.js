import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import path from 'path';

// Import routes
import authRoutes from './routes/authRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import productRoutes from './routes/productRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import voucherRoutes from './routes/voucherRoutes.js';
import contentRoutes from './routes/contentRoutes.js';

const app = express();

// Middlewares
app.use(cors({
  origin: true,
  credentials: true
}));
app.use(helmet({
  crossOriginResourcePolicy: false // Allow frontend to display images uploaded locally
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser());

// Static folder for file uploads
app.use('/uploads', express.static(path.resolve('src/uploads')));

// Test API Route
app.get('/api', (req, res) => {
  res.json({ message: 'Furniture Store API is running' });
});

import { authenticate } from './middleware/auth.js';

// Main API Routes
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/vouchers', voucherRoutes);
app.get('/api/users/profile', authenticate, (req, res) => {
  res.status(200).json(req.user);
});
app.use('/api', contentRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error'
  });
});

export default app;
