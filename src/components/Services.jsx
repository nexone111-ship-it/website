import React from 'react';
// 아이콘을 사용하기 위해 lucide-react 라는 도구에서 아이콘을 가져옵니다.
import { Code, Smartphone, Palette } from 'lucide-react';

// Services(서비스 안내) 컴포넌트입니다.
function Services() {
  
  // 우리가 제공하는 서비스 목록을 정리해둔 데이터입니다.
  const serviceData = [
    {
      title: "웹 개발",
      description: "최신 기술을 사용하여 빠르고 안전한 홈페이지를 만듭니다.",
      icon: <Code size={40} className="text-primary-500 mb-4" /> // 컴퓨터 코드 모양 아이콘
    },
    {
      title: "모바일 앱 개발",
      description: "스마트폰에서 잘 돌아가는 아이폰 및 안드로이드 앱을 만듭니다.",
      icon: <Smartphone size={40} className="text-primary-500 mb-4" /> // 스마트폰 모양 아이콘
    },
    {
      title: "UI/UX 디자인",
      description: "사용자가 사용하기 편하고 보기 좋은 디자인을 설계합니다.",
      icon: <Palette size={40} className="text-primary-500 mb-4" /> // 팔레트 모양 아이콘
    }
  ];

  return (
    // 배경을 아주 연한 회색(bg-gray-50)으로 하여 '회사 소개' 영역과 구분되게 합니다.
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* 제목 부분 */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">서비스 안내</h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto"></div>
        </div>

        {/* 서비스 목록을 바둑판 모양으로 나열합니다. (PC에서는 3칸, 모바일에서는 1칸으로 자동 조정됨) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* serviceData에 있는 항목 개수만큼 자동으로 반복해서 그려줍니다. */}
          {serviceData.map((service, index) => (
            // 각각의 서비스 카드 (흰색 배경, 그림자 효과, 마우스 올리면 살짝 위로 올라가는 효과)
            <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:-translate-y-2 transition duration-300">
              <div className="flex justify-center">
                {service.icon} {/* 아이콘 표시 */}
              </div>
              <h3 className="text-xl font-bold text-center mb-3 text-gray-800">{service.title}</h3>
              <p className="text-gray-600 text-center">{service.description}</p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Services;
