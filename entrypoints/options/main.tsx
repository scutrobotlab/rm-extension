import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './style.css';

// 检测系统/浏览器的主题偏好
const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
// 设置初始主题
const body = document.body;
body.setAttribute('theme-mode', isDarkMode ? 'dark' : 'light');
// 监听主题变化
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e: MediaQueryListEvent) => {
  body.setAttribute('theme-mode', e.matches ? 'dark' : 'light');
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
