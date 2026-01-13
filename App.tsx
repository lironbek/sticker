
import React, { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import {
  Plus,
  Minus,
  Type,
  Barcode as BarcodeIcon,
  Trash2,
  Printer,
  ChevronRight,
  ChevronLeft,
  AlignRight,
  AlignCenter,
  AlignLeft,
  Image as ImageIcon,
  Eye,
  X,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Maximize,
  User,
  Hash,
  MapPin,
  Files,
  Check,
  Palette,
  Square,
  Circle,
  Shapes,
  QrCode as QrCodeIcon,
  LogOut,
  Save,
  ChevronDown,
  Settings,
  History,
  Minus as LineIcon,
  Calendar,
  RefreshCw,
  Code,
  Copy,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { StickerElement, StickerConfig, ElementType } from './types';
import { Barcode } from './components/Barcode';
import { QRCode } from './components/QRCode';

// Figma Colors
const COLORS_FIGMA = {
  primary: '#60A511',
  primaryDark: '#308525',
  background: '#FAFBFC',
  cardBg: '#F5F5F5',
  sectionBg: '#F8F8F8',
  text: '#4A4A4A',
  textLight: '#838383',
  textMuted: '#414141',
  border: '#E5E5E5',
  white: '#FFFFFF',
};

const INITIAL_CONFIG: StickerConfig = {
  width: 400,
  height: 400,
  unit: 'px',
  padding: 20,
  borderRadius: 0,
  backgroundColor: '#ffffff'
};

const getTodayDate = () => new Date().toLocaleDateString('he-IL');

const AVAILABLE_PARAMETERS = [
  { label: 'שם לקוח', key: 'customerName', defaultTitle: 'שם לקוח: ', sampleValue: 'ישראל ישראלי', icon: User },
  { label: 'מספר הזמנה', key: 'orderNumber', defaultTitle: 'מספר הזמנה: ', sampleValue: 'ORD-2025-001', icon: Hash },
  { label: 'העתק / כמות', key: 'copyCount', defaultTitle: 'העתק ', sampleValue: '1 מתוך 10', icon: Files },
  { label: 'כתובת', key: 'address', defaultTitle: 'כתובת: ', sampleValue: 'רחוב הרצל 12, תל אביב', icon: MapPin },
];

const COLORS = [
  '#000000', '#ffffff', '#ef4444', '#f97316', '#f59e0b', '#10b981', '#3b82f6', '#6366f1', '#a855f7'
];

type SizePreset = '10x10' | '10x15';

interface AppProps {
  onLogout?: () => void;
  onGoToHistory?: () => void;
}

const App: React.FC<AppProps> = ({ onLogout, onGoToHistory }) => {
  const [elements, setElements] = useState<StickerElement[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [config, setConfig] = useState<StickerConfig>(INITIAL_CONFIG);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);
  const [sizePreset, setSizePreset] = useState<SizePreset>('10x10');
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const [zoom, setZoom] = useState(1.0);
  const [panOffset, setPanOffset] = useState({ x: 0, y: -40 });

  const viewportRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const editingElement = useMemo(() => elements.find(el => el.id === selectedId), [elements, selectedId]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -0.1 : 0.1;
        setZoom(prev => Math.min(4.0, Math.max(0.1, prev + delta)));
      } else if (e.shiftKey) {
        e.preventDefault();
        setPanOffset(prev => ({ ...prev, x: prev.x - e.deltaY }));
      } else {
        e.preventDefault();
        setPanOffset(prev => ({ ...prev, y: prev.y - e.deltaY }));
      }
    };

    viewport.addEventListener('wheel', handleWheel, { passive: false });
    return () => viewport.removeEventListener('wheel', handleWheel);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    if (isProfileOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isProfileOpen]);

  const deleteElement = useCallback((id: string) => {
    setElements(elements => elements.filter(el => el.id !== id));
    if (selectedId === id) setSelectedId(null);
  }, [selectedId]);

  const resetSticker = useCallback(() => {
    if (window.confirm('האם אתה בטוח שברצונך לאפס את המדבקה? כל האלמנטים יימחקו.')) {
      setElements([]);
      setSelectedId(null);
      setConfig(INITIAL_CONFIG);
      setSizePreset('10x10');
      setZoom(1.0);
      setPanOffset({ x: 0, y: -40 });
    }
  }, []);

  const generateHTML = useCallback(() => {
    const stickerStyles = `
      position: relative;
      width: ${config.width}px;
      height: ${config.height}px;
      background-color: ${config.backgroundColor};
      overflow: hidden;
      border: 1px solid #ddd;
      font-family: 'Open Sans', sans-serif;
      direction: rtl;
    `;

    const elementsHTML = elements.map(el => {
      const commonStyles = `
        position: absolute;
        left: ${el.x}px;
        top: ${el.y}px;
        width: ${el.width}px;
        height: ${el.height}px;
        color: ${el.color};
        text-align: ${el.textAlign};
        font-size: ${el.fontSize}px;
        font-weight: ${el.fontWeight};
        display: flex;
        align-items: center;
        justify-content: ${el.textAlign === 'center' ? 'center' : el.textAlign === 'right' ? 'flex-start' : 'flex-end'};
        ${el.backgroundColor ? `background-color: ${el.backgroundColor};` : ''}
        ${el.borderWidth ? `border: ${el.borderWidth}px solid ${el.borderColor};` : ''}
        ${el.type === 'shape' && el.shapeType === 'circle' ? 'border-radius: 50%;' : ''}
      `;

      let content = '';
      if (el.type === 'text' || el.type === 'dynamic') {
        const text = el.type === 'dynamic' ? `${el.content}${el.sampleValue || ''}` : el.content;
        content = `<div style="width: 100%; padding: 0 4px; overflow: hidden; white-space: nowrap;">${text}</div>`;
      } else if (el.type === 'barcode') {
        content = `<div style="width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center;">
          <div style="flex: 1; width: 100%; background: repeating-linear-gradient(90deg, #000, #000 2px, #fff 2px, #fff 4px);"></div>
          ${!el.hideBarcodeText ? `<div style="font-size: 10px; margin-top: 2px; font-family: monospace;">${el.content}</div>` : ''}
        </div>`;
      } else if (el.type === 'qr') {
        const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(el.content)}`;
        content = `<img src="${qrUrl}" style="width: 100%; height: 100%; object-fit: contain;" />`;
      } else if (el.type === 'image') {
        content = `<img src="${el.content}" style="width: 100%; height: 100%; object-fit: contain;" />`;
      } else if (el.type === 'shape' && el.shapeType === 'line') {
        content = `<div style="width: 100%; height: 100%; background-color: ${el.borderColor};"></div>`;
      }

      return `  <div style="${commonStyles.replace(/\s+/g, ' ').trim()}">\n    ${content}\n  </div>`;
    }).join('\n');

    return `<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="UTF-8">
  <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;700&display=swap" rel="stylesheet">
  <style>
    body { margin: 0; padding: 20px; display: flex; justify-content: center; background: #f0f0f0; }
    .sticker-container { ${stickerStyles.replace(/\s+/g, ' ').trim()} }
  </style>
</head>
<body>
<div class="sticker-container">
${elementsHTML}
</div>
</body>
</html>`;
  }, [config, elements]);

  const downloadHTML = () => {
    const html = generateHTML();
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'comax-label.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = () => {
    const html = generateHTML();
    navigator.clipboard.writeText(html);
    alert('הקוד הועתק לקליפבורד!');
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
        const target = e.target as HTMLElement;
        const isTyping = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;
        if (!isTyping) {
          e.preventDefault();
          deleteElement(selectedId);
        }
      }
      if (e.key === 'Escape') {
        setSelectedId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedId, deleteElement]);

  const addElement = (type: ElementType, x: number, y: number, initialContent?: string, fieldKey?: string, shapeType: 'rect' | 'circle' | 'line' = 'rect') => {
    const width = type === 'barcode' ? 180 : type === 'image' ? 120 : type === 'qr' ? 80 : type === 'shape' ? (shapeType === 'line' ? 200 : 80) : 250;
    const height = type === 'barcode' ? 80 : type === 'image' ? 120 : type === 'qr' ? 80 : type === 'shape' ? (shapeType === 'line' ? 2 : 80) : 50;

    const defaultParams = fieldKey ? AVAILABLE_PARAMETERS.find(p => p.key === fieldKey) : null;

    let sampleValue = defaultParams?.sampleValue || '';
    if (fieldKey === 'currentDate' && !sampleValue) {
      sampleValue = getTodayDate();
    }

    const newElement: StickerElement = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      shapeType: type === 'shape' ? shapeType : undefined,
      fieldKey,
      x: x - (width / 2),
      y: y - (height / 2),
      width,
      height,
      content: initialContent || (type === 'barcode' ? '7290000000000' : type === 'qr' ? 'https://comax.co.il' : 'טקסט חדש'),
      sampleValue,
      fontSize: 18,
      fontFamily: 'Open Sans',
      color: '#000000',
      backgroundColor: type === 'shape' && shapeType !== 'line' ? 'transparent' : 'transparent',
      borderColor: type === 'shape' ? '#000000' : 'transparent',
      borderWidth: type === 'shape' ? (shapeType === 'line' ? 0 : 2) : 0,
      fontWeight: 'normal',
      textAlign: 'right',
      rotation: 0,
      barcodeStyle: type === 'barcode' ? 'standard' : undefined
    };
    setElements(prev => [...prev, newElement]);
    setSelectedId(newElement.id);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (readerEvent) => {
        const content = readerEvent.target?.result as string;
        addElement('image', config.width / 2, config.height / 2, content);
      };
      reader.readAsDataURL(file);
    }
  };

  const updateElement = (id: string, updates: Partial<StickerElement> | ((el: StickerElement) => Partial<StickerElement>)) => {
    setElements(prev => prev.map(el => {
      if (el.id === id) {
        const u = typeof updates === 'function' ? updates(el) : updates;
        return { ...el, ...u };
      }
      return el;
    }));
  };

  const handleResize = (e: React.MouseEvent, el: StickerElement, handle: string) => {
    e.stopPropagation();
    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    const startW = el.width;
    const startH = el.height;
    const startPosX = el.x;
    const startPosY = el.y;
    const ratio = startW / startH;
    const isAspectLocked = el.type === 'barcode' || el.type === 'qr' || el.type === 'image';

    const onMouseMove = (moveEvent: MouseEvent) => {
      const dx = (moveEvent.clientX - startX) / zoom;
      const dy = (moveEvent.clientY - startY) / zoom;

      let newW = startW;
      let newH = startH;
      let newX = startPosX;
      let newY = startPosY;

      if (handle.includes('e')) newW = Math.max(1, startW + dx);
      if (handle.includes('w')) {
        newW = Math.max(1, startW - dx);
        newX = startPosX + (startW - newW);
      }
      if (handle.includes('s')) newH = Math.max(1, startH + dy);
      if (handle.includes('n')) {
        newH = Math.max(1, startH - dy);
        newY = startPosY + (startH - newH);
      }

      if (isAspectLocked && (handle === 'nw' || handle === 'ne' || handle === 'sw' || handle === 'se')) {
         if (Math.abs(dx) > Math.abs(dy)) {
            newH = newW / ratio;
         } else {
            newW = newH * ratio;
         }
      }

      updateElement(el.id, { width: newW, height: newH, x: newX, y: newY });
    };

    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };

  const handleDrag = (e: React.MouseEvent, el: StickerElement) => {
    e.stopPropagation();
    const startX = e.clientX;
    const startY = e.clientY;
    const startPosX = el.x;
    const startPosY = el.y;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const dx = (moveEvent.clientX - startX) / zoom;
      const dy = (moveEvent.clientY - startY) / zoom;
      updateElement(el.id, { x: startPosX + dx, y: startPosY + dy });
    };

    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };

  const fitToScreen = useCallback(() => {
    if (!viewportRef.current) return;
    const viewportWidth = viewportRef.current.clientWidth - 100;
    const viewportHeight = viewportRef.current.clientHeight - 150;
    const scaleX = viewportWidth / config.width;
    const scaleY = viewportHeight / config.height;
    setZoom(Math.min(scaleX, scaleY, 2.0));
    setPanOffset({ x: 0, y: -40 });
  }, [config.width, config.height]);

  const handlePresetChange = (preset: SizePreset) => {
    setSizePreset(preset);
    if (preset === '10x10') setConfig(prev => ({ ...prev, width: 400, height: 400 }));
    else if (preset === '10x15') setConfig(prev => ({ ...prev, width: 400, height: 600 }));
    setTimeout(fitToScreen, 50);
  };

  const getDisplayContent = (el: StickerElement) => {
    if (el.type === 'barcode' || el.type === 'image' || el.type === 'shape' || el.type === 'qr') return el.content;
    if (el.type === 'dynamic') {
      const displayValue = el.sampleValue || '';
      return `${el.content}${displayValue}`;
    }
    return el.content;
  };

  const renderStickerContent = (isPreview: boolean) => (
    <div
      className={`relative bg-white transition-all shadow-2xl ${isPreview ? 'print-area' : ''}`}
      style={{
        width: config.width,
        height: config.height,
        transform: isPreview ? 'none' : `scale(${zoom})`,
        transformOrigin: 'center center',
      }}
    >
      {elements.map((el) => {
        const isSelected = !isPreview && selectedId === el.id;
        return (
          <div
            key={el.id}
            onMouseDown={(e) => { if(!isPreview) { setSelectedId(el.id); handleDrag(e, el); } }}
            className={`absolute select-none cursor-move`}
            style={{
              left: el.x,
              top: el.y,
              width: el.width,
              height: el.height,
              color: el.color,
              backgroundColor: el.backgroundColor,
              borderColor: isSelected ? COLORS_FIGMA.primary : el.borderColor,
              borderWidth: isSelected ? 2 : el.borderWidth,
              borderStyle: isSelected || el.borderWidth ? 'solid' : 'none',
              borderRadius: el.type === 'shape' && el.shapeType === 'circle' ? '50%' : '0px',
              textAlign: el.textAlign,
              fontSize: `${el.fontSize}px`,
              fontFamily: el.fontFamily,
              fontWeight: el.fontWeight,
              display: 'flex',
              alignItems: 'center',
              justifyContent: el.textAlign === 'center' ? 'center' : el.textAlign === 'right' ? 'flex-start' : 'flex-end',
              zIndex: isSelected ? 50 : 10,
            }}
          >
            {el.type === 'barcode' ? (
              <Barcode value={el.content} width={el.width} height={el.height} hideText={el.hideBarcodeText} style={el.barcodeStyle} />
            ) : el.type === 'qr' ? (
              <QRCode value={el.content} width={el.width} height={el.height} />
            ) : el.type === 'image' ? (
              <img src={el.content} className="w-full h-full object-contain pointer-events-none" alt="" />
            ) : el.type === 'shape' ? (
               el.shapeType === 'line' ? <div className="w-full h-full bg-current" style={{ color: el.borderColor }} /> : null
            ) : (
              <div className="w-full px-1 overflow-hidden" style={{ direction: 'rtl' }}>{getDisplayContent(el)}</div>
            )}

            {isSelected && (
              <>
                {['n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se'].map((h) => (
                  <div
                    key={h}
                    onMouseDown={(e) => handleResize(e, el, h)}
                    className={`absolute w-2.5 h-2.5 bg-white z-[60] hover:scale-125 transition-transform
                      ${h === 'n' ? 'top-0 left-1/2 -translate-x-1/2 cursor-ns-resize' : ''}
                      ${h === 's' ? 'bottom-0 left-1/2 -translate-x-1/2 cursor-ns-resize' : ''}
                      ${h === 'e' ? 'top-1/2 right-0 -translate-y-1/2 cursor-ew-resize' : ''}
                      ${h === 'w' ? 'top-1/2 left-0 -translate-y-1/2 cursor-ew-resize' : ''}
                      ${h === 'nw' ? 'top-0 left-0 -translate-x-1/2 -translate-y-1/2 cursor-nwse-resize' : ''}
                      ${h === 'ne' ? 'top-0 right-0 translate-x-1/2 -translate-y-1/2 cursor-nesw-resize' : ''}
                      ${h === 'sw' ? 'bottom-0 left-0 -translate-x-1/2 translate-y-1/2 cursor-nesw-resize' : ''}
                      ${h === 'se' ? 'bottom-0 right-0 translate-x-1/2 translate-y-1/2 cursor-nwse-resize' : ''}
                    `}
                    style={{ border: `2px solid ${COLORS_FIGMA.primary}` }}
                  />
                ))}
              </>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: COLORS_FIGMA.background, fontFamily: 'Open Sans, sans-serif' }} dir="rtl">
      <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />

      {/* Sidebar */}
      <aside
        className={`flex flex-col transition-all duration-300 no-print shadow-xl z-20 ${isSidebarOpen ? 'w-80' : 'w-0 overflow-hidden'}`}
        style={{ background: COLORS_FIGMA.white, borderLeft: `1px solid ${COLORS_FIGMA.border}` }}
      >
        <div className="p-6 flex-1 overflow-y-auto">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-xl shadow-lg" style={{ background: COLORS_FIGMA.primary }}>
              <Printer className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold" style={{ color: COLORS_FIGMA.text }}>COMAX</h1>
              <span className="text-xs" style={{ color: COLORS_FIGMA.textLight }}>עורך מדבקות</span>
            </div>
          </div>

          <div className="space-y-6">
            {/* Sticker Size */}
            <section className="p-4 rounded-lg" style={{ background: COLORS_FIGMA.sectionBg }}>
              <h2 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: COLORS_FIGMA.textLight }}>גודל מדבקה (ס״מ)</h2>
              <div className="grid grid-cols-2 gap-2">
                {['10x10', '10x15'].map((id) => (
                  <button
                    key={id}
                    onClick={() => handlePresetChange(id as SizePreset)}
                    className="p-3 rounded-lg transition-all text-sm font-bold"
                    style={{
                      background: sizePreset === id ? COLORS_FIGMA.primary : COLORS_FIGMA.white,
                      color: sizePreset === id ? COLORS_FIGMA.white : COLORS_FIGMA.text,
                      border: `1px solid ${sizePreset === id ? COLORS_FIGMA.primary : COLORS_FIGMA.border}`,
                    }}
                  >
                    {id.replace('x', ' × ')} ס״מ
                  </button>
                ))}
              </div>
            </section>

            {/* Quick Add */}
            <section className="p-4 rounded-lg" style={{ background: COLORS_FIGMA.sectionBg }}>
              <h2 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: COLORS_FIGMA.textLight }}>הוספה מהירה</h2>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'text', icon: Type, label: 'טקסט' },
                  { id: 'barcode', icon: BarcodeIcon, label: 'ברקוד' },
                  { id: 'qr', icon: QrCodeIcon, label: 'QR' },
                  { id: 'image', icon: ImageIcon, label: 'לוגו' },
                  { id: 'shape', icon: Shapes, label: 'צורות' },
                  { id: 'date', icon: Calendar, label: 'תאריך' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (item.id === 'image') fileInputRef.current?.click();
                      else if (item.id === 'date') addElement('dynamic', config.width/2, config.height/2, 'תאריך: ', 'currentDate');
                      else addElement(item.id as any, config.width/2, config.height/2, undefined, undefined, item.id === 'shape' ? 'rect' : 'rect');
                    }}
                    className="flex flex-col items-center p-3 rounded-lg transition-all group"
                    style={{ background: COLORS_FIGMA.white, border: `1px solid ${COLORS_FIGMA.border}` }}
                  >
                    <item.icon className="w-5 h-5 mb-1 transition-colors" style={{ color: COLORS_FIGMA.textLight }} />
                    <span className="text-xs font-bold" style={{ color: COLORS_FIGMA.text }}>{item.label}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Parameters */}
            <section className="p-4 rounded-lg" style={{ background: COLORS_FIGMA.sectionBg }}>
              <h2 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: COLORS_FIGMA.textLight }}>פרמטרים</h2>
              <div className="grid grid-cols-2 gap-2">
                {AVAILABLE_PARAMETERS.map(p => (
                  <button
                    key={p.key}
                    onClick={() => addElement('dynamic', config.width/2, config.height/2, p.defaultTitle, p.key)}
                    className="flex flex-col items-center p-3 rounded-lg transition-all"
                    style={{ background: COLORS_FIGMA.white, border: `1px solid ${COLORS_FIGMA.border}` }}
                  >
                    <p.icon className="w-5 h-5 mb-1" style={{ color: COLORS_FIGMA.textLight }} />
                    <span className="text-xs font-bold text-center" style={{ color: COLORS_FIGMA.text }}>{p.label}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Actions */}
            <section>
              <button
                onClick={resetSticker}
                className="w-full flex items-center justify-center gap-2 p-3 rounded-lg transition-all font-bold text-sm"
                style={{ background: '#FEE2E2', color: '#DC2626', border: '1px solid #FECACA' }}
              >
                <Trash2 className="w-4 h-4" />
                איפוס וניקוי המדבקה
              </button>
            </section>
          </div>
        </div>

        {/* Footer info */}
        <div className="p-4 text-center text-xs" style={{ color: COLORS_FIGMA.textLight, borderTop: `1px solid ${COLORS_FIGMA.border}` }}>
          MAC 20:41:53:9E:FF • Version: 5.1.0.4
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Green Header */}
        <header className="h-[50px] flex items-center justify-between px-6 no-print" style={{ background: COLORS_FIGMA.primary }}>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded hover:bg-white/10 transition-all"
            >
              {isSidebarOpen ? <ChevronRight className="w-5 h-5 text-white" /> : <ChevronLeft className="w-5 h-5 text-white" />}
            </button>
            <button onClick={onGoToHistory} className="p-2 rounded hover:bg-white/10 transition-all">
              <History className="w-5 h-5 text-white" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-white font-bold text-lg" style={{ fontFamily: 'Arial Black, sans-serif' }}>COMAX</span>
            <span className="text-white/80 text-sm">Mobile Print Server</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-white/10 p-1 rounded-lg">
              <button onClick={() => setIsPreviewOpen(true)} className="p-2 text-white hover:bg-white/10 rounded transition-all" title="תצוגה מקדימה">
                <Eye className="w-4 h-4" />
              </button>
              <button onClick={() => setIsCodeModalOpen(true)} className="p-2 text-white hover:bg-white/10 rounded transition-all" title="קוד HTML">
                <Code className="w-4 h-4" />
              </button>
              <button onClick={() => window.print()} className="p-2 text-white hover:bg-white/10 rounded transition-all" title="הדפסה">
                <Printer className="w-4 h-4" />
              </button>
              <button onClick={downloadHTML} className="p-2 text-white hover:bg-white/10 rounded transition-all" title="שמירת HTML">
                <Save className="w-4 h-4" />
              </button>
            </div>

            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 p-1.5 bg-white/10 rounded-full hover:bg-white/20 transition-all"
              >
                <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-bold">
                  U
                </div>
                <ChevronDown className={`w-3.5 h-3.5 text-white transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 mt-2 w-56 rounded-lg shadow-xl overflow-hidden z-[100]"
                    style={{ background: COLORS_FIGMA.white, border: `1px solid ${COLORS_FIGMA.border}` }}
                  >
                    <div className="p-3" style={{ background: COLORS_FIGMA.sectionBg, borderBottom: `1px solid ${COLORS_FIGMA.border}` }}>
                      <span className="block font-bold" style={{ color: COLORS_FIGMA.text }}>משתמש קומקס</span>
                      <span className="text-xs" style={{ color: COLORS_FIGMA.textLight }}>ניהול מערכת</span>
                    </div>
                    <div className="p-2">
                      <button
                        onClick={() => { setIsProfileOpen(false); onGoToHistory?.(); }}
                        className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-all text-sm font-medium"
                        style={{ color: COLORS_FIGMA.text }}
                      >
                        <History className="w-4 h-4" /> היסטוריית הדפסות
                      </button>
                      <button
                        onClick={() => { setIsProfileOpen(false); }}
                        className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-all text-sm font-medium"
                        style={{ color: COLORS_FIGMA.text }}
                      >
                        <Settings className="w-4 h-4" /> הגדרות
                      </button>
                      <div className="h-px my-1" style={{ background: COLORS_FIGMA.border }} />
                      <button
                        onClick={() => onLogout?.()}
                        className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-red-50 transition-all text-sm font-medium text-red-600"
                      >
                        <LogOut className="w-4 h-4" /> התנתקות
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Canvas Area */}
        <div
          ref={viewportRef}
          className="flex-1 relative overflow-hidden cursor-default"
          style={{ background: `repeating-conic-gradient(${COLORS_FIGMA.border} 0% 25%, ${COLORS_FIGMA.background} 0% 50%) 50% / 20px 20px` }}
        >
          <div className="absolute inset-0 flex items-center justify-center" style={{ transform: `translate(${panOffset.x}px, ${panOffset.y}px)` }}>
            {renderStickerContent(false)}
          </div>
        </div>

        {/* Bottom Toolbar */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 no-print w-full max-w-[95%] px-4 z-50 pointer-events-none">
          <AnimatePresence mode="wait">
            {!editingElement ? (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="shadow-xl px-8 py-4 rounded-full flex items-center justify-between pointer-events-auto"
                style={{ background: COLORS_FIGMA.white, border: `1px solid ${COLORS_FIGMA.border}` }}
              >
                <div className="flex gap-8">
                  <div className="text-center">
                    <span className="block text-[10px] font-bold uppercase" style={{ color: COLORS_FIGMA.textLight }}>גובה</span>
                    <span className="font-bold" style={{ color: COLORS_FIGMA.text }}>{Math.round(config.height)}px</span>
                  </div>
                  <div className="text-center">
                    <span className="block text-[10px] font-bold uppercase" style={{ color: COLORS_FIGMA.textLight }}>רוחב</span>
                    <span className="font-bold" style={{ color: COLORS_FIGMA.text }}>{Math.round(config.width)}px</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 p-1 rounded-full" style={{ background: COLORS_FIGMA.sectionBg, border: `1px solid ${COLORS_FIGMA.border}` }}>
                  <button onClick={fitToScreen} className="p-2 rounded-full transition-all hover:bg-white" title="התאם למסך">
                    <Maximize className="w-4 h-4" style={{ color: COLORS_FIGMA.textLight }} />
                  </button>
                  <button onClick={() => {setZoom(1.0); setPanOffset({ x: 0, y: -40 });}} className="p-2 rounded-full transition-all hover:bg-white" title="איפוס">
                    <RotateCcw className="w-4 h-4" style={{ color: COLORS_FIGMA.textLight }} />
                  </button>
                  <div className="w-px h-5 mx-1" style={{ background: COLORS_FIGMA.border }} />
                  <button onClick={() => setZoom(z => Math.max(0.1, z - 0.1))} className="p-2 rounded-full transition-all hover:bg-white">
                    <ZoomOut className="w-4 h-4" style={{ color: COLORS_FIGMA.textLight }} />
                  </button>
                  <span className="text-xs font-bold min-w-[40px] text-center" style={{ color: COLORS_FIGMA.text }}>{Math.round(zoom * 100)}%</span>
                  <button onClick={() => setZoom(z => Math.min(4.0, z + 0.1))} className="p-2 rounded-full transition-all hover:bg-white">
                    <ZoomIn className="w-4 h-4" style={{ color: COLORS_FIGMA.textLight }} />
                  </button>
                </div>
                <div className="text-xs font-bold uppercase tracking-widest" style={{ color: COLORS_FIGMA.primary }}>{sizePreset}</div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="shadow-xl px-6 py-4 rounded-full flex items-center justify-between gap-4 pointer-events-auto"
                style={{ background: COLORS_FIGMA.white, border: `1px solid ${COLORS_FIGMA.border}` }}
              >
                <div className="flex-1 flex gap-3 items-center">
                  {(editingElement.type === 'text' || editingElement.type === 'qr') && (
                    <input
                      type="text"
                      value={editingElement.content}
                      onChange={(e) => updateElement(editingElement.id, { content: e.target.value })}
                      className="flex-1 rounded-full px-5 py-2 text-sm font-medium outline-none"
                      style={{ background: COLORS_FIGMA.sectionBg, border: `1px solid ${COLORS_FIGMA.border}`, color: COLORS_FIGMA.text }}
                      placeholder="ערוך תוכן..."
                    />
                  )}
                  {editingElement.type === 'dynamic' && (
                    <div className="flex-1 flex gap-2 items-center">
                      <input
                        type="text"
                        value={editingElement.content}
                        onChange={(e) => updateElement(editingElement.id, { content: e.target.value })}
                        className="flex-1 rounded-full px-4 py-1.5 text-xs font-medium outline-none"
                        style={{ background: COLORS_FIGMA.sectionBg, border: `1px solid ${COLORS_FIGMA.border}`, color: COLORS_FIGMA.text }}
                        placeholder="כותרת"
                      />
                      <input
                        type="text"
                        value={editingElement.sampleValue}
                        onChange={(e) => updateElement(editingElement.id, { sampleValue: e.target.value })}
                        className="flex-1 rounded-full px-4 py-1.5 text-xs font-medium outline-none"
                        style={{ background: COLORS_FIGMA.sectionBg, border: `1px solid ${COLORS_FIGMA.border}`, color: COLORS_FIGMA.text }}
                        placeholder="ערך לדוגמה"
                      />
                    </div>
                  )}
                  {editingElement.type === 'barcode' && (
                    <div className="flex-1 flex items-center gap-2 overflow-x-auto py-1">
                      {[
                        { id: 'standard', label: 'סטנדרטי' },
                        { id: 'dense', label: 'דחוס' },
                        { id: 'wide', label: 'רחב' },
                        { id: 'minimal', label: 'ללא טקסט' }
                      ].map((s) => (
                        <button
                          key={s.id}
                          onClick={() => updateElement(editingElement.id, { barcodeStyle: s.id as any })}
                          className="px-4 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap"
                          style={{
                            background: editingElement.barcodeStyle === s.id ? COLORS_FIGMA.primary : COLORS_FIGMA.white,
                            color: editingElement.barcodeStyle === s.id ? COLORS_FIGMA.white : COLORS_FIGMA.text,
                            border: `1px solid ${editingElement.barcodeStyle === s.id ? COLORS_FIGMA.primary : COLORS_FIGMA.border}`,
                          }}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  )}
                  {editingElement.type === 'shape' && (
                    <div className="flex-1 flex items-center gap-3 overflow-x-auto py-1">
                      <div className="flex items-center gap-1 p-1 rounded-full" style={{ background: COLORS_FIGMA.sectionBg, border: `1px solid ${COLORS_FIGMA.border}` }}>
                        <button onClick={() => updateElement(editingElement.id, { shapeType: 'rect', borderWidth: 2, height: Math.max(80, editingElement.height) })} className={`p-2 rounded-full`} style={{ background: editingElement.shapeType === 'rect' ? COLORS_FIGMA.white : 'transparent', color: editingElement.shapeType === 'rect' ? COLORS_FIGMA.primary : COLORS_FIGMA.textLight }}><Square className="w-4 h-4" /></button>
                        <button onClick={() => updateElement(editingElement.id, { shapeType: 'circle', borderWidth: 2, height: Math.max(80, editingElement.height) })} className={`p-2 rounded-full`} style={{ background: editingElement.shapeType === 'circle' ? COLORS_FIGMA.white : 'transparent', color: editingElement.shapeType === 'circle' ? COLORS_FIGMA.primary : COLORS_FIGMA.textLight }}><Circle className="w-4 h-4" /></button>
                        <button onClick={() => updateElement(editingElement.id, { shapeType: 'line', borderWidth: 0, height: 2 })} className={`p-2 rounded-full`} style={{ background: editingElement.shapeType === 'line' ? COLORS_FIGMA.white : 'transparent', color: editingElement.shapeType === 'line' ? COLORS_FIGMA.primary : COLORS_FIGMA.textLight }}><LineIcon className="w-4 h-4" /></button>
                      </div>
                      <div className="flex items-center gap-1.5 p-2 rounded-full overflow-x-auto" style={{ background: COLORS_FIGMA.sectionBg, border: `1px solid ${COLORS_FIGMA.border}` }}>
                        <Palette className="w-4 h-4 mr-1" style={{ color: COLORS_FIGMA.textLight }} />
                        {COLORS.map(c => (
                          <button key={c} onClick={() => updateElement(editingElement.id, { borderColor: c })} className={`w-5 h-5 rounded-full flex-shrink-0 transition-transform hover:scale-110`} style={{ backgroundColor: c, border: editingElement.borderColor === c ? `2px solid ${COLORS_FIGMA.primary}` : '1px solid rgba(0,0,0,0.1)' }} />
                        ))}
                      </div>
                    </div>
                  )}
                  {(editingElement.type === 'text' || editingElement.type === 'dynamic') && (
                    <>
                      <div className="flex items-center gap-1 p-1 rounded-full" style={{ background: COLORS_FIGMA.sectionBg, border: `1px solid ${COLORS_FIGMA.border}` }}>
                        <button onClick={() => updateElement(editingElement.id, { textAlign: 'right' })} className={`p-2 rounded-full`} style={{ background: editingElement.textAlign === 'right' ? COLORS_FIGMA.white : 'transparent', color: editingElement.textAlign === 'right' ? COLORS_FIGMA.primary : COLORS_FIGMA.textLight }}><AlignRight className="w-4 h-4" /></button>
                        <button onClick={() => updateElement(editingElement.id, { textAlign: 'center' })} className={`p-2 rounded-full`} style={{ background: editingElement.textAlign === 'center' ? COLORS_FIGMA.white : 'transparent', color: editingElement.textAlign === 'center' ? COLORS_FIGMA.primary : COLORS_FIGMA.textLight }}><AlignCenter className="w-4 h-4" /></button>
                        <button onClick={() => updateElement(editingElement.id, { textAlign: 'left' })} className={`p-2 rounded-full`} style={{ background: editingElement.textAlign === 'left' ? COLORS_FIGMA.white : 'transparent', color: editingElement.textAlign === 'left' ? COLORS_FIGMA.primary : COLORS_FIGMA.textLight }}><AlignLeft className="w-4 h-4" /></button>
                      </div>
                      <div className="flex items-center gap-2 p-2 rounded-full" style={{ background: COLORS_FIGMA.sectionBg, border: `1px solid ${COLORS_FIGMA.border}` }}>
                        <Minus className="w-3 h-3 cursor-pointer" style={{ color: COLORS_FIGMA.textLight }} onClick={() => updateElement(editingElement.id, { fontSize: Math.max(8, editingElement.fontSize - 1) })} />
                        <span className="text-xs font-bold min-w-[20px] text-center" style={{ color: COLORS_FIGMA.text }}>{editingElement.fontSize}</span>
                        <Plus className="w-3 h-3 cursor-pointer" style={{ color: COLORS_FIGMA.textLight }} onClick={() => updateElement(editingElement.id, { fontSize: editingElement.fontSize + 1 })} />
                      </div>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => deleteElement(editingElement.id)} className="p-3 rounded-full transition-colors hover:bg-red-50 text-red-500">
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setSelectedId(null)}
                    className="p-3 rounded-full transition-all shadow-lg text-white"
                    style={{ background: COLORS_FIGMA.primary }}
                  >
                    <Check className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Preview Modal */}
        <AnimatePresence>
          {isPreviewOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-black/40 backdrop-blur-sm no-print" onClick={() => setIsPreviewOpen(false)}>
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
                style={{ background: COLORS_FIGMA.white }}
                onClick={e => e.stopPropagation()}
              >
                <div className="p-6 flex items-center justify-between" style={{ borderBottom: `1px solid ${COLORS_FIGMA.border}` }}>
                  <h2 className="text-xl font-bold" style={{ color: COLORS_FIGMA.text }}>תצוגה מקדימה</h2>
                  <button onClick={() => setIsPreviewOpen(false)} className="p-2 rounded-full hover:bg-gray-100"><X className="w-5 h-5" /></button>
                </div>
                <div className="flex-1 overflow-auto p-12 flex items-center justify-center" style={{ background: COLORS_FIGMA.sectionBg }}>
                  {renderStickerContent(true)}
                </div>
                <div className="p-6 flex items-center justify-end gap-3" style={{ borderTop: `1px solid ${COLORS_FIGMA.border}` }}>
                  <button onClick={() => setIsPreviewOpen(false)} className="px-6 py-2 text-sm font-medium" style={{ color: COLORS_FIGMA.textLight }}>סגור</button>
                  <button
                    onClick={() => { setIsPreviewOpen(false); window.print(); }}
                    className="px-8 py-3 rounded-lg font-bold text-white flex items-center gap-2"
                    style={{ background: COLORS_FIGMA.primary }}
                  >
                    <Printer className="w-4 h-4" /> הדפס מדבקה
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Code Modal */}
        <AnimatePresence>
          {isCodeModalOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-black/40 backdrop-blur-sm no-print" onClick={() => setIsCodeModalOpen(false)}>
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="bg-[#1e1e1e] rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden"
                onClick={e => e.stopPropagation()}
              >
                <div className="p-6 flex items-center justify-between bg-[#252525]" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg" style={{ background: COLORS_FIGMA.primary }}><Code className="w-5 h-5 text-white" /></div>
                    <h2 className="text-lg font-bold text-white">ייצוא קוד HTML</h2>
                  </div>
                  <button onClick={() => setIsCodeModalOpen(false)} className="p-2 rounded-full hover:bg-white/10 text-white/50"><X className="w-5 h-5" /></button>
                </div>
                <div className="flex-1 overflow-auto relative">
                  <pre className="p-6 text-green-400 font-mono text-sm"><code>{generateHTML()}</code></pre>
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <button onClick={copyToClipboard} className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-medium">
                      <Copy className="w-3.5 h-3.5" /> העתק
                    </button>
                    <button onClick={downloadHTML} className="flex items-center gap-2 px-4 py-2 text-white rounded-lg text-xs font-medium" style={{ background: COLORS_FIGMA.primary }}>
                      <Download className="w-3.5 h-3.5" /> הורד
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
        }
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        pre { white-space: pre-wrap; word-wrap: break-word; }
      `}</style>
    </div>
  );
};

export default App;
