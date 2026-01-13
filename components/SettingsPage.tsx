import React, { useState } from 'react';
import { Settings, History, ChevronLeft, RefreshCw, Edit3 } from 'lucide-react';
import { Footer } from './Footer';

interface SettingsPageProps {
  onHistoryClick: () => void;
  onBackClick: () => void;
  onStickerEditorClick: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ onHistoryClick, onBackClick, onStickerEditorClick }) => {
  const [activeTab, setActiveTab] = useState<'general' | 'printer'>('general');
  const [remoteStorage, setRemoteStorage] = useState('מחסן ג');
  const [printPDF, setPrintPDF] = useState(false);
  const [printEvents, setPrintEvents] = useState(false);
  const [printByLocation, setPrintByLocation] = useState(false);
  const [printByMAC, setPrintByMAC] = useState(false);
  const [generalStickers, setGeneralStickers] = useState('');
  const [pickupStickers, setPickupStickers] = useState('');

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FAFBFC' }} dir="rtl">
      {/* Header */}
      <header className="h-[50px] flex items-center justify-between px-6" style={{ background: '#60A511' }}>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded bg-white/20 transition-all">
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
      <main className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Title and actions */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button
                className="flex items-center gap-2 px-6 py-2 rounded font-bold text-white"
                style={{ background: '#60A511', fontFamily: 'Open Sans', fontSize: '14px' }}
              >
                שמור שינויים
              </button>
              <button className="flex items-center gap-2 text-gray-500 hover:text-gray-700">
                <RefreshCw className="w-4 h-4" />
                <span style={{ fontSize: '14px' }}>איפוס נתונים</span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold" style={{ color: '#4A4A4A' }}>הגדרות</h1>
              <ChevronLeft className="w-6 h-6 text-gray-400" />
            </div>
          </div>

          {/* Tabs */}
          <div className="flex justify-end gap-8 mb-6 border-b" style={{ borderColor: '#E5E5E5' }}>
            <button
              onClick={() => setActiveTab('printer')}
              className={`pb-3 px-2 font-medium transition-all ${
                activeTab === 'printer'
                  ? 'border-b-2 text-green-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              style={{ borderColor: activeTab === 'printer' ? '#60A511' : 'transparent' }}
            >
              מדפסת
            </button>
            <button
              onClick={() => setActiveTab('general')}
              className={`pb-3 px-2 font-medium transition-all ${
                activeTab === 'general'
                  ? 'border-b-2 text-green-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              style={{ borderColor: activeTab === 'general' ? '#60A511' : 'transparent' }}
            >
              כללי
            </button>
          </div>

          {/* Settings sections */}
          <div className="space-y-6">
            {/* Document printing section */}
            <div className="bg-[#F8F8F8] rounded-lg p-6">
              <h2 className="text-right font-bold mb-4" style={{ color: '#4A4A4A' }}>הדפסת מסמכים</h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <select
                    value={remoteStorage}
                    onChange={(e) => setRemoteStorage(e.target.value)}
                    className="w-64 h-10 px-4 rounded border bg-white text-right"
                    style={{ borderColor: '#E5E5E5' }}
                  >
                    <option value="">בחירת מחסן</option>
                    <option value="מחסן א">מחסן א</option>
                    <option value="מחסן ב">מחסן ב</option>
                    <option value="מחסן ג">מחסן ג</option>
                  </select>
                  <span className="text-gray-600">מחסן מרוחק</span>
                </div>

                <div className="flex items-center justify-between">
                  <input
                    type="checkbox"
                    checked={printPDF}
                    onChange={(e) => setPrintPDF(e.target.checked)}
                    className="w-5 h-5 rounded"
                  />
                  <span className="text-gray-600">הדפסת PDF</span>
                </div>
              </div>
            </div>

            {/* Additional options */}
            <div className="bg-[#F8F8F8] rounded-lg p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <input
                    type="checkbox"
                    checked={printEvents}
                    onChange={(e) => setPrintEvents(e.target.checked)}
                    className="w-5 h-5 rounded"
                  />
                  <span className="text-gray-600">הדפסת ארגזים</span>
                </div>

                <div className="flex items-center justify-between">
                  <input
                    type="checkbox"
                    checked={printByLocation}
                    onChange={(e) => setPrintByLocation(e.target.checked)}
                    className="w-5 h-5 rounded"
                  />
                  <span className="text-gray-600">הדפסה לפי איזור</span>
                </div>

                <div className="flex items-center justify-between">
                  <input
                    type="checkbox"
                    checked={printByMAC}
                    onChange={(e) => setPrintByMAC(e.target.checked)}
                    className="w-5 h-5 rounded"
                  />
                  <span className="text-gray-600">כדפסה לפי MAC</span>
                </div>
              </div>
            </div>

            {/* Sticker printing section */}
            <div className="bg-[#F8F8F8] rounded-lg p-6">
              <h2 className="text-right font-bold mb-4" style={{ color: '#4A4A4A' }}>הדפסת מדבקות</h2>

              <div className="flex gap-6">
                <div className="flex-1">
                  <label className="block text-right text-gray-600 mb-2">מדבקות ליקוט</label>
                  <select
                    value={pickupStickers}
                    onChange={(e) => setPickupStickers(e.target.value)}
                    className="w-full h-10 px-4 rounded border bg-white text-right"
                    style={{ borderColor: '#E5E5E5' }}
                  >
                    <option value="">בחירת מדבקות ליקוט</option>
                    <option value="10x10">10x10 ס"מ</option>
                    <option value="10x15">10x15 ס"מ</option>
                  </select>
                </div>

                <div className="flex-1">
                  <label className="block text-right text-gray-600 mb-2">מדבקות כללי</label>
                  <select
                    value={generalStickers}
                    onChange={(e) => setGeneralStickers(e.target.value)}
                    className="w-full h-10 px-4 rounded border bg-white text-right"
                    style={{ borderColor: '#E5E5E5' }}
                  >
                    <option value="">בחירת מדבקות כללי</option>
                    <option value="10x10">10x10 ס"מ</option>
                    <option value="10x15">10x15 ס"מ</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
