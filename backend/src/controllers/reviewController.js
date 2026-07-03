import * as reviewService from '../services/reviewService.js';

export const create = async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;
    const review = await reviewService.addReview(req.user.id, { productId, rating, comment });
    res.status(201).json({ message: 'Review added successfully', review });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getByProduct = async (req, res) => {
  try {
    const reviews = await reviewService.getProductReviews(req.params.productId);
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const remove = async (req, res) => {
  try {
    const result = await reviewService.deleteReview(req.params.id, req.user.id, req.user.role);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getLatest = async (req, res) => {
  try {
    const reviews = await reviewService.getLatestReviews();
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
