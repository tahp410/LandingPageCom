import React from 'react';

const TipCard = ({ image, title, description, link }) => (
  <div className="bg-white rounded-lg overflow-hidden shadow-md">
    <img src={image} alt={title} className="w-full h-48 object-cover" />
    <div className="p-6">
      <h3 className="font-serif text-xl font-bold mb-2 text-green-800">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <a 
        href={link || "/tips"} 
        className="text-green-700 font-medium hover:underline inline-flex items-center"
      >
        Xem chi tiết <span className="ml-1">→</span>
      </a>
    </div>
  </div>
);

const FoodTips = () => {
  const tips = [
    {
      image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
      title: "Cốm tươi ăn cùng chuối tiêu trứng cuốc",
      description: "Sự kết hợp hoàn hảo giữa vị ngọt thanh của cốm và vị bùi béo của chuối chín. Rắc thêm chút vừng rang cho thơm.",
      link: "/tips/com-tuoi-chuoi"
    },
    {
      image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
      title: "Cách làm món chả cốm ngon tại nhà",
      description: "Hướng dẫn chi tiết cách làm chả cốm thơm ngon với thịt lợn xay, hành khô và cốm tươi, chiên giòn tan.",
      link: "/tips/cha-com"
    },
    {
      image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
      title: "Bánh cốm thưởng thức cùng trà sen nóng",
      description: "Bánh cốm ngọt dịu kết hợp với trà sen thơm ngát tạo nên một buổi chiều thu Hà Nội đúng điệu.",
      link: "/tips/banh-com-tra-sen"
    }
  ];

  return (
    <section className="py-16 bg-amber-100">
      <div className="container mx-auto px-6">
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12 text-center text-green-800">
          Góc ẩm thực
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tips.map((tip, index) => (
            <TipCard key={index} {...tip} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoodTips;
