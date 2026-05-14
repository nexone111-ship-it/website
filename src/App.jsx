import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

// App 컴포넌트: 전체 웹사이트의 구조를 잡아주는 가장 큰 상자입니다.
function App() {
  return (
    // 전체를 감싸는 가장 바깥쪽 상자 (글자색은 짙은 회색으로 기본 설정)
    <div className="text-gray-800">
      {/* 1. 상단 메뉴바 (항상 위에 떠있음) */}
      <Navbar />

      {/* 메인 내용들이 들어갈 자리입니다. 메뉴바가 가리는 영역을 띄워주기 위해 pt-16 (위쪽 여백)을 줍니다. */}
      <main className="pt-16">
        {/* 2. 첫 화면 (가장 먼저 보이는 크고 멋진 영역) */}
        <Hero />
        
        {/* 3. 회사 소개 영역 */}
        <About />
        
        {/* 4. 서비스 안내 영역 */}
        <Services />
        
        {/* 5. 문의하기 영역 */}
        <Contact />
      </main>

      {/* 6. 웹사이트 맨 아래 정보 (푸터) */}
      <Footer />
    </div>
  );
}

export default App;
