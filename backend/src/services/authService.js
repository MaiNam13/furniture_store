import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
import { sendOTPEmail } from '../utils/mailSender.js';

const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key';

export const registerUser = async ({ name, email, password, phone, role }) => {
  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    throw new Error('Email này đã được đăng ký.');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    phone,
    role: role || 'user'
  });

  // Exclude password from returned object
  const userJson = user.toJSON();
  delete userJson.password;
  return userJson;
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new Error('Email hoặc mật khẩu không chính xác.');
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new Error('Email hoặc mật khẩu không chính xác.');
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  const userJson = user.toJSON();
  delete userJson.password;

  return { user: userJson, token };
};

export const getUserProfile = async (userId) => {
  const user = await User.findByPk(userId, {
    attributes: { exclude: ['password'] }
  });
  if (!user) {
    throw new Error('Không tìm thấy người dùng.');
  }
  return user;
};

export const forgotPassword = async ({ email }) => {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new Error('Email không tồn tại trên hệ thống');
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  user.otpCode = otp;
  user.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes expiration
  await user.save();

  const mailResult = await sendOTPEmail(email, otp);
  return {
    message: 'Mã OTP đã được gửi về email của bạn.',
    ...(mailResult.sent ? {} : { otp })
  };
};

export const resetPassword = async ({ email, otp, newPassword }) => {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new Error('Email không tồn tại trên hệ thống');
  }

  if (!user.otpCode || user.otpCode !== otp.toString()) {
    throw new Error('Mã OTP không chính xác');
  }

  if (new Date() > new Date(user.otpExpiresAt)) {
    throw new Error('Mã OTP đã hết hạn. Vui lòng yêu cầu mã mới');
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);
  user.password = hashedPassword;
  user.otpCode = null;
  user.otpExpiresAt = null;
  await user.save();

  return { message: 'Đặt lại mật khẩu thành công. Vui lòng đăng nhập lại.' };
};
