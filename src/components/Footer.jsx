import React from 'react';

// Footer(맨 아래 영역) 컴포넌트입니다.
function Footer() {
  return (
    // 배경은 어두운 회색(bg-gray-900), 글자는 연한 회색(text-gray-300)으로 설정합니다.
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* 첫 번째 칸: 회사 기본 정보 */}
        <div>
          <h3 className="text-xl font-bold text-white mb-4">비전컴퍼니</h3>
          <p className="text-sm leading-relaxed">
            최고의 기술력과 디자인으로<br />
            고객의 비즈니스 성장을 돕습니다.
          </p>
        </div>

        {/* 두 번째 칸: 빠른 링크 (메뉴) */}
        <div>
          <h4 className="text-lg font-bold text-white mb-4">빠른 이동</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#about" className="hover:text-primary-500 transition">회사 소개</a></li>
            <li><a href="#services" className="hover:text-primary-500 transition">서비스 안내</a></li>
            <li><a href="#contact" className="hover:text-primary-500 transition">문의하기</a></li>
          </ul>
        </div>

        {/* 세 번째 칸: 연락처 정보 */}
        <div>
          <h4 className="text-lg font-bold text-white mb-4">연락처</h4>
          <ul className="space-y-2 text-sm">
            <li>서울특별시 강남구 테헤란로 123</li>
            <li>이메일: contact@visioncompany.com</li>
            <li>전화: 02-123-4567</li>
          </ul>
        </div>

      </div>
      
      {/* 맨 아래 저작권 표시 */}
      <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} 비전컴퍼니. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
