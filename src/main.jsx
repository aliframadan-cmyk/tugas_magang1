// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { ConfigProvider } from 'antd'; // <-- Import ini

// Atur tema global Ant Design di sini
const theme = {
  token: {
    colorPrimary: '#ff5c00', // Warna Oranye DESIGNO
    borderRadius: 12,        // Sudut komponen yang lebih membulat (lembut)
  },
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ConfigProvider theme={theme}> {/* <-- Bungkus aplikasi dengan tema */}
      <App />
    </ConfigProvider>
  </React.StrictMode>,
);