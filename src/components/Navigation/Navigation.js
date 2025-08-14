import React, { useState } from 'react';

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-green-800 text-white py-4 px-6 sticky top-0 z-50 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          
          <span className='font-serif text-2xl font-bold'>Cốm Mễ Trì</span>
        </div>
        <div className="hidden md:flex space-x-8">
          <a href="#home" className="hover:text-amber-200 transition">Trang chủ</a>
          <a href="#about" className="hover:text-amber-200 transition">Giới thiệu</a>
          <a href="#products" className="hover:text-amber-200 transition">Sản phẩm</a>
          <a href="#testimonials" className="hover:text-amber-200 transition">Đánh giá</a>
          <a href="#contact" className="hover:text-amber-200 transition">Liên hệ</a>
        </div>
        <div className="md:hidden">
          <button onClick={toggleMobileMenu} className="mobile-menu-button">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? '' : 'hidden'} md:hidden bg-green-700 px-4 py-2`}>
        <a href="#home" className="block py-2 hover:text-amber-200">Trang chủ</a>
        <a href="#about" className="block py-2 hover:text-amber-200">Giới thiệu</a>
        <a href="#products" className="block py-2 hover:text-amber-200">Sản phẩm</a>
        <a href="#testimonials" className="block py-2 hover:text-amber-200">Đánh giá</a>
        <a href="#contact" className="block py-2 hover:text-amber-200">Liên hệ</a>
      </div>
    </nav>
  );
};

export default Navigation;
