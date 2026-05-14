/** @type {import('tailwindcss').Config} */
export default {
  // src 폴더 안의 모든 파일(js, jsx)에 Tailwind CSS를 적용하겠다는 의미입니다.
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 회사 홈페이지에 어울리는 신뢰감 있는 파란색 계열(primary)과 깔끔한 무채색을 지정합니다.
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          900: '#1e3a8a',
        }
      }
    },
  },
  plugins: [],
}
