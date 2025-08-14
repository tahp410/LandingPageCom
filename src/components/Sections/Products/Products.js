import React from 'react';

const ProductCard = ({ image, title, description, price }) => (
  <div className="product-card bg-white rounded-lg overflow-hidden shadow-md transition duration-300">
    <img src={image} alt={title} className="w-full h-48 object-cover" />
    <div className="p-6">
      <h3 className="font-serif text-xl font-bold mb-2 text-green-800">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <div className="flex justify-between items-center">
        <span className="font-bold text-lg text-amber-700">{price}</span>
        <button className="bg-green-700 hover:bg-green-800 text-white py-2 px-4 rounded-full transition">
          Thêm vào giỏ
        </button>
      </div>
    </div>
  </div>
);

const Products = () => {
  const products = [
    {
      image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
      title: "Cốm tươi lá sen",
      description: "Từng hạt cốm non, dẻo mềm, thoảng hương lúa mới, được gói cẩn thận trong lá sen tươi.",
      price: "120.000đ"
    },
    {
      image: "https://images.unsplash.com/photo-1562440499-64c9a111f713?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
      title: "Bánh cốm đậu xanh dừa",
      description: "Bánh cốm thơm ngon với nhân đậu xanh bùi bùi, dừa nạo thơm lừng, vỏ bánh dẻo mềm.",
      price: "85.000đ/hộp"
    },
    {
      image: "https://images.unsplash.com/photo-1562440499-64c9a111f713?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
      title: "Xôi cốm hạt sen",
      description: "Xôi nếp thơm kết hợp với cốm dẻo và hạt sen bùi, tạo nên hương vị đặc biệt khó quên.",
      price: "65.000đ/phần"
    },
    {
      image: "https://images.unsplash.com/photo-1562440499-64c9a111f713?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
      title: "Chè cốm",
      description: "Chè ngọt thanh kết hợp với cốm dẻo thơm, thêm chút vị bùi của đậu xanh, hạt sen.",
      price: "45.000đ/bát"
    }
  ];

  return (
    <section id="products" className="py-16 bg-amber-50">
      <div className="container mx-auto px-6">
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12 text-center text-green-800">
          Sản phẩm của chúng tôi
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="border-2 border-green-700 text-green-700 hover:bg-green-700 hover:text-white font-bold py-3 px-8 rounded-full transition">
            Xem tất cả sản phẩm
          </button>
        </div>
      </div>
    </section>
  );
};

export default Products;
