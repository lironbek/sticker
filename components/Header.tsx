import React from 'react';
import { Settings, History, Edit3 } from 'lucide-react';

interface HeaderProps {
  onSettingsClick?: () => void;
  onHistoryClick?: () => void;
  onStickerEditorClick?: () => void;
  currentPage?: string;
}

export const Header: React.FC<HeaderProps> = ({ onSettingsClick, onHistoryClick, onStickerEditorClick, currentPage }) => {
  return (
    <header className="h-[50px] flex items-center justify-between px-6" style={{ background: '#60A511' }}>
      {/* Left icons */}
      <div className="flex items-center gap-4">
        <button
          onClick={onSettingsClick}
          className={`p-2 rounded transition-all ${currentPage === 'settings' ? 'bg-white/20' : 'hover:bg-white/10'}`}
          data-testid="header-settings"
        >
          <Settings className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={onHistoryClick}
          className={`p-2 rounded transition-all ${currentPage === 'history' ? 'bg-white/20' : 'hover:bg-white/10'}`}
          data-testid="header-history"
        >
          <History className="w-5 h-5 text-white" />
        </button>
        <button
          type="button"
          onClick={() => {
            console.log('Sticker editor clicked!', onStickerEditorClick);
            onStickerEditorClick?.();
          }}
          className={`p-2 rounded transition-all ${currentPage === 'stickerEditor' ? 'bg-white/20' : 'hover:bg-white/10'}`}
          data-testid="header-sticker-editor"
        >
          <Edit3 className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Logo */}
      <div className="flex items-center gap-2">
        <span className="text-white font-bold text-lg" style={{ fontFamily: 'Arial Black, sans-serif' }}>
          COMAX
        </span>
        <span className="text-white/80 text-sm" style={{ fontFamily: 'Open Sans' }}>
          Mobile Print Server
        </span>
      </div>
    </header>
  );
};
