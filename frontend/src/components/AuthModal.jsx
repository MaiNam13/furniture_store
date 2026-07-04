import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginAsync, registerAsync, forgotPasswordAsync, resetPasswordAsync, clearError } from '../store/authSlice.js';
import './AuthModal.css';

export default function AuthModal({ isOpen, onClose, initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode); // 'login' or 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setPhone('');
      setOtp('');
      setFormError('');
      setSuccessMsg('');
      dispatch(clearError());
      
      // Prevent scrollbar layout shift (giật trang)
      const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      if (scrollBarWidth > 0) {
        document.body.style.paddingRight = `${scrollBarWidth}px`;
      }
    } else {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, [isOpen, initialMode, dispatch]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setSuccessMsg('');
    dispatch(clearError());

    if (mode === 'login') {
      if (!email || !password) {
        setFormError('Vui lòng nhập đầy đủ email và mật khẩu.');
        return;
      }

      const result = await dispatch(loginAsync({ email, password }));
      if (loginAsync.fulfilled.match(result)) {
        onClose();
      }
    } else if (mode === 'forgot') {
      if (!email) {
        setFormError('Vui lòng nhập email tài khoản.');
        return;
      }

      const result = await dispatch(forgotPasswordAsync({ email }));
      if (forgotPasswordAsync.fulfilled.match(result)) {
        const devOtpInfo = result.payload?.otp ? ` (Mã OTP thử nghiệm: ${result.payload.otp})` : '';
        setSuccessMsg(`Mã OTP đã được gửi về email của bạn.${devOtpInfo}`);
        setOtp('');
        setPassword('');
        setConfirmPassword('');
        setMode('verify-otp');
      }
    } else if (mode === 'verify-otp') {
      if (!otp || !password || !confirmPassword) {
        setFormError('Vui lòng điền đầy đủ mã OTP và mật khẩu mới.');
        return;
      }

      if (password !== confirmPassword) {
        setFormError('Mật khẩu xác nhận không khớp.');
        return;
      }

      if (password.length < 6) {
        setFormError('Mật khẩu phải chứa ít nhất 6 ký tự.');
        return;
      }

      const result = await dispatch(resetPasswordAsync({ email, otp, newPassword: password }));
      if (resetPasswordAsync.fulfilled.match(result)) {
        setSuccessMsg('Đặt lại mật khẩu thành công! Vui lòng đăng nhập lại.');
        setTimeout(() => {
          setMode('login');
          setPassword('');
          setConfirmPassword('');
          setSuccessMsg('');
        }, 2000);
      }
    } else {
      if (!name || !email || !password || !confirmPassword || !phone) {
        setFormError('Vui lòng điền đầy đủ tất cả thông tin.');
        return;
      }

      const phoneRegex = /^(0[3|5|7|8|9])([0-9]{8})$/;
      if (!phoneRegex.test(phone)) {
        setFormError('Số điện thoại không đúng định dạng Việt Nam (ví dụ: 0987654321).');
        return;
      }

      if (password !== confirmPassword) {
        setFormError('Mật khẩu xác nhận không khớp.');
        return;
      }

      if (password.length < 6) {
        setFormError('Mật khẩu phải chứa ít nhất 6 ký tự.');
        return;
      }

      const regResult = await dispatch(registerAsync({ name, email, password, phone }));
      if (registerAsync.fulfilled.match(regResult)) {
        setSuccessMsg('Đăng ký tài khoản thành công! Đang tiến hành đăng nhập...');
        
        // Auto login
        setTimeout(async () => {
          const loginResult = await dispatch(loginAsync({ email, password }));
          if (loginAsync.fulfilled.match(loginResult)) {
            onClose();
          } else {
            setMode('login');
            setSuccessMsg('');
          }
        }, 1500);
      }
    }
  };

  return (
    <div className="fixed top-20 left-0 right-0 bottom-0 z-40 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="auth-backdrop"
        onClick={onClose}
      ></div>

      {/* Modal Card */}
      <div className={`auth-card ${mode === 'register' ? 'max-w-[450px]' : 'max-w-[380px]'}`}>
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-[#8C5E3C] transition-colors p-1"
          aria-label="Close"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {/* Brand Header */}
        <h2 className="font-sans text-base font-bold tracking-[0.12em] text-[#8C5E3C] uppercase text-center mb-0.5">
          NỘI THẤT LƯƠNG PHÁT
        </h2>
        <p className="text-[9px] text-[#A09C9A] tracking-wider uppercase font-light mb-3.5 text-center">
          Elevating Interior Spaces
        </p>

        {/* Mode Title */}
        <div className="w-full text-center mb-3">
          <h3 className="font-sans text-xl font-semibold text-[#5C3D24] mb-0.5">
            {mode === 'login' && 'Đăng nhập'}
            {mode === 'register' && 'Đăng ký'}
            {mode === 'forgot' && 'Quên mật khẩu'}
            {mode === 'verify-otp' && 'Đặt lại mật khẩu'}
          </h3>
          <p className="text-[11px] text-[#726E6C] font-light">
            {mode === 'login' && 'Vui lòng điền thông tin để tiếp tục.'}
            {mode === 'register' && 'Nhập thông tin đăng ký tài khoản mới.'}
            {mode === 'forgot' && 'Nhập email để nhận mã xác thực OTP.'}
            {mode === 'verify-otp' && 'Nhập mã OTP từ email và mật khẩu mới.'}
          </p>
        </div>

        {/* Error/Success Feedbacks */}
        {formError && (
          <div className="w-full mb-3 p-2.5 bg-red-50 border-l-2 border-red-500 rounded text-red-700 text-xs font-medium">
            ⚠️ {formError}
          </div>
        )}

        {error && (
          <div className="w-full mb-3 p-2.5 bg-red-50 border-l-2 border-red-500 rounded text-red-700 text-xs font-medium">
            ⚠️ {error}
          </div>
        )}

        {successMsg && (
          <div className="w-full mb-3 p-2.5 bg-emerald-50 border-l-2 border-emerald-500 rounded text-emerald-700 text-xs font-medium whitespace-pre-line">
            ✓ {successMsg}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full space-y-2.5">
          {mode === 'register' && (
            /* Register Mode Grid Fields */
            <div className="w-full space-y-2.5">
              {/* Row 1: Name & Phone */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="auth-label">Họ và tên</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className="auth-input" 
                  />
                </div>
                <div>
                  <label className="auth-label">Số điện thoại</label>
                  <input 
                    type="tel" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0987654321"
                    className="auth-input" 
                  />
                </div>
              </div>

              {/* Row 2: Email */}
              <div>
                <label className="auth-label">Email</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="auth-input" 
                />
              </div>

              {/* Row 3: Password & Confirm Password */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="auth-label">Mật khẩu</label>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="auth-input" 
                  />
                </div>
                <div>
                  <label className="auth-label">Xác nhận mật khẩu</label>
                  <input 
                    type="password" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="auth-input" 
                  />
                </div>
              </div>
            </div>
          )}

          {mode === 'login' && (
            /* Login Mode Fields */
            <div className="w-full space-y-2.5">
              <div>
                <label className="auth-label">Email</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="auth-input" 
                />
              </div>

              <div>
                <div className="flex justify-between items-baseline mb-1">
                  <label className="auth-label">Mật khẩu</label>
                  <button 
                    type="button" 
                    onClick={() => setMode('forgot')}
                    className="text-[9px] font-bold text-[#726E6C] hover:text-[#8C5E3C] transition-colors uppercase tracking-wider"
                  >
                    Quên mật khẩu?
                  </button>
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="auth-input" 
                />
              </div>
            </div>
          )}

          {mode === 'forgot' && (
            /* Forgot Password Mode Field */
            <div className="w-full space-y-2.5">
              <div>
                <label className="auth-label">Email tài khoản</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="auth-input" 
                />
              </div>
            </div>
          )}

          {mode === 'verify-otp' && (
            /* Verify OTP & Reset Password Mode Fields */
            <div className="w-full space-y-2.5">
              <div>
                <label className="auth-label">Mã OTP (6 chữ số)</label>
                <input 
                  type="text" 
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                  maxLength="6"
                  className="auth-input" 
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="auth-label">Mật khẩu mới</label>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="auth-input" 
                  />
                </div>
                <div>
                  <label className="auth-label">Xác nhận mật khẩu</label>
                  <input 
                    type="password" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="auth-input" 
                  />
                </div>
              </div>
            </div>
          )}

          {/* Action Button */}
          <button 
            type="submit" 
            disabled={loading}
            className="auth-btn-submit"
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5 text-white mx-auto" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <>
                {mode === 'login' && 'ĐĂNG NHẬP'}
                {mode === 'register' && 'ĐĂNG KÝ'}
                {mode === 'forgot' && 'GỬI MÃ OTP'}
                {mode === 'verify-otp' && 'XÁC NHẬN ĐẶT LẠI'} <span className="text-base font-normal">→</span>
              </>
            )}
          </button>
        </form>

        {/* Divider & Google Login - only show in login/register modes */}
        {(mode === 'login' || mode === 'register') && (
          <>
            {/* Divider */}
            <div className="auth-divider">
              <div className="auth-divider-line"></div>
              <span className="auth-divider-text">
                HOẶC ĐĂNG {mode === 'login' ? 'NHẬP' : 'KÝ'} VỚI
              </span>
            </div>

            {/* Google Login */}
            <button className="auth-btn-google">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              GOOGLE
            </button>
          </>
        )}

        {/* Switch Link */}
        <div className="text-center mt-5">
          {mode === 'login' || mode === 'register' ? (
            <>
              <span className="text-xs text-[#726E6C] font-light">
                {mode === 'login' ? 'Chưa có tài khoản? ' : 'Đã có tài khoản? '}
              </span>
              <button 
                onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                className="text-xs font-bold text-[#8C5E3C] hover:underline uppercase tracking-wider"
              >
                {mode === 'login' ? 'ĐĂNG KÝ NGAY' : 'ĐĂNG NHẬP NGAY'}
              </button>
            </>
          ) : (
            <button 
              onClick={() => setMode('login')}
              className="text-xs font-bold text-[#8C5E3C] hover:underline uppercase tracking-wider flex items-center justify-center gap-1 mx-auto"
            >
              ← QUAY LẠI ĐĂNG NHẬP
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
