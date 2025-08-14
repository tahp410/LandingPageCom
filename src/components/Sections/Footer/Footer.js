import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-green-900 text-white py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <div className="flex items-center space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <span className="font-serif text-2xl font-bold">Cốm Làng Vòng</span>
            </div>
            <p className="mt-2 text-sm">Gói trọn tinh hoa mùa thu Hà Nội</p>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-sm">© {new Date().getFullYear()} Cốm Làng Vòng. All rights reserved.</p>
            <p className="text-xs mt-1">Design with ❤️ by ComLangVong Team</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
