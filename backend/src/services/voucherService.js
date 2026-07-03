import { Voucher } from '../models/index.js';
import { Op } from 'sequelize';

export const createVoucher = async (data) => {
  const existing = await Voucher.findOne({ where: { code: data.code.toUpperCase() } });
  if (existing) {
    throw new Error('Voucher code already exists');
  }
  return await Voucher.create({
    ...data,
    code: data.code.toUpperCase()
  });
};

export const getAllVouchers = async (includeExpired = true) => {
  if (includeExpired) {
    return await Voucher.findAll();
  }
  return await Voucher.findAll({
    where: {
      [Op.or]: [
        { expiresAt: null },
        { expiresAt: { [Op.gt]: new Date() } }
      ]
    }
  });
};

export const getVoucherById = async (id) => {
  const voucher = await Voucher.findByPk(id);
  if (!voucher) {
    throw new Error('Voucher not found');
  }
  return voucher;
};

export const validateVoucher = async (code, orderAmount) => {
  const voucher = await Voucher.findOne({ where: { code: code.toUpperCase() } });
  if (!voucher) {
    throw new Error('Invalid voucher code');
  }

  // Check expiration
  if (voucher.expiresAt && new Date(voucher.expiresAt) < new Date()) {
    throw new Error('Voucher has expired');
  }

  // Check usage limit
  if (voucher.usageLimit !== null && voucher.usageCount >= voucher.usageLimit) {
    throw new Error('Voucher usage limit reached');
  }

  // Check minimum order amount
  if (orderAmount < parseFloat(voucher.minOrderValue)) {
    throw new Error(`Minimum order value of $${voucher.minOrderValue} required for this voucher`);
  }

  // Calculate discount
  let discount = 0;
  if (voucher.discountType === 'percentage') {
    discount = (orderAmount * parseFloat(voucher.discountValue)) / 100;
    if (voucher.maxDiscount && discount > parseFloat(voucher.maxDiscount)) {
      discount = parseFloat(voucher.maxDiscount);
    }
  } else {
    discount = parseFloat(voucher.discountValue);
  }

  // Ensure discount is not greater than the order amount itself
  if (discount > orderAmount) {
    discount = orderAmount;
  }

  return {
    voucherId: voucher.id,
    code: voucher.code,
    discountType: voucher.discountType,
    discountValue: voucher.discountValue,
    discountAmount: discount
  };
};

export const deleteVoucher = async (id) => {
  const voucher = await Voucher.findByPk(id);
  if (!voucher) {
    throw new Error('Voucher not found');
  }
  await voucher.destroy();
  return { message: 'Voucher deleted successfully' };
};
