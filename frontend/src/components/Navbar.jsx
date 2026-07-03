import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice.js';
import { fetchCartAsync } from '../store/cartSlice.js';

export default function Navbar() {
  const { user, token } = useSelector(state => state.auth);
  const { items } = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (token) {
      dispatch(fetchCartAsync());
    }
  }, [token, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-[#FCFAF8]/95 backdrop-blur-md border-b border-[#8c5e3c]/10 h-20 flex items-center">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="font-serif text-2xl font-bold text-[#5C3D24] tracking-tight">
          Lương Phát
        </Link>
        
        <nav>
          <ul className="flex gap-8 list-none m-0 p-0">
            <li>
              <Link to="/" className="font-sans font-medium text-sm text-[#726E6C] hover:text-[#8C5E3C] transition-colors">
                Trang chủ
              </Link>
            </li>
            <li>
              <Link to="/products" className="font-sans font-medium text-sm text-[#726E6C] hover:text-[#8C5E3C] transition-colors">
                Sản phẩm
              </Link>
            </li>
            <li>
              <a href="#bo-suu-tap" className="font-sans font-medium text-sm text-[#726E6C] hover:text-[#8C5E3C] transition-colors">
                Bộ sưu tập
              </a>
            </li>
            <li>
              <a href="#ve-chung-toi" className="font-sans font-medium text-sm text-[#726E6C] hover:text-[#8C5E3C] transition-colors">
                Về chúng tôi
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex gap-5 items-center">
          {/* Search Icon */}
          <button className="text-[#231F1E] hover:text-[#8C5E3C] transition-colors p-1" title="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
          
          {/* Cart Icon */}
          <Link to="/cart" className="relative text-[#231F1E] hover:text-[#8C5E3C] transition-colors p-1" title="Shopping Cart">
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

          {/* User Profile / Admin Dashboard */}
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
            <Link to="/login" className="text-[#231F1E] hover:text-[#8C5E3C] transition-colors p-1" title="Login">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
