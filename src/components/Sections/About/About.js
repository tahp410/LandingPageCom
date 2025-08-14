import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0 md:pr-12">
            <img src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
                 alt="Người làm cốm" 
                 className="rounded-lg shadow-xl" />
          </div>
          <div className="md:w-1/2">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-green-800">Câu chuyện của chúng tôi</h2>
            <p className="mb-4 text-lg">
              Từ năm 1950, gia đình chúng tôi đã gắn bó với nghề làm cốm tại làng Vòng, nơi nổi tiếng với những hạt cốm dẻo thơm nhất Hà Thành.
            </p>
            <p className="mb-4 text-lg">
              Mỗi mùa lúa chín, chúng tôi chọn lọc những bông lúa non tươi nhất, mang về chế biến thủ công theo phương pháp gia truyền để giữ trọn hương vị thuần khiết của đồng quê.
            </p>
            <p className="text-lg">
              "Không chỉ là món quà quê, cốm Làng Vòng là tinh hoa ẩm thực, là hương vị tuổi thơ mà chúng tôi muốn lưu giữ và chia sẻ."
            </p>
            <div className="mt-8 flex items-center">
              <div className="w-16 h-1 bg-amber-600 mr-4"></div>
              <span className="font-serif text-lg italic">Bà Nguyễn Thị Mai - Thế hệ thứ 3</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
