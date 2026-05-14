import React from 'react';

// Navbar(상단 메뉴바) 컴포넌트입니다.
function Navbar() {
  return (
    // 화면 맨 위에 고정(fixed)하고, 넓이를 100%(w-full)로, 배경을 흰색(bg-white), 약간의 그림자(shadow-md)를 줍니다.
    <nav className="fixed top-0 w-full bg-white shadow-md z-50">
      {/* 메뉴 안의 내용을 가운데로 모아주는 상자입니다. (최대 넓이 max-w-6xl, 가운데 정렬 mx-auto, 양옆 여백 px-4) */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          
          {/* 왼쪽: 회사 로고 (클릭하면 맨 위로 갑니다) */}
          <a href="#" className="text-2xl font-bold text-primary-600">
            비전컴퍼니
          </a>

          {/* 오른쪽: 메뉴 버튼들 (각각 클릭하면 해당 영역으로 스크롤 이동합니다) */}
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="text-gray-600 hover:text-primary-600 font-medium">회사 소개</a>
            <a href="#services" className="text-gray-600 hover:text-primary-600 font-medium">서비스</a>
            <a href="#contact" className="text-gray-600 hover:text-primary-600 font-medium">문의하기</a>
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
