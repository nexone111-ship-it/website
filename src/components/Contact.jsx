import React from 'react';

// Contact(문의하기) 컴포넌트입니다.
function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* 제목 부분 */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">문의하기</h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto mb-6"></div>
          <p className="text-gray-600">프로젝트 문의, 견적 상담 등 무엇이든 물어보세요. 빠르게 답변해 드리겠습니다.</p>
        </div>

        {/* 문의하기 입력 폼 영역 */}
        <div className="bg-white rounded-lg shadow-xl p-8 border border-gray-100">
          <form className="space-y-6">
            
            {/* 이름 입력칸 */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">이름 (또는 회사명)</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition"
                placeholder="홍길동"
              />
            </div>

            {/* 연락처 입력칸 */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">이메일 연락처</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition"
                placeholder="example@email.com"
              />
            </div>

            {/* 문의 내용 입력칸 (여러 줄 입력) */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">문의 내용</label>
              <textarea 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition"
                rows="5"
                placeholder="어떤 서비스가 필요하신가요?"
              ></textarea>
            </div>

            {/* 보내기 버튼 */}
            <button 
              type="button" 
              className="w-full bg-primary-600 text-white font-bold py-4 rounded-lg hover:bg-primary-700 transition duration-300"
            >
              문의 접수하기
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;
