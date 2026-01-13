import React, { useState } from 'react';
import { Settings, History, Printer, ChevronLeft, ChevronRight, Edit3 } from 'lucide-react';
import { Footer } from './Footer';

interface HistoryTablePageProps {
  onSettingsClick: () => void;
  onCarouselClick: () => void;
  onStickerEditorClick: () => void;
}

// Generate dummy history data
const generateHistoryData = () => {
  return Array.from({ length: 112 }, (_, i) => ({
    id: i + 1,
    type: 270,
    storage: 2700258,
    storageCount: 1,
    storageName: 'מחסן העברות',
    storageDate: '31/12/2021',
    registrationDate: '13:45:46 02/01/2022',
  }));
};

const historyData = generateHistoryData();

export const HistoryTablePage: React.FC<HistoryTablePageProps> = ({ onSettingsClick, onCarouselClick, onStickerEditorClick }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;
  const totalPages = Math.ceil(historyData.length / itemsPerPage);

  const currentData = historyData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FAFBFC' }} dir="rtl">
      {/* Header */}
      <header className="h-[50px] flex items-center justify-between px-6" style={{ background: '#60A511' }}>
        <div className="flex items-center gap-4">
          <button onClick={onSettingsClick} className="p-2 rounded hover:bg-white/10 transition-all">
            <Settings className="w-5 h-5 text-white" />
          </button>
          <button className="p-2 rounded bg-white/20 transition-all">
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
        <div className="max-w-6xl mx-auto">
          {/* Title row */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={onCarouselClick}
              className="flex items-center gap-2 text-green-600 hover:text-green-700"
            >
              <Printer className="w-5 h-5" />
              <span className="underline">הדפסה</span>
            </button>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold" style={{ color: '#4A4A4A' }}>הדפסות אחרונות</h1>
              <ChevronLeft className="w-6 h-6 text-gray-400" />
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-lg shadow overflow-hidden" style={{ border: '1px solid #E5E5E5' }}>
            <table className="w-full" style={{ fontFamily: 'Open Sans', fontSize: '13px' }}>
              <thead>
                <tr style={{ background: '#F8F8F8', borderBottom: '1px solid #E5E5E5' }}>
                  <th className="py-3 px-4 text-right font-medium text-gray-500">סוג</th>
                  <th className="py-3 px-4 text-right font-medium text-gray-500">מחסן</th>
                  <th className="py-3 px-4 text-right font-medium text-gray-500">מחסן</th>
                  <th className="py-3 px-4 text-right font-medium text-gray-500">שם מחסן</th>
                  <th className="py-3 px-4 text-right font-medium text-gray-500">תאריך מחסן ↓</th>
                  <th className="py-3 px-4 text-right font-medium text-gray-500">תאריך רישום ↓</th>
                </tr>
              </thead>
              <tbody>
                {currentData.map((item, index) => (
                  <tr
                    key={item.id}
                    className={`border-b hover:bg-gray-50 ${index % 2 === 1 ? 'bg-gray-50/50' : ''}`}
                    style={{ borderColor: '#F0F0F0' }}
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4 rounded" />
                        <span>{item.type}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">{item.storage}</td>
                    <td className="py-3 px-4">{item.storageCount}</td>
                    <td className="py-3 px-4">{item.storageName}</td>
                    <td className="py-3 px-4">{item.storageDate}</td>
                    <td className="py-3 px-4">{item.registrationDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination and total */}
          <div className="flex items-center justify-between mt-4">
            <div className="text-gray-500" style={{ fontSize: '14px' }}>
              סה"כ הדפסות: {historyData.length}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded hover:bg-gray-100 disabled:opacity-50"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Page numbers */}
              <div className="flex items-center gap-1">
                {[...Array(Math.min(5, totalPages))].map((_, i) => {
                  const pageNum = totalPages - i;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-8 h-8 rounded text-sm font-medium ${
                        currentPage === pageNum
                          ? 'bg-green-600 text-white'
                          : 'hover:bg-gray-100 text-gray-600'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                {totalPages > 5 && <span className="px-2 text-gray-400">...</span>}
                <button
                  onClick={() => setCurrentPage(1)}
                  className={`w-8 h-8 rounded text-sm font-medium ${
                    currentPage === 1 ? 'bg-green-600 text-white' : 'hover:bg-gray-100 text-gray-600'
                  }`}
                >
                  1
                </button>
              </div>

              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded hover:bg-gray-100 disabled:opacity-50"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
