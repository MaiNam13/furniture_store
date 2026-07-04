import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout, fetchProfileAsync } from '../store/authSlice.js';
import { fetchCartAsync } from '../store/cartSlice.js';
import AuthModal from './AuthModal.jsx';

export default function Navbar() {
  const { user, token } = useSelector(state => state.auth);
  const { items } = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [isAuthOpen, setIsAuthOpen] = React.useState(false);
  const [authMode, setAuthMode] = React.useState('login');

  React.useEffect(() => {
    if (token) {
      dispatch(fetchCartAsync());
      if (!user) {
        dispatch(fetchProfileAsync());
      }
    }
  }, [token, user, dispatch]);

  React.useEffect(() => {
    const handleOpenAuth = (e) => {
      if (e.detail) {
        setAuthMode(e.detail.mode || 'login');
      }
      setIsAuthOpen(true);
    };
    window.addEventListener('open-auth-modal', handleOpenAuth);
    return () => window.removeEventListener('open-auth-modal', handleOpenAuth);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/' && !location.hash;
    }
    if (path.startsWith('#')) {
      return location.hash === path;
    }
    return location.pathname === path;
  };

  const handleSearchClick = () => {
    // If not on homepage, navigate to homepage first, then open search
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('open-search-modal'));
      }, 300);
    } else {
      window.dispatchEvent(new CustomEvent('open-search-modal'));
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FCFAF8] border-b border-[#8c5e3c]/10 h-20 flex items-center">
      <div className="w-full px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="font-sans text-[28px] font-bold text-[#5C3D24] tracking-tight hover:opacity-90 transition-opacity">
          Lương Phát
        </Link>
        
        {/* Navigation Menu */}
        <nav className="hidden lg:block">
          <ul className="flex gap-8 list-none m-0 p-0 items-center">
            <li>
              <Link 
                to="/" 
                className={`font-sans font-medium text-sm transition-all pb-1.5 ${
                  isActive('/') 
                    ? 'text-[#8C5E3C] border-b-2 border-[#8C5E3C]' 
                    : 'text-[#726E6C] hover:text-[#8C5E3C]'
                }`}
              >
                Trang chủ
              </Link>
            </li>
            <li>
              <Link 
                to="/products" 
                className={`font-sans font-medium text-sm transition-all pb-1.5 ${
                  isActive('/products') 
                    ? 'text-[#8C5E3C] border-b-2 border-[#8C5E3C]' 
                    : 'text-[#726E6C] hover:text-[#8C5E3C]'
                }`}
              >
                Sản phẩm
              </Link>
            </li>
            <li>
              <Link 
                to="/products?room=all" 
                className={`font-sans font-medium text-sm transition-all pb-1.5 ${
                  isActive('/products?room=all') 
                    ? 'text-[#8C5E3C] border-b-2 border-[#8C5E3C]' 
                    : 'text-[#726E6C] hover:text-[#8C5E3C]'
                }`}
              >
                Phòng
              </Link>
            </li>
            <li>
              <a 
                href="#bo-suu-tap" 
                className={`font-sans font-medium text-sm transition-all pb-1.5 ${
                  isActive('#bo-suu-tap') 
                    ? 'text-[#8C5E3C] border-b-2 border-[#8C5E3C]' 
                    : 'text-[#726E6C] hover:text-[#8C5E3C]'
                }`}
              >
                Bộ sưu tập
              </a>
            </li>
            <li>
              <a 
                href="#thuong-hieu" 
                className={`font-sans font-medium text-sm transition-all pb-1.5 ${
                  isActive('#thuong-hieu') 
                    ? 'text-[#8C5E3C] border-b-2 border-[#8C5E3C]' 
                    : 'text-[#726E6C] hover:text-[#8C5E3C]'
                }`}
              >
                Thương hiệu
              </a>
            </li>
            <li>
              <a 
                href="#ve-chung-toi" 
                className={`font-sans font-medium text-sm transition-all pb-1.5 ${
                  isActive('#ve-chung-toi') 
                    ? 'text-[#8C5E3C] border-b-2 border-[#8C5E3C]' 
                    : 'text-[#726E6C] hover:text-[#8C5E3C]'
                }`}
              >
                Về chúng tôi
              </a>
            </li>
          </ul>
        </nav>

        {/* Right Side Icons & CTA */}
        <div className="flex gap-6 items-center">
          {/* Search Icon */}
          <button 
            onClick={handleSearchClick}
            className="text-[#231F1E] hover:text-[#8C5E3C] transition-colors p-1" 
            title="Tìm kiếm"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>

          {/* Wishlist / Heart Icon */}
          <button 
            className="text-[#231F1E] hover:text-[#8C5E3C] transition-colors p-1" 
            title="Yêu thích"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          
          {/* Cart Icon */}
          <Link to="/cart" className="relative text-[#231F1E] hover:text-[#8C5E3C] transition-colors p-1" title="Giỏ hàng">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#8C5E3C] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          {/* User Profile / Admin Dashboard / Login */}
          {user ? (
            <div className="flex items-center gap-4">
              {user.role === 'admin' ? (
                <Link to="/admin" className="text-xs font-semibold uppercase tracking-wider text-[#8C5E3C] hover:underline">
                  Admin
                </Link>
              ) : (
                <Link to="/profile" className="text-sm font-medium text-[#726E6C] hover:text-[#8C5E3C]">
                  {user.name}
                </Link>
              )}
              <button onClick={handleLogout} className="text-xs text-red-600 hover:underline">
                Đăng xuất
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button 
                onClick={() => {
                  setAuthMode('login');
                  setIsAuthOpen(true);
                }}
                className="text-[#5C3D24] font-sans text-sm font-semibold hover:text-[#8C5E3C] transition-colors"
              >
                Đăng Nhập
              </button>
              <span className="text-[#8c5e3c]/20">|</span>
              <button 
                onClick={() => {
                  setAuthMode('register');
                  setIsAuthOpen(true);
                }}
                className="bg-[#8C5E3C] text-white font-sans text-sm font-medium px-5 py-2 rounded hover:bg-[#72492D] transition-colors shadow-sm"
              >
                Đăng Ký
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Global Auth Modal */}
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        initialMode={authMode} 
      />
    </header>
  );
}
