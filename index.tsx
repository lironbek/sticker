import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { LoginPage } from './components/LoginPage';
import { LastDocumentPage } from './components/LastDocumentPage';
import { PrintHistoryPage } from './components/PrintHistoryPage';
import { SettingsPage } from './components/SettingsPage';
import { HistoryTablePage } from './components/HistoryTablePage';
import { EmptyStatePage } from './components/EmptyStatePage';
import { StickerEditorPage } from './components/StickerEditorPage';

type Page = 'login' | 'lastDocument' | 'carousel' | 'settings' | 'historyTable' | 'empty' | 'stickerEditor';

const Main: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('login');

  const handleLogin = () => {
    setCurrentPage('lastDocument');
  };

  const goToSettings = () => setCurrentPage('settings');
  const goToCarousel = () => setCurrentPage('carousel');
  const goToHistoryTable = () => setCurrentPage('historyTable');
  const goToLastDocument = () => setCurrentPage('lastDocument');
  const goToEmpty = () => setCurrentPage('empty');
  const goToStickerEditor = () => setCurrentPage('stickerEditor');
  const goToLogin = () => setCurrentPage('login');

  switch (currentPage) {
    case 'login':
      return <LoginPage onLogin={handleLogin} />;
    case 'lastDocument':
      return (
        <LastDocumentPage
          onSettingsClick={goToSettings}
          onHistoryClick={goToCarousel}
          onStickerEditorClick={goToStickerEditor}
        />
      );
    case 'carousel':
      return (
        <PrintHistoryPage
          onSettingsClick={goToSettings}
          onBackClick={goToLastDocument}
          onStickerEditorClick={goToStickerEditor}
        />
      );
    case 'settings':
      return (
        <SettingsPage
          onHistoryClick={goToCarousel}
          onBackClick={goToLastDocument}
          onStickerEditorClick={goToStickerEditor}
        />
      );
    case 'historyTable':
      return (
        <HistoryTablePage
          onSettingsClick={goToSettings}
          onCarouselClick={goToCarousel}
          onStickerEditorClick={goToStickerEditor}
        />
      );
    case 'empty':
      return (
        <EmptyStatePage
          onSettingsClick={goToSettings}
          onHistoryClick={goToCarousel}
          onStickerEditorClick={goToStickerEditor}
        />
      );
    case 'stickerEditor':
      return (
        <StickerEditorPage
          onSettingsClick={goToSettings}
          onHistoryClick={goToCarousel}
          onLogout={goToLogin}
        />
      );
    default:
      return <LoginPage onLogin={handleLogin} />;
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
