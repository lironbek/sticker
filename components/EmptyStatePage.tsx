import React from 'react';
import { Settings, History, Edit3 } from 'lucide-react';
import { Footer } from './Footer';

interface EmptyStatePageProps {
  onSettingsClick: () => void;
  onHistoryClick: () => void;
  onStickerEditorClick: () => void;
}

export const EmptyStatePage: React.FC<EmptyStatePageProps> = ({ onSettingsClick, onHistoryClick, onStickerEditorClick }) => {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FAFBFC' }} dir="rtl">
      {/* Header */}
      <header className="h-[50px] flex items-center justify-between px-6" style={{ background: '#60A511' }}>
        <div className="flex items-center gap-4">
          <button onClick={onSettingsClick} className="p-2 rounded hover:bg-white/10 transition-all">
            <Settings className="w-5 h-5 text-white" />
          </button>
          <button onClick={onHistoryClick} className="p-2 rounded hover:bg-white/10 transition-all">
            <History className="w-5 h-5 text-white" />
          </button>
          <button type="button" onClick={() => { console.log('Edit clicked!'); onStickerEditorClick(); }} className="p-2 rounded hover:bg-white/10 transition-all">
            <Edit3 className="w-5 h-5 text-white" />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-white font-bold text-lg" style={{ fontFamily: 'Arial Black' }}>COMAX</span>
          <span className="text-white/80 text-sm">Mobile Print Server</span>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center p-8">
        <div className="text-center">
          {/* Sad document illustration */}
          <div className="relative inline-block mb-8">
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 text-gray-300 text-2xl">+</div>
            <div className="absolute -top-2 -left-8 text-gray-300 text-xl">+</div>
            <div className="absolute -bottom-2 -left-4 text-gray-300 text-2xl">+</div>
            <div className="absolute top-1/2 -right-8 text-gray-300 text-xl">+</div>

            {/* Shadow */}
            <div
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-40 h-8 rounded-full"
              style={{ background: 'rgba(0,0,0,0.1)', filter: 'blur(10px)' }}
            />

            {/* Document with sad face */}
            <div
              className="relative w-48 h-56 rounded-lg flex items-center justify-center"
              style={{ background: '#F5F5F5', border: '2px solid #E0E0E0' }}
            >
              {/* Sad face */}
              <div className="text-center">
                <div className="flex justify-center gap-6 mb-4">
                  <span className="text-4xl text-gray-400">×</span>
                  <span className="text-4xl text-gray-400">×</span>
                </div>
                <div
                  className="w-16 h-8 mx-auto border-b-4 rounded-b-full"
                  style={{ borderColor: '#CCCCCC' }}
                />
              </div>
            </div>
          </div>

          {/* Text */}
          <p
            className="text-xl"
            style={{ color: '#9E9E9E', fontFamily: 'Open Sans' }}
          >
            אין מסמך אחרון להדפסה
          </p>
        </div>
      </main>

      <Footer isPrinterActive={true} />
    </div>
  );
};
