import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Settings, History, Edit3 } from 'lucide-react';
import { Footer } from './Footer';

interface PrintHistoryPageProps {
  onSettingsClick: () => void;
  onBackClick: () => void;
  onStickerEditorClick: () => void;
}

// Generate dummy documents
const generateDummyDocuments = () => {
  return Array.from({ length: 20 }, (_, i) => ({
    id: `doc-${i + 1}`,
    title: 'זימון לביקורת שומה מספר 4',
    subtitle: 'הגדרון: זימון לדיון בשומות לשנים 2021-2022',
    department: 'מחלקת שומה 3',
    office: 'משרד פקיד שומה תל אביב',
    date: `${12 + (i % 20)} באפריל, 2024`,
    caseNumber: `11200984${i}`,
    recipient: 'א.א. שיפוצים כלליים',
    address: 'ההסתדרות 45, חולון',
  }));
};

const documents = generateDummyDocuments();

export const PrintHistoryPage: React.FC<PrintHistoryPageProps> = ({ onSettingsClick, onBackClick, onStickerEditorClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : documents.length - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev < documents.length - 1 ? prev + 1 : 0));
  };

  const getVisibleDocuments = () => {
    const items = [];
    for (let i = -1; i <= 1; i++) {
      let index = currentIndex + i;
      if (index < 0) index = documents.length + index;
      if (index >= documents.length) index = index - documents.length;
      items.push({ doc: documents[index], position: i });
    }
    return items;
  };

  const currentDoc = documents[currentIndex];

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
      <main className="flex-1 flex flex-col items-center justify-center p-8 relative overflow-hidden">
        {/* Carousel */}
        <div className="relative w-full max-w-6xl flex items-center justify-center" style={{ height: '600px' }}>
          {/* Previous button */}
          <button
            onClick={goToPrevious}
            className="absolute right-4 z-50 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all"
            style={{ border: '1px solid #E5E5E5' }}
            data-testid="carousel-prev"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>

          {/* Next button */}
          <button
            onClick={goToNext}
            className="absolute left-4 z-50 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all"
            style={{ border: '1px solid #E5E5E5' }}
            data-testid="carousel-next"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>

          {/* Documents */}
          <div className="relative w-full h-full flex items-center justify-center">
            <AnimatePresence mode="popLayout">
              {getVisibleDocuments().map(({ doc, position }) => {
                const isCenter = position === 0;
                const offset = position * 350;
                const scale = isCenter ? 1 : 0.85;
                const blur = isCenter ? 0 : 4;
                const opacity = isCenter ? 1 : 0.7;
                const zIndex = isCenter ? 10 : 5;

                return (
                  <motion.div
                    key={`${doc.id}-${position}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                      opacity,
                      scale,
                      x: offset,
                      filter: `blur(${blur}px)`,
                      zIndex,
                    }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    className="absolute cursor-pointer"
                    onClick={() => !isCenter && setCurrentIndex(documents.indexOf(doc))}
                    data-testid={isCenter ? 'carousel-center-item' : 'carousel-side-item'}
                  >
                    {/* Document card */}
                    <div
                      className="bg-white rounded-lg shadow-xl overflow-hidden"
                      style={{
                        width: '380px',
                        height: '520px',
                        border: isCenter ? '2px solid #60A511' : '1px solid #E5E5E5',
                      }}
                    >
                      {/* Document content */}
                      <div className="p-6 h-full flex flex-col" style={{ fontFamily: 'Open Sans', fontSize: '11px' }}>
                        {/* Header */}
                        <div className="flex justify-between items-start mb-4">
                          <div className="text-right">
                            <div className="font-bold text-sm" style={{ color: '#4A4A4A' }}>{doc.department}</div>
                            <div className="text-gray-500 text-xs">{doc.office}</div>
                            <div className="text-gray-400 text-xs mt-1">{doc.date}</div>
                            <div className="text-gray-400 text-xs">מספר תיק: {doc.caseNumber}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500">רשות המסים בישראל</span>
                            <div className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center bg-gray-50">
                              <span className="text-[8px] text-gray-400">לוגו</span>
                            </div>
                          </div>
                        </div>

                        {/* Recipient */}
                        <div className="mb-4 text-right">
                          <div className="font-bold text-xs mb-1">לכבוד</div>
                          <div className="text-xs">{doc.recipient}</div>
                          <div className="text-xs text-gray-500">{doc.address}</div>
                        </div>

                        <div className="font-bold text-xs mb-3">א.נ.</div>

                        {/* Title */}
                        <div className="bg-gray-50 rounded p-3 mb-3">
                          <div className="font-bold text-center text-sm" style={{ color: '#4A4A4A' }}>
                            {doc.title}
                          </div>
                          <div className="text-center text-xs text-gray-500 mt-1">
                            {doc.subtitle}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 text-xs text-gray-600 space-y-2">
                          <p>1. הינך מוזמן לדיון במשרדינו בתאריך 15/05/2024 בשעה 10:00.</p>
                          <p>2. נא להצטייד בפנקסי החשבונות, דוחות רווח והפסד וכל מסמך רלוונטי אחר.</p>
                          <p>3. ניתן לראות מייצג על ידי רואה חשבון או יועץ מס מוסמך לכך.</p>
                        </div>

                        {/* Signature */}
                        <div className="mt-4 text-right border-t pt-4">
                          <div className="font-bold text-xs">בכבוד רב,</div>
                          <div className="text-xs mt-1 font-bold">אבינדר פרידמן</div>
                          <div className="text-xs text-gray-500">פקיד שומה ראשי</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
