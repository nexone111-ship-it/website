import React from 'react';

// Hero(메인 화면) 컴포넌트입니다. 홈페이지 접속 시 가장 처음 보이는 큰 영역입니다.
function Hero() {
  return (
    // 배경은 파란색(bg-primary-600), 글자는 흰색(text-white), 화면에 꽉 차게(min-h-screen) 설정합니다.
    <section className="bg-primary-600 text-white min-h-[80vh] flex items-center justify-center">
      <div className="text-center px-4">
        
        {/* 아주 큰 글씨로 핵심 문구를 보여줍니다. */}
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          더 나은 미래를 만드는<br />혁신적인 파트너
        </h1>
        
        {/* 설명 문구를 그 아래에 적당한 크기로 보여줍니다. */}
        <p className="text-xl md:text-2xl mb-10 text-primary-100">
          고객의 성공이 곧 우리의 성공입니다.<br />최고의 기술력으로 비즈니스 성장을 돕겠습니다.
        </p>
        
        {/* 문의하기 영역으로 바로가는 버튼입니다. */}
        <a 
          href="#contact" 
          className="bg-white text-primary-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition duration-300 inline-block shadow-lg"
        >
          상담 신청하기
        </a>

      </div>
    </section>
  );
}

export default Hero;
