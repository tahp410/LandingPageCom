import React from 'react';

const TestimonialCard = ({ content, image, name, title }) => (
  <div className="testimonial-card rounded-lg p-6 shadow-md">
    <div className="flex mb-4">
      <div className="text-amber-400">★ ★ ★ ★ ★</div>
    </div>
    <p className="italic mb-4">{content}</p>
    <div className="flex items-center">
      <img src={image} alt={name} className="w-12 h-12 rounded-full mr-4" />
      <div>
        <h4 className="font-bold">{name}</h4>
        <p className="text-sm text-gray-600">{title}</p>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const testimonials = [
    {
      content: "Cốm ở đây thơm ngon đúng như cốm Làng Vòng ngày xưa tôi từng ăn. Hương vị rất đặc trưng, dẻo thơm, không quá ngọt.",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
      name: "Chị Nguyễn Thị Hương",
      title: "Khách hàng thân thiết"
    },
    {
      content: "Tôi rất ấn tượng với cách đóng gói cẩn thận trong lá sen. Cốm giữ được độ tươi lâu hơn và có hương thơm đặc biệt.",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      name: "Anh Trần Văn Minh",
      title: "Khách mua quà biếu"
    },
    {
      content: "Bánh cốm ở đây ngon nhất Hà Nội! Nhân đậu xanh bùi bùi, vỏ bánh dẻo thơm, không quá ngọt. Tôi mua thường xuyên để ăn sáng.",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      name: "Chị Lê Thị Hồng",
      title: "Khách hàng tháng"
    }
  ];

  return (
    <section id="testimonials" className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12 text-center text-green-800">
          Khách hàng nói gì về chúng tôi
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
