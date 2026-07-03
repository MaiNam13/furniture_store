import * as orderService from '../services/orderService.js';

export const create = async (req, res) => {
  try {
    const { shippingAddress, phoneNumber, paymentMethod, voucherCode } = req.body;
    const order = await orderService.createOrder(req.user.id, {
      shippingAddress,
      phoneNumber,
      paymentMethod,
      voucherCode
    });
    res.status(201).json({ message: 'Order created successfully', order });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await orderService.getUserOrders(req.user.id);
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDetails = async (req, res) => {
  try {
    const userId = req.user.role === 'admin' ? null : req.user.id;
    const order = await orderService.getOrderById(req.params.id, userId);
    res.status(200).json(order);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const getAll = async (req, res) => {
  try {
    const orders = await orderService.getAllOrders();
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateStatus = async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;
    const order = await orderService.updateOrderStatus(req.params.id, { status, paymentStatus });
    res.status(200).json({ message: 'Order status updated successfully', order });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
