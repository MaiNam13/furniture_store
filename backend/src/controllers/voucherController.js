import * as voucherService from '../services/voucherService.js';

export const create = async (req, res) => {
  try {
    const voucher = await voucherService.createVoucher(req.body);
    res.status(201).json({ message: 'Voucher created successfully', voucher });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getAll = async (req, res) => {
  try {
    const includeExpired = req.query.includeExpired !== 'false';
    const vouchers = await voucherService.getAllVouchers(includeExpired);
    res.status(200).json(vouchers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getById = async (req, res) => {
  try {
    const voucher = await voucherService.getVoucherById(req.params.id);
    res.status(200).json(voucher);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const validate = async (req, res) => {
  try {
    const { code, orderAmount } = req.body;
    if (!code || !orderAmount) {
      return res.status(400).json({ message: 'Code and order amount are required' });
    }
    const result = await voucherService.validateVoucher(code, orderAmount);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const remove = async (req, res) => {
  try {
    const result = await voucherService.deleteVoucher(req.params.id);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getActive = async (req, res) => {
  try {
    const vouchers = await voucherService.getAllVouchers(false);
    res.status(200).json(vouchers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
