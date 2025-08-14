import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="hero-image h-screen flex items-center justify-center text-center text-white">
      <div className="container mx-auto px-6">
        <h1 className="font-serif text-4xl md:text-6xl font-bold mb-4">HƯƠNG VỊ MÙA THU HÀ NỘI</h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
          Mang đến những sản phẩm cốm Làng Vòng tươi mới, dẻo thơm, được làm thủ công mỗi ngày.
        </p>
        <button className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105">
          ĐẶT HÀNG TƯƠI NGAY
        </button>
      </div>
    </section>
  );
};

export default Hero;
