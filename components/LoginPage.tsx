import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface LoginPageProps {
  onLogin: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [orgCode, setOrgCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!orgCode) {
      setError('נא להזין קוד ארגון');
      return;
    }
    setError('');
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsLoading(false);
    onLogin();
  };

  return (
    <div className="min-h-screen flex" style={{ background: '#FAFBFC' }} dir="rtl">
      {/* Left side - Illustration */}
      <div
        className="hidden lg:flex w-[56%] relative overflow-hidden"
        style={{ background: '#F5F5F5', borderRadius: '0 12px 12px 0' }}
      >
        {/* Green decorative circles */}
        <div
          className="absolute -top-20 -left-20 w-64 h-64 rounded-full"
          style={{ background: 'rgba(96, 165, 17, 0.15)' }}
        />
        <div
          className="absolute top-10 left-32 w-32 h-32 rounded-full"
          style={{ background: 'rgba(96, 165, 17, 0.1)' }}
        />

        {/* Printer illustration */}
        <div className="flex-1 flex items-center justify-center">
          <div className="relative">
            {/* Shadow */}
            <div
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[400px] h-[20px] rounded-[50%]"
              style={{ background: '#DBDBDB', filter: 'blur(8px)' }}
            />
            {/* Printer SVG */}
            <svg width="450" height="400" viewBox="0 0 450 400" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Flying papers */}
              <g transform="rotate(-15 100 80)">
                <rect x="80" y="40" width="60" height="80" rx="2" fill="white" stroke="#E0E0E0" strokeWidth="1"/>
                <line x1="90" y1="55" x2="130" y2="55" stroke="#E0E0E0" strokeWidth="2"/>
                <line x1="90" y1="65" x2="125" y2="65" stroke="#E0E0E0" strokeWidth="2"/>
                <line x1="90" y1="75" x2="120" y2="75" stroke="#E0E0E0" strokeWidth="2"/>
              </g>
              <g transform="rotate(5 280 60)">
                <rect x="280" y="30" width="60" height="80" rx="2" fill="white" stroke="#E0E0E0" strokeWidth="1"/>
                <line x1="290" y1="45" x2="330" y2="45" stroke="#E0E0E0" strokeWidth="2"/>
                <line x1="290" y1="55" x2="325" y2="55" stroke="#E0E0E0" strokeWidth="2"/>
                <line x1="290" y1="65" x2="320" y2="65" stroke="#E0E0E0" strokeWidth="2"/>
              </g>
              <g transform="rotate(-5 200 50)">
                <rect x="180" y="20" width="55" height="70" rx="2" fill="white" stroke="#E0E0E0" strokeWidth="1"/>
                <line x1="188" y1="35" x2="225" y2="35" stroke="#E0E0E0" strokeWidth="2"/>
                <line x1="188" y1="45" x2="220" y2="45" stroke="#E0E0E0" strokeWidth="2"/>
              </g>

              {/* Main printer body */}
              <rect x="75" y="140" width="300" height="180" rx="8" fill="#3F4245"/>
              <rect x="85" y="150" width="280" height="100" rx="4" fill="#2D2F31"/>

              {/* Paper tray top */}
              <rect x="100" y="120" width="250" height="25" rx="3" fill="#4A4D50"/>

              {/* Screen */}
              <rect x="180" y="260" width="90" height="35" rx="4" fill="#4CAF50" opacity="0.8"/>
              <rect x="185" y="265" width="80" height="25" rx="2" fill="#81C784"/>

              {/* Buttons */}
              <circle cx="140" cy="277" r="8" fill="#5A5D60"/>
              <circle cx="160" cy="277" r="8" fill="#5A5D60"/>
              <rect x="290" y="260" width="50" height="35" rx="4" fill="#4A4D50"/>
              <g>
                <rect x="295" y="265" width="18" height="10" rx="2" fill="#5A5D60"/>
                <rect x="317" y="265" width="18" height="10" rx="2" fill="#5A5D60"/>
                <rect x="295" y="280" width="18" height="10" rx="2" fill="#5A5D60"/>
                <rect x="317" y="280" width="18" height="10" rx="2" fill="#5A5D60"/>
              </g>

              {/* Paper output tray */}
              <rect x="100" y="320" width="250" height="15" rx="2" fill="#4A4D50"/>
              <rect x="90" y="335" width="270" height="40" rx="4" fill="#3F4245"/>

              {/* Paper slot */}
              <rect x="130" y="180" width="190" height="8" rx="1" fill="#1a1a1a"/>
            </svg>
          </div>
        </div>

        {/* Bottom info */}
        <div
          className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-8"
          style={{ fontFamily: 'Open Sans', fontSize: '14px', color: '#414141' }}
        >
          <span>MAC 20:41:53:9E:FF</span>
          <span>Vresion: 5.1.0.4</span>
        </div>
      </div>

      {/* Right side - Login form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-[358px] text-center"
        >
          {/* COMAX Logo */}
          <div className="mb-12">
            <svg width="222" height="90" viewBox="0 0 222 90" className="mx-auto">
              {/* COMAX text */}
              <text x="111" y="40" textAnchor="middle" style={{
                fontFamily: 'Arial Black, sans-serif',
                fontSize: '42px',
                fontWeight: 900,
                fill: '#60A511'
              }}>
                C
                <tspan style={{ fill: '#60A511' }}>O</tspan>
                MAX
              </text>
              {/* Circle in O */}
              <circle cx="85" cy="28" r="6" fill="none" stroke="#60A511" strokeWidth="3"/>
              {/* Mobile Print Server text */}
              <text x="111" y="70" textAnchor="middle" style={{
                fontFamily: 'Open Sans, sans-serif',
                fontSize: '16px',
                fontWeight: 700,
                fill: '#646464'
              }}>
                Mobile Print Server
              </text>
            </svg>
          </div>

          {/* Welcome text */}
          <h1
            className="mb-4"
            style={{
              fontFamily: 'Open Sans',
              fontWeight: 700,
              fontSize: '60px',
              lineHeight: '82px',
              color: '#4A4A4A'
            }}
          >
            ברוכים הבאים
          </h1>

          <p
            className="mb-8"
            style={{
              fontFamily: 'Open Sans',
              fontSize: '16px',
              color: '#838383'
            }}
          >
            נא הקלד קוד ארגון כדי להמשיך
          </p>

          {/* Error message */}
          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-4 p-3 rounded text-sm"
              style={{ background: '#FEE2E2', color: '#DC2626' }}
            >
              {error}
            </motion.div>
          )}

          {/* Input and button */}
          <div className="flex gap-2" dir="ltr">
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="h-[41px] px-6 font-bold text-white transition-all hover:opacity-90 disabled:opacity-70 flex items-center justify-center"
              style={{
                background: '#60A511',
                borderRadius: '4px',
                fontFamily: 'Open Sans',
                fontSize: '14px',
                minWidth: '82px'
              }}
              data-testid="org-submit-button"
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                />
              ) : (
                'אישור'
              )}
            </button>
            <div className="flex-1 relative">
              <input
                type="text"
                value={orgCode}
                onChange={(e) => setOrgCode(e.target.value)}
                placeholder="הקלד קוד ארגון"
                className="w-full h-[41px] px-4 text-right outline-none"
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #308525',
                  borderRadius: '4px',
                  fontFamily: 'Open Sans',
                  fontSize: '14px',
                  color: '#414141'
                }}
                data-testid="org-number-input"
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              />
              {/* Separator line */}
              <div
                className="absolute left-12 top-1/2 -translate-y-1/2 w-[1px] h-[19px]"
                style={{ background: '#5E5E5E' }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
