import { Review, Product, User } from '../models/index.js';

export const addReview = async (userId, { productId, rating, comment }) => {
  const product = await Product.findByPk(productId);
  if (!product) {
    throw new Error('Product not found');
  }

  // Optional: Check if user already reviewed
  const existingReview = await Review.findOne({ where: { userId, productId } });
  if (existingReview) {
    // Update review
    existingReview.rating = rating;
    existingReview.comment = comment;
    await existingReview.save();
    return existingReview;
  }

  return await Review.create({ userId, productId, rating, comment });
};

export const getProductReviews = async (productId) => {
  return await Review.findAll({
    where: { productId },
    order: [['createdAt', 'DESC']],
    include: [{ model: User, as: 'user', attributes: ['id', 'name'] }]
  });
};

export const deleteReview = async (reviewId, userId, userRole) => {
  const review = await Review.findByPk(reviewId);
  if (!review) {
    throw new Error('Review not found');
  }

  // Only the review creator or an admin can delete it
  if (review.userId !== userId && userRole !== 'admin') {
    throw new Error('Unauthorized to delete this review');
  }

  await review.destroy();
  return { message: 'Review deleted successfully' };
};

export const getLatestReviews = async () => {
  return await Review.findAll({
    order: [['createdAt', 'DESC']],
    limit: 5,
    include: [
      { model: User, as: 'user', attributes: ['id', 'name'] },
      { model: Product, as: 'product', attributes: ['id', 'name', 'slug', 'imageUrl'] }
    ]
  });
};
