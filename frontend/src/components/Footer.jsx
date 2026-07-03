import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#FAF4EE] border-t border-[#8c5e3c]/10 py-16 text-[#5C5856]">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Col 1 */}
        <div className="flex flex-col">
          <div className="font-serif text-2xl font-bold text-[#5C3D24] mb-5">Lương Phát</div>
          <p className="text-sm leading-relaxed text-[#726E6C] mb-3 font-light">Địa chỉ: 123 Đường Lê Lợi, Quận 1, TP.Hồ Chí Minh</p>
          <p className="text-sm leading-relaxed text-[#726E6C] mb-3 font-light">Hotline: 1900 1234</p>
          <p className="text-sm leading-relaxed text-[#726E6C] mb-3 font-light">Email: info@luongphat.vn</p>
          <p className="text-sm leading-relaxed text-[#726E6C] mb-3 font-light">Mã số thuế: 0123456789</p>
        </div>

        {/* Col 2 */}
        <div className="flex flex-col">
          <h3 className="font-sans text-base font-semibold text-[#5C3D24] mb-6">Chính sách</h3>
          <ul className="list-none p-0 m-0 flex flex-col gap-3">
            <li><a href="#bao-hanh" className="text-sm font-light text-[#726E6C] hover:text-[#8C5E3C] transition-colors">Chính sách bảo hành</a></li>
            <li><a href="#van-chuyen" className="text-sm font-light text-[#726E6C] hover:text-[#8C5E3C] transition-colors">Chính sách vận chuyển</a></li>
            <li><a href="#bao-mat" className="text-sm font-light text-[#726E6C] hover:text-[#8C5E3C] transition-colors">Chính sách bảo mật</a></li>
          </ul>
        </div>

        {/* Col 3 */}
        <div className="flex flex-col">
          <h3 className="font-sans text-base font-semibold text-[#5C3D24] mb-6">Mạng xã hội</h3>
          <div className="flex gap-4">
            <a href="#facebook" className="flex items-center justify-center w-10 h-10 rounded-full bg-[#8C5E3C] text-white hover:opacity-90 transition-opacity" aria-label="Facebook">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.8z"/>
              </svg>
            </a>
            <a href="#instagram" className="flex items-center justify-center w-10 h-10 rounded-full bg-[#8C5E3C] text-white hover:opacity-90 transition-opacity" aria-label="Instagram">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="#pinterest" className="flex items-center justify-center w-10 h-10 rounded-full bg-[#8C5E3C] text-white hover:opacity-90 transition-opacity" aria-label="Pinterest">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 4.27 2.68 7.9 6.49 9.35-.09-.8-.17-2.02.03-2.9l1.69-7.14s-.43-.86-.43-2.14c0-2 .1.12 1.4-1.85 1.15.06 2.22.42 2.22 1.83 0 1.25-.8 2.24-1.21 3.49-.33 1.41.7 2.56 2.09 2.56 2.51 0 4.44-2.65 4.44-6.47 0-3.38-2.43-5.75-5.9-5.75-4.03 0-6.4 3.02-6.4 6.14 0 1.22.47 2.53 1.06 3.25.12.14.13.27.1.4l-.39 1.6c-.06.26-.2.32-.47.2-1.78-.83-2.89-3.44-2.89-5.54 0-4.52 3.28-8.67 9.47-8.67 4.97 0 8.83 3.54 8.83 8.27 0 4.94-3.11 8.92-7.44 8.92-1.45 0-2.82-.75-3.29-1.63L8.6 20.35c-.4 1.54-1.5 3.47-2.24 4.67C7.45 21.66 9.49 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Col 4 */}
        <div className="flex flex-col">
          <h3 className="font-sans text-base font-semibold text-[#5C3D24] mb-6">Đăng ký nhận tư vấn khuyến mãi</h3>
          <p className="text-sm text-[#726E6C] mb-4 font-light">Để lại email để nhận những ưu đãi mới nhất.</p>
          <div className="flex mb-5">
            <input type="email" placeholder="Email của bạn" className="flex-grow border border-[#8C5E3C]/20 bg-white px-4 py-2.5 text-sm rounded-l-md outline-none text-[#231F1E]" />
            <button className="bg-[#8C5E3C] text-white px-5 rounded-r-md hover:bg-[#72492D] transition-colors" aria-label="Subscribe">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
          
          <div className="w-full max-w-[280px] rounded-lg overflow-hidden shadow-sm border border-[#8c5e3c]/10">
            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=300&q=200" alt="Bản đồ Lương Phát" className="w-full h-auto block" />
          </div>
        </div>
      </div>
      <div className="text-center mt-12 pt-8 border-t border-[#8c5e3c]/10 text-xs text-[#A09C9A] font-light">
        <div className="container mx-auto px-4">
          <p>&copy; 2026 Lương Phát Furniture. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
