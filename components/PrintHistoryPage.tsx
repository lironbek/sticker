import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  History,
  ArrowRight,
  Printer,
  Calendar,
  Hash,
  User,
  Download,
  Trash2
} from 'lucide-react';

interface PrintHistoryPageProps {
  onBack: () => void;
}

// Generate 20 dummy printed stickers
const generateDummyStickers = () => {
  const customers = ['ישראל ישראלי', 'דוד כהן', 'שרה לוי', 'משה פרץ', 'רחל אברהם', 'יעקב גולן'];
  const products = ['חולצה לבנה', 'מכנסי ג\'ינס', 'שמלת ערב', 'חליפה שחורה', 'סריג צמר', 'מעיל חורף'];

  return Array.from({ length: 20 }, (_, i) => ({
    id: `sticker-${i + 1}`,
    orderNumber: `ORD-2025-${String(1000 + i).padStart(4, '0')}`,
    customerName: customers[i % customers.length],
    product: products[i % products.length],
    date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toLocaleDateString('he-IL'),
    copies: Math.floor(Math.random() * 10) + 1,
    size: i % 2 === 0 ? '10x10' : '10x15',
  }));
};

const dummyStickers = generateDummyStickers();

export const PrintHistoryPage: React.FC<PrintHistoryPageProps> = ({ onBack }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : dummyStickers.length - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev < dummyStickers.length - 1 ? prev + 1 : 0));
  };

  const getVisibleStickers = () => {
    const items = [];
    for (let i = -2; i <= 2; i++) {
      let index = currentIndex + i;
      if (index < 0) index = dummyStickers.length + index;
      if (index >= dummyStickers.length) index = index - dummyStickers.length;
      items.push({ sticker: dummyStickers[index], position: i });
    }
    return items;
  };

  const currentSticker = dummyStickers[currentIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col" dir="rtl">
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur-md border-b border-slate-700 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
              data-testid="back-button"
            >
              <ArrowRight className="w-5 h-5" />
              חזרה לעורך
            </button>
          </div>
          <div className="flex items-center gap-3">
            <History className="w-5 h-5 text-green-500" />
            <h1 className="text-xl font-bold text-white">היסטוריית הדפסות</h1>
          </div>
          <div className="text-slate-400 text-sm">
            {currentIndex + 1} / {dummyStickers.length}
          </div>
        </div>
      </header>

      {/* Carousel Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        {/* Carousel */}
        <div className="relative w-full max-w-6xl h-[500px] flex items-center justify-center">
          {/* Navigation Buttons */}
          <button
            onClick={goToPrevious}
            className="absolute right-0 z-50 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-4 rounded-full transition-all shadow-lg"
            data-testid="carousel-prev"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <button
            onClick={goToNext}
            className="absolute left-0 z-50 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-4 rounded-full transition-all shadow-lg"
            data-testid="carousel-next"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Sticker Cards */}
          <div className="relative w-full h-full flex items-center justify-center">
            <AnimatePresence mode="popLayout">
              {getVisibleStickers().map(({ sticker, position }) => {
                const isCenter = position === 0;
                const absPosition = Math.abs(position);

                return (
                  <motion.div
                    key={`${sticker.id}-${position}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                      opacity: isCenter ? 1 : 0.5 - absPosition * 0.15,
                      scale: isCenter ? 1 : 0.8 - absPosition * 0.1,
                      x: position * 280,
                      zIndex: 10 - absPosition,
                      filter: isCenter ? 'blur(0px)' : `blur(${absPosition * 3}px)`,
                    }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    className="absolute cursor-pointer"
                    onClick={() => !isCenter && setCurrentIndex(dummyStickers.indexOf(sticker))}
                    data-testid={isCenter ? 'carousel-center-item' : 'carousel-side-item'}
                  >
                    {/* Sticker Card */}
                    <div
                      className={`bg-white rounded-2xl shadow-2xl overflow-hidden transition-all ${
                        isCenter ? 'ring-4 ring-green-500/50' : ''
                      }`}
                      style={{
                        width: sticker.size === '10x10' ? 280 : 280,
                        height: sticker.size === '10x10' ? 280 : 380,
                      }}
                    >
                      {/* Sticker Content */}
                      <div className="p-6 h-full flex flex-col">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                          <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                            {sticker.size} ס״מ
                          </span>
                          <span className="text-xs text-slate-400 font-medium">
                            {sticker.date}
                          </span>
                        </div>

                        {/* Order Info */}
                        <div className="flex-1 space-y-3">
                          <div className="flex items-center gap-2">
                            <Hash className="w-4 h-4 text-slate-400" />
                            <span className="text-sm font-bold text-slate-700">{sticker.orderNumber}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-slate-400" />
                            <span className="text-sm text-slate-600">{sticker.customerName}</span>
                          </div>
                          <div className="text-sm text-slate-500 bg-slate-50 p-3 rounded-xl">
                            {sticker.product}
                          </div>
                        </div>

                        {/* Barcode Placeholder */}
                        <div className="mt-4 pt-3 border-t border-slate-100">
                          <div className="h-12 bg-gradient-to-r from-slate-800 via-slate-600 to-slate-800 rounded-lg flex items-end justify-center pb-1">
                            <span className="text-[10px] text-white font-mono">{sticker.orderNumber}</span>
                          </div>
                        </div>

                        {/* Copies */}
                        <div className="mt-3 text-center text-xs text-slate-400">
                          הודפס {sticker.copies} עותקים
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Current Sticker Details */}
        <motion.div
          key={currentSticker.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 bg-slate-800/50 backdrop-blur-md rounded-2xl p-6 border border-slate-700 max-w-lg w-full"
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Printer className="w-5 h-5 text-green-500" />
            פרטי הדפסה
          </h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-slate-400">מספר הזמנה:</span>
              <p className="text-white font-bold">{currentSticker.orderNumber}</p>
            </div>
            <div>
              <span className="text-slate-400">לקוח:</span>
              <p className="text-white font-bold">{currentSticker.customerName}</p>
            </div>
            <div>
              <span className="text-slate-400">תאריך הדפסה:</span>
              <p className="text-white font-bold">{currentSticker.date}</p>
            </div>
            <div>
              <span className="text-slate-400">גודל מדבקה:</span>
              <p className="text-white font-bold">{currentSticker.size} ס״מ</p>
            </div>
          </div>
          <div className="mt-4 flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold transition-all">
              <Printer className="w-4 h-4" />
              הדפס שוב
            </button>
            <button className="flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-white py-3 px-4 rounded-xl font-bold transition-all">
              <Download className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Pagination Dots */}
        <div className="mt-6 flex items-center gap-2">
          {dummyStickers.slice(0, 10).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex ? 'bg-green-500 w-6' : 'bg-slate-600 hover:bg-slate-500'
              }`}
            />
          ))}
          {dummyStickers.length > 10 && (
            <span className="text-slate-500 text-xs mr-2">+{dummyStickers.length - 10}</span>
          )}
        </div>
      </div>
    </div>
  );
};
