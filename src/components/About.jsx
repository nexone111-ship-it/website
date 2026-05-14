import React from 'react';

// About(회사 소개) 컴포넌트입니다.
function About() {
  return (
    // 배경색을 흰색(bg-white)으로 하고, 위아래 여백(py-20)을 줍니다.
    // id="about"을 넣어서 메뉴에서 클릭했을 때 이 위치로 찾아올 수 있게 합니다.
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* 제목 부분입니다. 글씨를 가운데 정렬(text-center)합니다. */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">회사 소개</h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto"></div> {/* 제목 밑에 예쁜 파란색 줄을 긋습니다. */}
        </div>

        {/* 회사 소개 내용이 들어갈 곳입니다. */}
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          {/* 왼쪽: 회사 소개 글 */}
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">
              우리는 끊임없이 도전하며<br />새로운 가치를 창출합니다.
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              비전컴퍼니는 2020년 설립되어 지금까지 수많은 고객사와 성공적인 프로젝트를 완수해왔습니다. 
              우리의 목표는 단순히 예쁜 디자인을 넘어서, 고객의 비즈니스가 실제로 성장할 수 있는 
              실용적이고 혁신적인 솔루션을 제공하는 것입니다.
            </p>
            <p className="text-gray-600 leading-relaxed">
              최고의 전문가들이 모여 여러분의 아이디어를 현실로 만들어 드립니다. 
              믿고 맡길 수 있는 든든한 파트너, 바로 비전컴퍼니입니다.
            </p>
          </div>

          {/* 오른쪽: 이미지 영역 (현재는 회색 상자로 대체해 두었습니다) */}
          <div className="flex-1 w-full">
            <div className="bg-gray-200 h-[300px] rounded-lg shadow-lg flex items-center justify-center text-gray-500">
              [회사 이미지 들어갈 자리]
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
