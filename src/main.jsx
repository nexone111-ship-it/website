import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css' // 여기서 Tailwind CSS 설정이 들어간 파일을 불러옵니다.

// index.html의 'root'라는 아이디를 가진 공간에 React 앱을 그려줍니다.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
