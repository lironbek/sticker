import React from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';

interface FooterProps {
  isConnected?: boolean;
  isPrinterActive?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ isConnected = true, isPrinterActive = true }) => {
  return (
    <footer
      className="h-[40px] flex items-center justify-between px-6 border-t"
      style={{ background: '#FAFBFC', borderColor: '#E5E5E5', fontFamily: 'Open Sans', fontSize: '13px' }}
    >
      {/* Left - MAC and Version */}
      <div className="flex items-center gap-6 text-gray-500">
        <span>MAC 20:41:53:9E:FF</span>
        <span>Vresion: 5.1.0.4</span>
      </div>

      {/* Right - Status indicators */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-gray-600">סטטוס:</span>
          {isPrinterActive ? (
            <>
              <span className="text-green-600">פעיל</span>
              <CheckCircle className="w-4 h-4 text-green-500" />
            </>
          ) : (
            <>
              <span className="text-red-600">לא פעיל</span>
              <AlertCircle className="w-4 h-4 text-red-500" />
            </>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-600">מחובר</span>
          <CheckCircle className="w-4 h-4 text-green-500" />
        </div>
      </div>
    </footer>
  );
};
