import React from 'react';

const SocialLink = ({ href, children }) => (
  <a 
    href={href} 
    className="bg-white text-green-700 rounded-full w-10 h-10 flex items-center justify-center hover:bg-amber-600 hover:text-white transition"
  >
    {children}
  </a>
);

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <section id="contact" className="py-16 bg-green-700 text-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 mb-8 md:mb-0 md:pr-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Đặt hàng ngay hôm nay</h2>
            <p className="mb-6 text-lg">Nhận ưu đãi miễn phí vận chuyển cho đơn hàng đầu tiên!</p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block mb-2">Họ và tên</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full px-4 py-2 rounded text-gray-800"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block mb-2">Số điện thoại</label>
                <input 
                  type="tel" 
                  id="phone" 
                  className="w-full px-4 py-2 rounded text-gray-800"
                />
              </div>
              <div>
                <label htmlFor="address" className="block mb-2">Địa chỉ</label>
                <input 
                  type="text" 
                  id="address" 
                  className="w-full px-4 py-2 rounded text-gray-800"
                />
              </div>
              <div>
                <label htmlFor="note" className="block mb-2">Ghi chú</label>
                <textarea 
                  id="note" 
                  rows="3" 
                  className="w-full px-4 py-2 rounded text-gray-800"
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-8 rounded-full w-full transition"
              >
                GỬI ĐƠN HÀNG
              </button>
            </form>
          </div>
          
          <div className="md:w-1/2">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Liên hệ với chúng tôi</h2>
            
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-2">Cửa hàng Cốm Làng Vòng</h3>
              <p className="mb-4">Số 12, ngõ 32, phố Láng Hạ, Đống Đa, Hà Nội</p>
              <p>Mở cửa: 7:00 - 19:00 hàng ngày</p>
            </div>
            
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-2">Hotline đặt hàng</h3>
              <p className="text-2xl font-bold">0904 123 456</p>
              <p className="text-sm">(Zalo, Viber, Messenger)</p>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-4">Kết nối với chúng tôi</h3>
              <div className="flex space-x-4">
                <SocialLink href="https://facebook.com">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
                  </svg>
                </SocialLink>
                <SocialLink href="https://instagram.com">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </SocialLink>
                <SocialLink href="https://youtube.com">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                  </svg>
                </SocialLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
