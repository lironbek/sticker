import React from 'react';
import { Printer } from 'lucide-react';
import { Header } from './Header';
import { Footer } from './Footer';

interface LastDocumentPageProps {
  onSettingsClick: () => void;
  onHistoryClick: () => void;
  onStickerEditorClick: () => void;
}

export const LastDocumentPage: React.FC<LastDocumentPageProps> = ({ onSettingsClick, onHistoryClick, onStickerEditorClick }) => {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FAFBFC' }} dir="rtl">
      <Header onSettingsClick={onSettingsClick} onHistoryClick={onHistoryClick} onStickerEditorClick={onStickerEditorClick} />

      <main className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Title row */}
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold" style={{ color: '#4A4A4A', fontFamily: 'Open Sans' }}>
              מסמך אחרון
            </h1>
            <button
              className="flex items-center gap-2 text-green-600 hover:text-green-700 transition-colors"
              style={{ fontFamily: 'Open Sans', fontSize: '14px' }}
            >
              <Printer className="w-5 h-5" />
              <span className="underline">הדפסה</span>
            </button>
          </div>

          {/* Document preview */}
          <div
            className="bg-white rounded-lg shadow-lg mx-auto overflow-hidden"
            style={{ maxWidth: '600px', border: '1px solid #E5E5E5' }}
          >
            {/* Document content */}
            <div className="p-8" style={{ fontFamily: 'Open Sans', fontSize: '12px', lineHeight: '1.6' }}>
              {/* Header */}
              <div className="flex justify-between mb-6">
                <div className="text-right text-gray-600 text-xs">
                  <div>מחלקת ביקורת מס הכנסה</div>
                  <div>חטיבת שומה וביקורת</div>
                  <div>פקיד מכפור, חזורים</div>
                  <div>16 מרץ רביהם, 2025</div>
                  <div>מספר תיק 369924504</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-600">רשות המסים בישראל</span>
                  <div className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center">
                    <span className="text-xs text-gray-400">לוגו</span>
                  </div>
                </div>
              </div>

              {/* Recipient */}
              <div className="text-right mb-4">
                <div className="font-bold">לכבוד</div>
                <div>מחשוב כהיר - שרי חזי</div>
              </div>

              <div className="text-right mb-4">
                <div>ל"ט פרובד 4 כתרלית</div>
                <div>4962174</div>
              </div>

              <div className="font-bold mb-4">א.נ.</div>

              {/* Document number */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex-1 h-1 bg-gray-200"></div>
                <span className="text-sm font-bold">תעודת רישום מספר 17465</span>
              </div>

              {/* Content box */}
              <div className="border border-gray-200 p-4 mb-4 text-xs">
                <div className="mb-2"><strong>לצמים:</strong></div>
                <div className="mb-2">1. הואי להודיעך כי התמונה לברב..................מהרות 2 :</div>
                <div className="mb-4">
                  נדרשה בהתאם לסעיף ח' שבמצורף 36 להוראת מס הכנסה (ניהול פנקסי חשבונות)
                  התשעל"ג - כשרי, מוקנות ליהיה מערכת מסבונת ממוכשבת.
                </div>
                <div className="mb-2">
                  2. אין ברישום התוכנה כדי לאשר את נכונות בעיותיה והתאמתה לניהול פנקסי חשבונות.
                </div>
                <div>
                  3. היקף תעודת הרישום ביום : 22/11/2025 ; ועד ליום : 38/11/2035 ;
                </div>
              </div>

              {/* Signature */}
              <div className="text-right mt-8">
                <div className="font-bold mb-2">בכבוד רב,</div>
                <div>גרית קליין</div>
                <div>סמנכ"ל בכית פיתרה שומה וביקורת</div>
              </div>

              {/* Footer */}
              <div className="mt-8 text-xs text-gray-500 text-right">
                <div>תחלק:</div>
                <div>- רו"ח ליאת ליר - אחראית רישום תוכנות</div>
                <div>- מע"מ בית התוכנה</div>
              </div>
            </div>
          </div>

          {/* Print info */}
          <div className="flex justify-between mt-6 text-sm text-gray-500 max-w-[600px] mx-auto">
            <div>סה"כ הדפסות 125</div>
            <div>הדפסה אחרונה 09:36 05/02/2025</div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
