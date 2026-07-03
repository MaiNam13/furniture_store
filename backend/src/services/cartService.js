import { Cart, Product } from '../models/index.js';

export const addToCart = async (userId, { productId, quantity }) => {
  const product = await Product.findByPk(productId);
  if (!product) {
    throw new Error('Product not found');
  }

  if (product.stock < quantity) {
    throw new Error('Not enough product stock available');
  }

  let cartItem = await Cart.findOne({ where: { userId, productId } });
  if (cartItem) {
    const newQuantity = cartItem.quantity + parseInt(quantity);
    if (product.stock < newQuantity) {
      throw new Error(`Cannot add more items. Total requested quantity exceeds available stock (${product.stock}).`);
    }
    cartItem.quantity = newQuantity;
    await cartItem.save();
  } else {
    cartItem = await Cart.create({ userId, productId, quantity: parseInt(quantity) });
  }

  return cartItem;
};

export const getCart = async (userId) => {
  return await Cart.findAll({
    where: { userId },
    include: [{ model: Product, as: 'product' }]
  });
};

export const updateCartItem = async (userId, itemId, { quantity }) => {
  const cartItem = await Cart.findOne({ where: { id: itemId, userId } });
  if (!cartItem) {
    throw new Error('Cart item not found');
  }

  const product = await Product.findByPk(cartItem.productId);
  if (!product) {
    throw new Error('Associated product not found');
  }

  if (product.stock < quantity) {
    throw new Error(`Only ${product.stock} items are in stock`);
  }

  cartItem.quantity = parseInt(quantity);
  await cartItem.save();
  return cartItem;
};

export const removeCartItem = async (userId, itemId) => {
  const cartItem = await Cart.findOne({ where: { id: itemId, userId } });
  if (!cartItem) {
    throw new Error('Cart item not found');
  }
  await cartItem.destroy();
  return { message: 'Item removed from cart' };
};

export const clearCart = async (userId) => {
  await Cart.destroy({ where: { userId } });
  return { message: 'Cart cleared successfully' };
};
