import { sequelize, Order, OrderItem, Product, Cart, Voucher, User } from '../models/index.js';
import { validateVoucher } from './voucherService.js';

export const createOrder = async (userId, { shippingAddress, phoneNumber, paymentMethod, voucherCode }) => {
  const transaction = await sequelize.transaction();

  try {
    // 1. Get cart items
    const cartItems = await Cart.findAll({
      where: { userId },
      include: [{ model: Product, as: 'product' }],
      transaction
    });

    if (!cartItems || cartItems.length === 0) {
      throw new Error('Your cart is empty');
    }

    // 2. Validate stock and calculate total amount
    let totalAmount = 0;
    const itemsToCreate = [];

    for (const item of cartItems) {
      const product = item.product;
      if (!product) {
        throw new Error('Product not found in system');
      }

      if (product.stock < item.quantity) {
        throw new Error(`Insufficient stock for product: ${product.name}. Available: ${product.stock}`);
      }

      const itemTotal = parseFloat(product.price) * item.quantity;
      totalAmount += itemTotal;

      itemsToCreate.push({
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
        productInstance: product // Keep instance to update stock later
      });
    }

    // 3. Apply Voucher if applicable
    let voucherId = null;
    let discountAmount = 0;

    if (voucherCode) {
      try {
        const voucherDetails = await validateVoucher(voucherCode, totalAmount);
        voucherId = voucherDetails.voucherId;
        discountAmount = voucherDetails.discountAmount;

        // Increment voucher usage
        const voucher = await Voucher.findByPk(voucherId, { transaction });
        voucher.usageCount += 1;
        await voucher.save({ transaction });
      } catch (err) {
        // If voucher fails validation, abort transaction
        throw new Error(`Voucher error: ${err.message}`);
      }
    }

    const finalAmount = totalAmount - discountAmount;

    // 4. Create Order record
    const order = await Order.create({
      userId,
      voucherId,
      totalAmount,
      discountAmount,
      finalAmount,
      shippingAddress,
      phoneNumber,
      paymentMethod,
      status: 'pending',
      paymentStatus: 'pending'
    }, { transaction });

    // 5. Create OrderItem records & decrement product stock
    for (const item of itemsToCreate) {
      await OrderItem.create({
        orderId: order.id,
        productId: item.productId,
        quantity: item.quantity,
        price: item.price
      }, { transaction });

      // Update product stock
      const product = item.productInstance;
      product.stock -= item.quantity;
      await product.save({ transaction });
    }

    // 6. Clear user cart
    await Cart.destroy({ where: { userId }, transaction });

    // Commit transaction
    await transaction.commit();
    return order;
  } catch (error) {
    // Rollback transaction on failure
    await transaction.rollback();
    throw error;
  }
};

export const getUserOrders = async (userId) => {
  return await Order.findAll({
    where: { userId },
    order: [['createdAt', 'DESC']],
    include: [
      {
        model: OrderItem,
        as: 'items',
        include: [{ model: Product, as: 'product', attributes: ['id', 'name', 'imageUrl'] }]
      }
    ]
  });
};

export const getOrderById = async (id, userId = null) => {
  const where = { id };
  if (userId) {
    where.userId = userId;
  }

  const order = await Order.findOne({
    where,
    include: [
      { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
      { model: Voucher, as: 'voucher', attributes: ['id', 'code', 'discountValue', 'discountType'] },
      {
        model: OrderItem,
        as: 'items',
        include: [{ model: Product, as: 'product' }]
      }
    ]
  });

  if (!order) {
    throw new Error('Order not found');
  }

  return order;
};

export const getAllOrders = async () => {
  return await Order.findAll({
    order: [['createdAt', 'DESC']],
    include: [
      { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
      {
        model: OrderItem,
        as: 'items',
        include: [{ model: Product, as: 'product', attributes: ['id', 'name', 'imageUrl'] }]
      }
    ]
  });
};

export const updateOrderStatus = async (id, { status, paymentStatus }) => {
  const order = await Order.findByPk(id);
  if (!order) {
    throw new Error('Order not found');
  }

  const updates = {};
  if (status) updates.status = status;
  if (paymentStatus) updates.paymentStatus = paymentStatus;

  return await order.update(updates);
};
