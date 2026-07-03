import * as cartService from '../services/cartService.js';

export const getCart = async (req, res) => {
  try {
    const items = await cartService.getCart(req.user.id);
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const item = await cartService.addToCart(req.user.id, { productId, quantity });
    res.status(201).json({ message: 'Product added to cart', item });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    const item = await cartService.updateCartItem(req.user.id, req.params.id, { quantity });
    res.status(200).json({ message: 'Cart item updated', item });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const removeItem = async (req, res) => {
  try {
    const result = await cartService.removeCartItem(req.user.id, req.params.id);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const clear = async (req, res) => {
  try {
    const result = await cartService.clearCart(req.user.id);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCartCount = async (req, res) => {
  try {
    const items = await cartService.getCart(req.user.id);
    const count = items.reduce((acc, item) => acc + item.quantity, 0);
    res.status(200).json({ count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
