import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { LoginPage } from './components/LoginPage';
import { PrintHistoryPage } from './components/PrintHistoryPage';

type Page = 'login' | 'editor' | 'history';

const Main: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('login');

  const handleLogin = () => {
    setCurrentPage('editor');
  };

  const handleLogout = () => {
    setCurrentPage('login');
  };

  const handleGoToHistory = () => {
    setCurrentPage('history');
  };

  const handleBackToEditor = () => {
    setCurrentPage('editor');
  };

  switch (currentPage) {
    case 'login':
      return <LoginPage onLogin={handleLogin} />;
    case 'history':
      return <PrintHistoryPage onBack={handleBackToEditor} />;
    case 'editor':
    default:
      return <App onLogout={handleLogout} onGoToHistory={handleGoToHistory} />;
  }
};

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <Main />
  </React.StrictMode>
);
