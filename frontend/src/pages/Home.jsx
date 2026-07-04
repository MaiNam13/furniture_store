import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCartAsync } from '../store/cartSlice.js';
import './Home.css';

const formatVND = (priceInUsd) => {
  if (priceInUsd > 100000) {
    return new Intl.NumberFormat('vi-VN').format(priceInUsd) + ' đ';
  }
  const vndValue = Math.round(priceInUsd * 25000);
  return new Intl.NumberFormat('vi-VN').format(vndValue) + ' đ';
};

const getImageUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  const BASE_URL = 'http://localhost:5000';
  return `${BASE_URL}/${url}`;
};

const translateCategory = (name) => {
  const mapping = {
    'Living Room': 'Phòng khách',
    'Bedroom': 'Phòng ngủ',
    'Dining Room': 'Phòng ăn',
    'Office': 'Không gian làm việc',
  };
  return mapping[name] || name;
};

export default function Home() {
  const [banners, setBanners] = useState([]);
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newProducts, setNewProducts] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [saleProducts, setSaleProducts] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [showrooms, setShowrooms] = useState([]);
  const [vouchers, setVouchers] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState({ products: 0, categories: 0, showrooms: 0 });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token } = useSelector(state => state.auth);

  const handleAddToCart = (prod) => {
    if (!token) {
      navigate('/login');
      return;
    }
    dispatch(addToCartAsync({ productId: prod.id, quantity: 1 }));
  };

  const getCombinedProducts = () => {
    const list = [];
    const maxLen = Math.max(bestSellers.length, featuredProducts.length);
    for (let i = 0; i < maxLen; i++) {
      if (bestSellers[i]) {
        list.push({ ...bestSellers[i], badgeType: 'BÁN CHẠY' });
      }
      if (featuredProducts[i]) {
        list.push({ ...featuredProducts[i], badgeType: 'NỔI BẬT' });
      }
    }
    // De-duplicate by ID
    const seen = new Set();
    return list.filter(item => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    }).slice(0, 8);
  };

  // Search & Suggestions states
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchModal, setShowSearchModal] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Banners
        const bannerRes = await axios.get(`${API_URL}/banners`).catch(() => null);
        if (bannerRes && bannerRes.data) {
          setBanners(bannerRes.data);
        }

        // Categories
        const catRes = await axios.get(`${API_URL}/categories`).catch(() => null);
        if (catRes && catRes.data) {
          setCategories(catRes.data);
        }

        // Featured Products
        const featRes = await axios.get(`${API_URL}/products/featured`).catch(() => null);
        if (featRes && featRes.data) {
          setFeaturedProducts(featRes.data);
        }

        // New Products
        const newRes = await axios.get(`${API_URL}/products/new`).catch(() => null);
        if (newRes && newRes.data) {
          setNewProducts(newRes.data);
        }

        // Best Sellers
        const bestRes = await axios.get(`${API_URL}/products/best-seller`).catch(() => null);
        if (bestRes && bestRes.data) {
          setBestSellers(bestRes.data);
        }

        // Sale Products
        const saleRes = await axios.get(`${API_URL}/products/sale`).catch(() => null);
        if (saleRes && saleRes.data) {
          setSaleProducts(saleRes.data);
        }

        // Blogs
        const blogRes = await axios.get(`${API_URL}/blogs/latest`).catch(() => null);
        if (blogRes && blogRes.data) {
          setBlogs(blogRes.data);
        }

        // Showrooms
        const showRes = await axios.get(`${API_URL}/showrooms`).catch(() => null);
        if (showRes && showRes.data) {
          setShowrooms(showRes.data);
        }

        // Vouchers
        const voucherRes = await axios.get(`${API_URL}/vouchers/active`).catch(() => null);
        if (voucherRes && voucherRes.data) {
          setVouchers(voucherRes.data);
        }

        // Reviews
        const reviewRes = await axios.get(`${API_URL}/reviews/latest`).catch(() => null);
        if (reviewRes && reviewRes.data) {
          setReviews(reviewRes.data);
        }

        // Stats
        const statsRes = await axios.get(`${API_URL}/home/statistics`).catch(() => null);
        if (statsRes && statsRes.data) {
          setStats(statsRes.data);
        }
      } catch (err) {
        console.error('Error fetching dashboard content:', err);
      }
    };

    fetchData();
  }, []);

  // Handle Search Input & Suggestions
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      setSearchResults([]);
      return;
    }

    const delayDebounce = setTimeout(async () => {
      // Fetch Suggestions
      const suggRes = await axios.get(`${API_URL}/products/suggestions?q=${searchQuery}`).catch(() => null);
      if (suggRes && suggRes.data) {
        setSuggestions(suggRes.data);
      }

      // Fetch Search Results
      const searchRes = await axios.get(`${API_URL}/products/search?q=${searchQuery}`).catch(() => null);
      if (searchRes && searchRes.data) {
        setSearchResults(searchRes.data);
      }
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  // Handle global search modal trigger
  useEffect(() => {
    const handleOpenSearch = () => setShowSearchModal(true);
    window.addEventListener('open-search-modal', handleOpenSearch);
    return () => window.removeEventListener('open-search-modal', handleOpenSearch);
  }, []);

  const activeBanner = banners.find(b => b.isActive) || banners[0] || {
    title: 'Nghệ thuật của sự tinh tế',
    subtitle: 'Mang đến không gian sống đẳng cấp với những thiết kế nội thất tối giản, chất liệu gỗ tự nhiên cao cấp và sự chăm chút trong từng chi tiết.',
    imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80'
  };

  const bannerTitle = activeBanner.title === 'Premium Comfort Living' ? 'Nghệ thuật của sự tinh tế' : activeBanner.title;
  const bannerSubtitle = activeBanner.title === 'Premium Comfort Living'
    ? 'Mang đến không gian sống đẳng cấp với những thiết kế nội thất tối giản, chất liệu gỗ tự nhiên cao cấp và sự chăm chút trong từng chi tiết.'
    : (activeBanner.subtitle || activeBanner.description);

  return (
    <div className="bg-[#FCFAF8] min-h-screen">
      {/* Search Modal Trigger Button for Navbar (hidden) */}
      <button id="search-trigger-btn" onClick={() => setShowSearchModal(true)} className="hidden" />

      {/* Hero Banner */}
      <section className="hero-banner" style={{ backgroundImage: `url('${getImageUrl(activeBanner.imageUrl)}')` }}>
        <div className="hero-overlay"></div>
        <div className="container mx-auto px-6 md:px-16 hero-content-wrapper">
          <div className="hero-content">
            <span className="hero-brand-tag">
              LƯƠNG PHÁT FURNITURE
            </span>
            <h1 className="hero-title">
              {bannerTitle}
            </h1>
            <p className="hero-desc">
              {bannerSubtitle}
            </p>
            <Link to="/products" className="hero-btn inline-block">
              KHÁM PHÁ NGAY
            </Link>
          </div>
        </div>
      </section>

      {/* Statistics Bar */}
      <section className="stats-section">
        <div className="container mx-auto px-4 grid grid-cols-3 gap-6 text-center">
          <div className="border-r border-white/10 last:border-none">
            <h3 className="stats-number">{stats.products || 24}+</h3>
            <p className="stats-label">Sản phẩm thiết kế</p>
          </div>
          <div className="border-r border-white/10 last:border-none">
            <h3 className="stats-number">{stats.categories || 4}+</h3>
            <p className="stats-label">Danh mục không gian</p>
          </div>
          <div>
            <h3 className="stats-number">{stats.showrooms || 2}+</h3>
            <p className="stats-label">Showroom toàn quốc</p>
          </div>
        </div>
      </section>

      {/* Vouchers Bar */}
      {vouchers.length > 0 && (
        <section className="bg-[#FAF6F2] py-5 border-y border-[#8C5E3C]/10 overflow-hidden">
          <div className="container mx-auto px-4 flex items-center justify-center gap-8 flex-wrap">
            <span className="text-xs font-semibold text-[#8C5E3C] tracking-wider uppercase">ƯU ĐÃI ĐANG DIỄN RA:</span>
            {vouchers.map(v => (
              <div key={v.id} className="bg-white px-4 py-2 border border-[#8C5E3C]/20 rounded-md flex items-center gap-3 shadow-sm">
                <span className="voucher-badge">{v.code}</span>
                <span className="text-xs text-[#231F1E] font-medium">Giảm {v.discountType === 'percentage' ? `${v.discountValue}%` : formatVND(v.discountValue)}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Space Collections */}
      <section id="bo-suu-tap" className="py-20 bg-white">
        <div className="w-full px-6 md:px-12">
          <div className="text-center mb-12">
            <h2 className="home-section-title">Bộ sưu tập không gian</h2>
            <p className="text-[#726E6C] text-sm font-light">Lựa chọn nội thất cho từng góc nhỏ trong ngôi nhà bạn.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
            {/* Left Column */}
            <div className="flex flex-col gap-8">
              {categories[0] ? (
                <Link to={`/products?category=${categories[0].slug}`} className="space-card h-[420px] block group">
                  <img src={getImageUrl(categories[0].imageUrl || 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80')} alt={translateCategory(categories[0].name)} className="space-card-img" />
                  <div className="space-card-overlay">
                    <h3 className="space-card-title">{translateCategory(categories[0].name)}</h3>
                    <span className="space-card-explore">Khám phá &rarr;</span>
                  </div>
                </Link>
              ) : (
                <div className="relative h-[420px] bg-[#FAF6F2] rounded-2xl animate-pulse" />
              )}
              {categories[2] ? (
                <Link to={`/products?category=${categories[2].slug}`} className="space-card h-[280px] block group">
                  <img src={getImageUrl(categories[2].imageUrl || 'https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=800&q=80')} alt={translateCategory(categories[2].name)} className="space-card-img" />
                  <div className="space-card-overlay">
                    <h3 className="space-card-title">{translateCategory(categories[2].name)}</h3>
                    <span className="space-card-explore">Khám phá &rarr;</span>
                  </div>
                </Link>
              ) : (
                <div className="relative h-[280px] bg-[#FAF6F2] rounded-2xl animate-pulse" />
              )}
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-8">
              {categories[1] ? (
                <Link to={`/products?category=${categories[1].slug}`} className="space-card h-[280px] block group">
                  <img src={getImageUrl(categories[1].imageUrl || 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80')} alt={translateCategory(categories[1].name)} className="space-card-img" />
                  <div className="space-card-overlay">
                    <h3 className="space-card-title">{translateCategory(categories[1].name)}</h3>
                    <span className="space-card-explore">Khám phá &rarr;</span>
                  </div>
                </Link>
              ) : (
                <div className="relative h-[280px] bg-[#FAF6F2] rounded-2xl animate-pulse" />
              )}
              {categories[3] ? (
                <Link to={`/products?category=${categories[3].slug}`} className="space-card h-[420px] block group">
                  <img src={getImageUrl(categories[3].imageUrl || 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=600&q=80')} alt={translateCategory(categories[3].name)} className="space-card-img" />
                  <div className="space-card-overlay">
                    <h3 className="space-card-title">{translateCategory(categories[3].name)}</h3>
                    <span className="space-card-explore">Khám phá &rarr;</span>
                  </div>
                </Link>
              ) : (
                <div className="relative h-[420px] bg-[#FAF6F2] rounded-2xl animate-pulse" />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* New Products */}
      <section id="san-pham" className="py-20 bg-[#FAF6F2]">
        <div className="w-full px-6 md:px-12">
          <div className="text-center mb-12">
            <h2 className="home-section-title">Sản phẩm mới</h2>
            <p className="text-[#726E6C] text-sm font-light">Khám phá những thiết kế mới nhất vừa cập bến tại Lương Phát.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
            {newProducts.length > 0 ? (
              newProducts.map((prod) => (
                <Link 
                  key={prod.id} 
                  to={prod.slug ? `/products/${prod.slug}` : `/products`} 
                  className="flex flex-col group bg-white p-5 rounded-2xl border border-[#8C5E3C]/12 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(140,94,60,0.12)] hover:border-[#8C5E3C]/40 hover:-translate-y-2 transition-all duration-500 ease-out"
                >
                  <div className="relative aspect-[10/11] bg-[#F3ECE7] rounded-xl overflow-hidden mb-4 border border-[#8C5E3C]/5">
                    <img 
                      src={getImageUrl(prod.imageUrl)} 
                      alt={prod.name} 
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
                    />
                    <span className="absolute top-3 left-3 bg-[#8C5E3C] text-white text-[10px] font-bold tracking-wider px-3 py-1 rounded shadow-sm">MỚI</span>
                  </div>
                  <div className="text-center mt-auto flex flex-col items-center w-full">
                    <p className="text-xs text-[#726E6C] uppercase tracking-wider font-medium mb-1">{translateCategory(prod.category?.name || 'Sản phẩm')}</p>
                    <h3 className="font-sans text-lg font-semibold text-[#231F1E] mb-2 group-hover:text-[#8C5E3C] transition-colors line-clamp-1 w-full">{prod.name}</h3>
                    <span className="text-base font-bold text-[#8C5E3C] mb-1">{formatVND(prod.price)}</span>
                    
                    {/* Premium Hover Reveal Link */}
                    <div className="h-5 overflow-hidden w-full flex justify-center items-center mt-1 relative">
                      <span className="text-[11px] font-semibold text-[#8C5E3C] flex items-center gap-1 transition-all duration-300 ease-out transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                        Xem chi tiết
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              [1, 2, 3, 4].map(n => <div key={n} className="aspect-[10/11] bg-neutral-200 rounded-2xl animate-pulse" />)
            )}
          </div>
        </div>
      </section>

      {/* Best Seller & Featured Products (Sản phẩm bán chạy & Nổi bật) */}
      <section className="py-20 bg-[#FCFAF8]">
        <div className="w-full px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="font-sans text-[32px] md:text-[36px] font-semibold text-[#231F1E] mb-3">Sản phẩm bán chạy & Nổi bật</h2>
            <p className="text-[#726E6C] text-sm font-light">Những lựa chọn hàng đầu được khách hàng tin dùng.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full">
            {getCombinedProducts().length > 0 ? (
              getCombinedProducts().map((prod) => (
                <Link 
                  key={prod.id} 
                  to={prod.slug ? `/products/${prod.slug}` : `/products`} 
                  className="flex flex-col group bg-white p-5 rounded-2xl border border-[#8C5E3C]/12 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(140,94,60,0.12)] hover:border-[#8C5E3C]/40 hover:-translate-y-2 transition-all duration-500 ease-out w-full"
                >
                  <div className="relative aspect-[10/11] bg-[#F3ECE7] rounded-xl overflow-hidden mb-4 border border-[#8C5E3C]/5">
                    <img 
                      src={getImageUrl(prod.imageUrl)} 
                      alt={prod.name} 
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
                    />
                    
                    {/* Badge */}
                    <span className={`absolute top-3 left-3 text-white text-[9px] font-bold tracking-wider px-2.5 py-1.5 rounded shadow-sm uppercase ${
                      prod.badgeType === 'BÁN CHẠY' ? 'bg-[#72492D]' : 'bg-[#8C5E3C]'
                    }`}>
                      {prod.badgeType}
                    </span>

                    {/* Hover Overlay & Action Buttons */}
                    <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 px-2">
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          navigate(prod.slug ? `/products/${prod.slug}` : `/products`);
                        }}
                        className="bg-white text-[#8C5E3C] hover:bg-[#FAF6F2] font-sans text-[10px] font-bold px-2.5 py-2 rounded transition-all duration-300 shadow-md hover:scale-103 whitespace-nowrap"
                      >
                        XEM NHANH
                      </button>
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleAddToCart(prod);
                        }}
                        className="bg-[#8C5E3C] hover:bg-[#72492D] text-white font-sans text-[10px] font-bold px-2.5 py-2 rounded transition-all duration-300 shadow-md flex items-center gap-1 hover:scale-103 whitespace-nowrap"
                      >
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="9" cy="21" r="1"></circle>
                          <circle cx="20" cy="21" r="1"></circle>
                          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                        GIỎ HÀNG
                      </button>
                    </div>
                  </div>

                  {/* Product Details (Left Aligned) */}
                  <div className="text-left flex flex-col w-full mt-auto">
                    <h3 className="font-sans text-base font-semibold text-[#231F1E] mb-1 group-hover:text-[#8C5E3C] transition-colors line-clamp-1 w-full">
                      {prod.name}
                    </h3>
                    <p className="text-[11px] text-[#726E6C] font-light mb-1.5">
                      {translateCategory(prod.category?.name || 'Phòng khách')}
                    </p>
                    <span className="text-sm font-bold text-[#8C5E3C] font-sans">
                      {formatVND(prod.price)}
                    </span>
                  </div>
                </Link>
              ))
            ) : (
              [1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                <div key={n} className="flex flex-col w-full animate-pulse bg-white p-5 rounded-2xl border border-neutral-100">
                  <div className="aspect-[10/11] bg-neutral-200 rounded-xl mb-4" />
                  <div className="h-5 bg-neutral-200 rounded w-2/3 mb-2" />
                  <div className="h-4 bg-neutral-200 rounded w-1/3 mb-2" />
                  <div className="h-5 bg-neutral-200 rounded w-1/2" />
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* On Sale Section */}
      {saleProducts.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="home-section-title">Khuyến mãi đặc biệt</h2>
              <p className="text-[#726E6C] text-sm font-light">Đừng bỏ lỡ các ưu đãi số lượng giới hạn.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {saleProducts.map((prod) => (
                <Link key={prod.id} to={`/products`} className="flex flex-col group bg-[#FAF6F2] p-4 rounded-lg shadow-sm border border-[#8C5E3C]/5">
                  <div className="relative aspect-square bg-[#F3ECE7] rounded-lg overflow-hidden mb-4">
                    <img src={getImageUrl(prod.imageUrl)} alt={prod.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103" />
                    <span className="absolute top-3 left-3 bg-[#E27961] text-white text-[11px] font-semibold px-2.5 py-1 rounded-sm">SALE</span>
                  </div>
                  <div className="text-center mt-auto">
                    <h3 className="font-sans text-base font-medium text-[#231F1E] mb-1 group-hover:text-[#8C5E3C] transition-colors">{prod.name}</h3>
                    <div className="flex justify-center gap-2 items-center">
                      <span className="text-sm font-semibold text-[#8C5E3C]">{formatVND(prod.salePrice || prod.price)}</span>
                      {prod.salePrice && <span className="text-xs text-neutral-400 line-through">{formatVND(prod.price)}</span>}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}



      {/* Latest Reviews */}
      {reviews.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="home-section-title">Khách hàng nói gì về Lương Phát</h2>
              <p className="text-[#726E6C] text-sm font-light">Đánh giá thực tế từ khách hàng đã trải nghiệm mua sắm.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {reviews.map((rev) => (
                <div key={rev.id} className="bg-[#FAF6F2] p-6 rounded-lg border border-[#8C5E3C]/5 flex flex-col justify-between">
                  <div>
                    <div className="flex gap-1 text-[#D4AF37] mb-3">
                      {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                    <p className="text-[#726E6C] text-sm font-light italic mb-4">"{rev.comment}"</p>
                  </div>
                  <div className="border-t border-[#8C5E3C]/10 pt-3 flex justify-between items-center mt-4">
                    <span className="text-xs font-semibold text-[#231F1E]">{rev.user?.name || 'Khách hàng'}</span>
                    <span className="text-[10px] text-neutral-400">{rev.product?.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Brand Story */}
      <section className="py-16 bg-white">
        <div className="w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="flex flex-col items-start max-w-xl">
            <h2 className="font-sans text-[28px] md:text-[32px] font-semibold text-[#231F1E] mb-4">Câu chuyện thương hiệu</h2>
            <p className="text-[#726E6C] text-sm font-light leading-relaxed mb-4">
              Hơn một thập kỷ gắn bó với nghề mộc, Lương Phát tự hào mang đến những sản phẩm nội thất không chỉ đẹp về hình thức mà còn bền bỉ với thời gian. Chúng tôi tin rằng mỗi món đồ nội thất đều mang một tâm hồn, góp phần tạo nên không gian sống lý tưởng cho gia đình bạn.
            </p>
            <p className="text-[#726E6C] text-sm font-light leading-relaxed mb-5">
              Từ khâu chọn lựa nguyên liệu gỗ tự nhiên đến quy trình chế tác tỉ mỉ tại xưởng, mỗi sản phẩm là kết tinh của niềm đam mê và sự tận tâm của những người thợ lành nghề.
            </p>
            <Link to="/about" className="inline-block bg-[#72492D] hover:bg-[#5C3D24] text-white font-sans text-xs font-bold px-6 py-3 rounded transition-all duration-300 tracking-wider">
              TÌM HIỂU THÊM VỀ CHÚNG TÔI
            </Link>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-[0_12px_30px_rgba(0,0,0,0.05)] aspect-[4/3] lg:aspect-[1.3] h-[340px]">
            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" alt="Lương Phát Brand Story" className="w-full h-full object-cover block" />
          </div>
        </div>
      </section>

      {/* Contact & Map (Gửi mail cho chúng tôi) */}
      <section className="py-16 bg-[#FCFAF8]">
        <div className="w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Contact Form */}
          <div className="flex flex-col w-full">
            <div className="w-full mb-6 text-center">
              <h3 className="font-sans text-base md:text-lg font-medium tracking-[0.2em] text-[#8C5E3C] uppercase mb-1">GỬI MAIL CHO CHÚNG TÔI</h3>
            </div>
            
            <form onSubmit={(e) => e.preventDefault()} className="w-full">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                <input 
                  type="text" 
                  placeholder="Tên của quý khách" 
                  className="w-full bg-[#FCF8F5] border border-[#8C5E3C]/12 rounded px-4 py-2.5 text-sm text-[#231F1E] placeholder-[#C2B4AA] focus:outline-none focus:border-[#8C5E3C]/40 transition-colors" 
                />
                <input 
                  type="tel" 
                  placeholder="Số điện thoại" 
                  className="w-full bg-[#FCF8F5] border border-[#8C5E3C]/12 rounded px-4 py-2.5 text-sm text-[#231F1E] placeholder-[#C2B4AA] focus:outline-none focus:border-[#8C5E3C]/40 transition-colors" 
                />
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="w-full bg-[#FCF8F5] border border-[#8C5E3C]/12 rounded px-4 py-2.5 text-sm text-[#231F1E] placeholder-[#C2B4AA] focus:outline-none focus:border-[#8C5E3C]/40 transition-colors" 
                />
              </div>
              
              <div className="mb-3">
                <input 
                  type="text" 
                  placeholder="Địa chỉ, khu vực, vị trí của công trình" 
                  className="w-full bg-[#FCF8F5] border border-[#8C5E3C]/12 rounded px-4 py-2.5 text-sm text-[#231F1E] placeholder-[#C2B4AA] focus:outline-none focus:border-[#8C5E3C]/40 transition-colors" 
                />
              </div>
              
              <div className="mb-4">
                <textarea 
                  placeholder="Nội dung liên hệ" 
                  rows="4" 
                  className="w-full bg-[#FCF8F5] border border-[#8C5E3C]/12 rounded px-4 py-2.5 text-sm text-[#231F1E] placeholder-[#C2B4AA] focus:outline-none focus:border-[#8C5E3C]/40 transition-colors resize-none"
                ></textarea>
              </div>

              <div className="flex items-start gap-3 mb-5">
                <label className="flex items-start gap-3 text-xs text-[#726E6C] font-light cursor-pointer select-none leading-relaxed">
                  <input 
                    type="checkbox" 
                    className="mt-0.5 rounded border-[#8C5E3C]/20 text-[#8C5E3C] focus:ring-[#8C5E3C]/30" 
                  />
                  <span>Khi thực hiện hoạt động này đồng nghĩa với việc Quý khách đã đồng ý với Quy định & Điều khoản sử dụng trên trang của chúng tôi.</span>
                </label>
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#E5DCD3] hover:bg-[#D5C9BD] text-[#5C3D24] font-sans text-xs font-bold tracking-wider py-3.5 rounded transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-sm"
              >
                <span>►</span> GỬI ĐI
              </button>
            </form>
          </div>

          {/* Location Map */}
          <div className="w-full rounded-2xl overflow-hidden shadow-[0_12px_30px_rgba(0,0,0,0.05)] border border-[#8C5E3C]/10 h-[360px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.9551945136814!2d106.69916297592476!3d10.814781958486251!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3918.9551945136814!2zNjkvNjggxJDGsOG7nW5nIMSQ4bq3bmcgVGjDuXkgVHLDom0sIFBoxrDhu51uZyAxMywgQsOsbmggVGjhuqFuaCwgVGjDoG5oIHBo4buRIEjhu5MgQ2jDrSBNaW5oLCBWaeG7hHQgTmFt!5e0!3m2!1svi!2s!4v1720087000000!5m2!1svi!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Lương Phát Showroom Location"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Latest Blogs */}
      {blogs.length > 0 && (
        <section className="py-20 bg-[#FAF6F2]">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="home-section-title">Cảm hứng không gian</h2>
              <p className="text-[#726E6C] text-sm font-light">Tư vấn bài trí không gian và các xu hướng thiết kế mới.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {blogs.map((b) => (
                <div key={b.id} className="bg-white rounded-lg overflow-hidden shadow-sm border border-[#8C5E3C]/5 flex flex-col">
                  <div className="h-48 overflow-hidden">
                    <img src={getImageUrl(b.imageUrl)} alt={b.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="font-sans text-lg font-semibold text-[#231F1E] mb-2">{b.title}</h3>
                    <p className="text-xs text-[#726E6C] font-light leading-relaxed mb-4 line-clamp-3">{b.summary || b.content}</p>
                    <span className="text-[10px] text-neutral-400 mt-auto">📅 {new Date(b.createdAt).toLocaleDateString('vi-VN')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Search Modal Overlay */}
      {showSearchModal && (
        <div className="fixed inset-0 z-50 bg-[#231F1E]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-[800px] rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="bg-[#FAF6F2] p-5 border-b border-[#8C5E3C]/10 flex justify-between items-center">
              <h3 className="font-sans text-lg font-semibold text-[#231F1E]">Tìm kiếm nội thất</h3>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setShowSearchModal(false);
                }}
                className="text-neutral-400 hover:text-[#8C5E3C] transition-colors"
              >
                ✕ Đóng
              </button>
            </div>

            {/* Input */}
            <div className="p-5 border-b border-[#8C5E3C]/5">
              <input
                type="text"
                placeholder="Nhập tên sản phẩm cần tìm..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border border-[#8C5E3C]/30 focus:border-[#8C5E3C] focus:ring-1 focus:ring-[#8C5E3C] px-4 py-3 rounded-md outline-none text-[#231F1E]"
                autoFocus
              />
            </div>

            {/* Content body */}
            <div className="p-6 overflow-y-auto flex-grow">
              {searchQuery ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Left Column: Suggestions */}
                  <div className="md:col-span-4 border-r border-[#8C5E3C]/10 pr-4">
                    <h4 className="text-xs font-semibold text-[#8C5E3C] uppercase tracking-wider mb-3">Gợi ý từ khóa</h4>
                    {suggestions.length > 0 ? (
                      <ul className="flex flex-col gap-2">
                        {suggestions.map((s, idx) => (
                          <li
                            key={idx}
                            onClick={() => setSearchQuery(s)}
                            className="text-xs text-[#726E6C] hover:text-[#8C5E3C] cursor-pointer hover:underline"
                          >
                            🔍 {s}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-neutral-400 italic">Không có gợi ý tương xứng</p>
                    )}
                  </div>

                  {/* Right Column: Search Results */}
                  <div className="md:col-span-8">
                    <h4 className="text-xs font-semibold text-[#8C5E3C] uppercase tracking-wider mb-3">Kết quả tìm kiếm ({searchResults.length})</h4>
                    {searchResults.length > 0 ? (
                      <div className="flex flex-col gap-4">
                        {searchResults.map(prod => (
                          <Link
                            key={prod.id}
                            to={`/products`}
                            onClick={() => setShowSearchModal(false)}
                            className="flex items-center gap-4 group p-2 hover:bg-[#FAF6F2] rounded-md transition-colors"
                          >
                            <img src={getImageUrl(prod.imageUrl)} alt={prod.name} className="w-12 h-12 object-cover rounded bg-neutral-100" />
                            <div>
                              <h5 className="text-sm font-medium text-[#231F1E] group-hover:text-[#8C5E3C]">{prod.name}</h5>
                              <span className="text-xs font-semibold text-[#8C5E3C]">{formatVND(prod.price)}</span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-neutral-400 italic">Không tìm thấy sản phẩm nào phù hợp</p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-sm text-neutral-400 italic">Hãy nhập từ khóa để bắt đầu tìm kiếm sản phẩm nội thất...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
