import nodemailer from 'nodemailer';

export const sendOTPEmail = async (email, otp) => {
  try {
    const transporter = nodemailer.createTransport({
      service: process.env.MAIL_SERVICE || 'gmail',
      auth: {
        user: process.env.MAIL_USER || '',
        pass: process.env.MAIL_PASS || '',
      },
    });

    const mailOptions = {
      from: `"Nội Thất Lương Phát" <${process.env.MAIL_USER}>`,
      to: email,
      subject: 'Mã xác thực OTP - Khôi phục mật khẩu',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
          <h2 style="color: #8C5E3C; text-align: center;">Nội Thất Lương Phát</h2>
          <p>Xin chào,</p>
          <p>Bạn đã yêu cầu đặt lại mật khẩu cho tài khoản tại <strong>Nội Thất Lương Phát</strong>.</p>
          <p>Mã xác thực OTP của bạn là:</p>
          <div style="text-align: center; margin: 24px 0;">
            <span style="font-size: 32px; font-weight: bold; letter-spacing: 4px; color: #8C5E3C; border: 2px dashed #8C5E3C; padding: 10px 20px; border-radius: 4px; background-color: #FAF2EC;">
              ${otp}
            </span>
          </div>
          <p style="color: #777; font-size: 13px;">Mã OTP này có hiệu lực trong vòng 5 phút. Vui lòng không chia sẻ mã này với bất kỳ ai.</p>
          <hr style="border: none; border-top: 1px solid #eee;" />
          <p style="color: #999; font-size: 11px; text-align: center;">© 2026 Nội Thất Lương Phát. All rights reserved.</p>
        </div>
      `,
    };

    if (process.env.MAIL_USER && process.env.MAIL_PASS) {
      await transporter.sendMail(mailOptions);
      console.log(`[Email] OTP sent successfully to ${email}`);
      return { sent: true };
    } else {
      console.log(`\n======================================================`);
      console.log(`[DEV MODE] SMTP not configured. OTP for ${email} is: ${otp}`);
      console.log(`======================================================\n`);
      return { sent: false, otp }; // Return OTP for easy copy-pasting in development
    }
  } catch (error) {
    console.error('[Email Error] Failed to send email:', error.message);
    console.log(`\n======================================================`);
    console.log(`[FALLBACK] OTP for ${email} is: ${otp}`);
    console.log(`======================================================\n`);
    return { sent: false, error: error.message, otp };
  }
};
