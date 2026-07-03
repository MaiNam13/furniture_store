import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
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

  const activeBanner = banners.find(b => b.isActive) || banners[0] || {
    title: 'Nghệ thuật của sự tinh tế',
    subtitle: 'Mang đến không gian sống đẳng cấp với những thiết kế nội thất tối giản, chất liệu gỗ tự nhiên cao cấp và sự chăm chút trong từng chi tiết.',
    imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80'
  };

  return (
    <div className="bg-[#FCFAF8] min-h-screen">
      {/* Hero Banner */}
      <section className="hero-banner" style={{ backgroundImage: `url('${getImageUrl(activeBanner.imageUrl)}')` }}>
        <div className="hero-overlay"></div>
        <div className="container mx-auto px-6 md:px-16 hero-content-wrapper">
          <div className="hero-content">
            <span className="hero-brand-tag">
              LƯƠNG PHÁT FURNITURE
            </span>
            <h1 className="hero-title">
              {activeBanner.title}
            </h1>
            <p className="hero-desc">
              {activeBanner.subtitle || activeBanner.description}
            </p>
            <button className="hero-btn">
              KHÁM PHÁ NGAY
            </button>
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
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="home-section-title">Bộ sưu tập không gian</h2>
            <p className="text-[#726E6C] text-sm font-light">Lựa chọn nội thất cho từng góc nhỏ trong ngôi nhà bạn.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="flex flex-col gap-6">
              {categories[0] ? (
                <div className="relative h-[420px] rounded-lg overflow-hidden group cursor-pointer">
                  <img src={getImageUrl(categories[0].imageUrl || 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80')} alt={translateCategory(categories[0].name)} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent flex flex-col justify-end p-6">
                    <h3 className="font-serif text-white text-2xl font-semibold mb-1">{translateCategory(categories[0].name)}</h3>
                  </div>
                </div>
              ) : (
                <div className="relative h-[420px] bg-neutral-100 rounded-lg animate-pulse" />
              )}
              {categories[2] ? (
                <div className="relative h-[280px] rounded-lg overflow-hidden group cursor-pointer">
                  <img src={getImageUrl(categories[2].imageUrl || 'https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=800&q=80')} alt={translateCategory(categories[2].name)} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent flex flex-col justify-end p-6">
                    <h3 className="font-serif text-white text-2xl font-semibold mb-1">{translateCategory(categories[2].name)}</h3>
                  </div>
                </div>
              ) : (
                <div className="relative h-[280px] bg-neutral-100 rounded-lg animate-pulse" />
              )}
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-6">
              {categories[1] ? (
                <div className="relative h-[280px] rounded-lg overflow-hidden group cursor-pointer">
                  <img src={getImageUrl(categories[1].imageUrl || 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80')} alt={translateCategory(categories[1].name)} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent flex flex-col justify-end p-6">
                    <h3 className="font-serif text-white text-2xl font-semibold mb-1">{translateCategory(categories[1].name)}</h3>
                  </div>
                </div>
              ) : (
                <div className="relative h-[280px] bg-neutral-100 rounded-lg animate-pulse" />
              )}
              {categories[3] ? (
                <div className="relative h-[420px] rounded-lg overflow-hidden group cursor-pointer">
                  <img src={getImageUrl(categories[3].imageUrl || 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=600&q=80')} alt={translateCategory(categories[3].name)} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent flex flex-col justify-end p-6">
                    <h3 className="font-serif text-white text-2xl font-semibold mb-1">{translateCategory(categories[3].name)}</h3>
                  </div>
                </div>
              ) : (
                <div className="relative h-[420px] bg-neutral-100 rounded-lg animate-pulse" />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* New Products */}
      <section id="san-pham" className="py-20 bg-[#FAF6F2]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="home-section-title">Sản phẩm mới</h2>
            <p className="text-[#726E6C] text-sm font-light">Khám phá những thiết kế mới nhất vừa cập bến tại Lương Phát.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newProducts.length > 0 ? (
              newProducts.map((prod) => (
                <Link key={prod.id} to={prod.slug ? `/products/${prod.slug}` : `/products`} className="flex flex-col group bg-white p-4 rounded-lg shadow-sm border border-[#8C5E3C]/5">
                  <div className="relative aspect-square bg-[#F3ECE7] rounded-lg overflow-hidden mb-4">
                    <img src={getImageUrl(prod.imageUrl)} alt={prod.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103" />
                    <span className="absolute top-3 left-3 bg-[#E27961] text-white text-[11px] font-semibold px-2.5 py-1 rounded-sm">MỚI</span>
                  </div>
                  <div className="text-center mt-auto">
                    <p className="text-xs text-[#726E6C] font-light mb-1">{translateCategory(prod.category?.name || 'Sản phẩm')}</p>
                    <h3 className="font-sans text-base font-medium text-[#231F1E] mb-1 group-hover:text-[#8C5E3C] transition-colors">{prod.name}</h3>
                    <span className="text-sm font-semibold text-[#8C5E3C]">{formatVND(prod.price)}</span>
                  </div>
                </Link>
              ))
            ) : (
              [1, 2, 3, 4].map(n => <div key={n} className="aspect-square bg-neutral-200 rounded-lg animate-pulse" />)
            )}
          </div>
        </div>
      </section>

      {/* Featured Products (Alternating Layout) */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="home-section-title">Sản phẩm nổi bật</h2>
            <p className="text-[#726E6C] text-sm font-light">Những thiết kế được yêu thích nhất từ Lương Phát.</p>
          </div>

          {featuredProducts.length >= 2 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
              {/* Card 1: Horizontal */}
              <Link to={`/products`} className="lg:col-span-7 flex flex-col group bg-[#FAF6F2] p-4 rounded-lg border border-[#8C5E3C]/5">
                <div className="relative aspect-[1.77] bg-[#F3ECE7] rounded-lg overflow-hidden">
                  <img src={getImageUrl(featuredProducts[0].imageUrl)} alt={featuredProducts[0].name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102" />
                  <span className="absolute top-3 left-3 bg-[#8C5E3C] text-white text-[11px] font-semibold px-2.5 py-1 rounded-sm">BÁN CHẠY</span>
                </div>
                <div className="flex justify-between items-start pt-4 px-1">
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#231F1E] mb-1">{featuredProducts[0].name}</h3>
                    <p className="text-xs text-[#726E6C] font-light">{translateCategory(featuredProducts[0].category?.name || 'Phòng khách')}</p>
                  </div>
                  <span className="text-lg font-semibold text-[#8C5E3C]">{formatVND(featuredProducts[0].price)}</span>
                </div>
              </Link>

              {/* Card 2: Vertical */}
              {featuredProducts[1] && (
                <Link to={`/products`} className="lg:col-span-5 flex flex-col group bg-[#FAF6F2] p-4 rounded-lg border border-[#8C5E3C]/5">
                  <div className="relative aspect-[0.9] bg-[#F3ECE7] rounded-lg overflow-hidden">
                    <img src={getImageUrl(featuredProducts[1].imageUrl)} alt={featuredProducts[1].name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102" />
                    <span className="absolute top-3 left-3 bg-[#E27961] text-white text-[11px] font-semibold px-2.5 py-1 rounded-sm">MỚI</span>
                  </div>
                  <div className="flex flex-col items-start pt-4 px-1">
                    <h3 className="font-serif text-xl font-medium text-[#231F1E] mb-1">{featuredProducts[1].name}</h3>
                    <p className="text-xs text-[#726E6C] font-light">{translateCategory(featuredProducts[1].category?.name || 'Phòng ăn')}</p>
                    <span className="text-sm font-semibold text-[#8C5E3C] mt-1">{formatVND(featuredProducts[1].price)}</span>
                  </div>
                </Link>
              )}
            </div>
          )}

          {featuredProducts.length >= 4 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
              {/* Card 3: Vertical */}
              <Link to={`/products`} className="lg:col-span-5 flex flex-col group bg-[#FAF6F2] p-4 rounded-lg border border-[#8C5E3C]/5">
                <div className="relative aspect-[0.9] bg-[#F3ECE7] rounded-lg overflow-hidden">
                  <img src={getImageUrl(featuredProducts[2].imageUrl)} alt={featuredProducts[2].name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102" />
                </div>
                <div className="flex flex-col items-start pt-4 px-1">
                  <h3 className="font-serif text-xl font-medium text-[#231F1E] mb-1">{featuredProducts[2].name}</h3>
                  <p className="text-xs text-[#726E6C] font-light">{translateCategory(featuredProducts[2].category?.name || 'Phòng ngủ')}</p>
                  <span className="text-sm font-semibold text-[#8C5E3C] mt-1">{formatVND(featuredProducts[2].price)}</span>
                </div>
              </Link>

              {/* Card 4: Horizontal */}
              {featuredProducts[3] && (
                <Link to={`/products`} className="lg:col-span-7 flex flex-col group bg-[#FAF6F2] p-4 rounded-lg border border-[#8C5E3C]/5">
                  <div className="relative aspect-[1.77] bg-[#F3ECE7] rounded-lg overflow-hidden">
                    <img src={getImageUrl(featuredProducts[3].imageUrl)} alt={featuredProducts[3].name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102" />
                    <span className="absolute top-3 left-3 bg-[#E27961] text-white text-[11px] font-semibold px-2.5 py-1 rounded-sm">MỚI</span>
                  </div>
                  <div className="flex justify-between items-start pt-4 px-1">
                    <div>
                      <h3 className="font-serif text-xl font-medium text-[#231F1E] mb-1">{featuredProducts[3].name}</h3>
                      <p className="text-xs text-[#726E6C] font-light">{translateCategory(featuredProducts[3].category?.name || 'Phòng khách')}</p>
                    </div>
                    <span className="text-lg font-semibold text-[#8C5E3C]">{formatVND(featuredProducts[3].price)}</span>
                  </div>
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Best Seller Section */}
      {bestSellers.length > 0 && (
        <section className="py-20 bg-[#FAF6F2]">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="home-section-title">Sản phẩm bán chạy</h2>
              <p className="text-[#726E6C] text-sm font-light">Những xu hướng được săn đón nhiều nhất.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bestSellers.map((prod) => (
                <Link key={prod.id} to={`/products`} className="flex flex-col group bg-white p-4 rounded-lg shadow-sm border border-[#8C5E3C]/5">
                  <div className="relative aspect-square bg-[#F3ECE7] rounded-lg overflow-hidden mb-4">
                    <img src={getImageUrl(prod.imageUrl)} alt={prod.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103" />
                  </div>
                  <div className="text-center mt-auto">
                    <p className="text-xs text-[#726E6C] font-light mb-1">{translateCategory(prod.category?.name || 'Sản phẩm')}</p>
                    <h3 className="font-sans text-base font-medium text-[#231F1E] mb-1 group-hover:text-[#8C5E3C] transition-colors">{prod.name}</h3>
                    <span className="text-sm font-semibold text-[#8C5E3C]">{formatVND(prod.price)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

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

      {/* Showrooms Directory */}
      {showrooms.length > 0 && (
        <section className="py-20 bg-[#231F1E] text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="home-section-title light">Hệ thống Showroom</h2>
              <p className="text-[#A09C9A] text-sm font-light">Đến trực tiếp để cảm nhận sản phẩm chân thực nhất.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {showrooms.map((show) => (
                <div key={show.id} className="bg-white/5 border border-white/10 p-6 rounded-lg backdrop-blur-sm">
                  <h3 className="text-xl font-serif font-semibold text-white mb-2">{show.name}</h3>
                  <p className="text-sm text-[#A09C9A] font-light mb-1">📍 Địa chỉ: {show.address}</p>
                  {show.phone && <p className="text-sm text-[#A09C9A] font-light mb-1">📞 Điện thoại: {show.phone}</p>}
                  <p className="text-sm text-[#A09C9A] font-light">⏰ Mở cửa: {show.openingHours || '8:00 - 21:00'}</p>
                </div>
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
      <section className="py-20 bg-white border-t border-[#8c5e3c]/5">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col items-start">
            <h2 className="home-section-title mb-6">Câu chuyện thương hiệu</h2>
            <p className="text-[#726E6C] text-sm font-light leading-relaxed mb-5">
              Hơn một thập kỷ gắn bó với nghề mộc, Lương Phát tự hào mang đến những sản phẩm nội thất không chỉ đẹp về hình thức mà còn bền bỉ với thời gian. Chúng tôi tin rằng mỗi món đồ nội thất đều mang một tâm hồn, góp phần tạo nên không gian sống lý tưởng cho gia đình bạn.
            </p>
            <p className="text-[#726E6C] text-sm font-light leading-relaxed mb-5">
              Từ khâu chọn lựa nguyên liệu gỗ tự nhiên đến quy trình chế tác tỉ mỉ tại xưởng, mỗi sản phẩm là kết tinh của niềm đam mê và sự tận tâm của những người thợ lành nghề.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md">
            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" alt="Lương Phát Brand Story" className="w-full h-auto block" />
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
                    <h3 className="font-serif text-lg font-semibold text-[#231F1E] mb-2">{b.title}</h3>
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
              <h3 className="font-serif text-lg font-semibold text-[#231F1E]">Tìm kiếm nội thất</h3>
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
