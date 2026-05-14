import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite 환경 설정 파일입니다.
// React 플러그인을 사용하여 빠른 화면 새로고침(HMR) 등을 지원합니다.
export default defineConfig({
  plugins: [react()],
})
