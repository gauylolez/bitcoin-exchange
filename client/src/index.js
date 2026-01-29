import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// index.html 안에 있는 <div id="root"></div> 를 찾음
const root = ReactDOM.createRoot(document.getElementById('root'));

// 거기에 App 컴포넌트를 렌더링
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
