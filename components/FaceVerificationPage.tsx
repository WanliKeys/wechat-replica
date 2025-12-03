
import React, { useState } from 'react';

interface FaceVerificationPageProps {
  onBack: () => void;
  onVerify: () => void;
}

const FaceVerificationPage: React.FC<FaceVerificationPageProps> = ({ onBack, onVerify }) => {
  const [showConsent, setShowConsent] = useState(false);

  return (
    <div className="fixed inset-0 bg-white z-[180] flex flex-col">
      {/* Header with Close Button */}
      <div className="h-[calc(44px+env(safe-area-inset-top))] pt-[env(safe-area-inset-top)] flex items-center px-4">
        <button onClick={onBack} className="-ml-3 p-3 active:opacity-60 text-[#191919]">
           <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path d="M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
             <path d="M6 6L18 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
           </svg>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center pt-16 px-8">
        {/* Face ID Icon */}
        <div className="mb-8 text-[#07C160]">
           <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="3"/>
              {/* Person Head */}
              <path d="M32 16C27.5817 16 24 19.5817 24 24C24 28.4183 27.5817 32 32 32C36.4183 32 40 28.4183 40 24C40 19.5817 36.4183 16 32 16Z" stroke="currentColor" strokeWidth="3"/>
              {/* Person Shoulders */}
              <path d="M16 52C16 43.1634 23.1634 36 32 36C40.8366 36 48 43.1634 48 52" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
              {/* Scan Line (Optional detail to match typical face id icons, though screenshot is static) */}
              <path d="M22 28H42" stroke="currentColor" strokeWidth="2" strokeOpacity="0.5"/>
           </svg>
        </div>

        {/* Title */}
        <h2 className="text-[22px] font-medium text-[#191919] mb-4">刷脸验证</h2>

        {/* Description */}
        <p className="text-[15px] text-[#7F7F7F] text-center leading-relaxed">
           当前功能只有微信支付实名本人（**英）才能使用，请确保本人操作。
        </p>

        {/* Verify Button */}
        <div className="mt-auto w-full pb-[calc(100px+env(safe-area-inset-bottom))]">
            <button 
              onClick={() => setShowConsent(true)}
              className="w-full h-[48px] bg-[#07C160] text-white rounded-[8px] text-[17px] font-medium active:bg-[#06ad56] transition-colors"
            >
              验证
            </button>
        </div>
      </div>

      {/* Consent Bottom Sheet */}
      {showConsent && (
        <div className="fixed inset-0 z-[200] flex flex-col justify-end">
           {/* Backdrop */}
           <div 
             className="absolute inset-0 bg-black/50 transition-opacity" 
             onClick={() => setShowConsent(false)}
           />
           
           {/* Sheet Content */}
           <div className="bg-white rounded-t-[12px] relative z-10 w-full overflow-hidden pb-[calc(20px+env(safe-area-inset-bottom))]">
              <div className="p-8 pb-8 text-left">
                  <div className="text-[17px] font-bold text-[#191919] mb-3">
                      使用刷脸服务需同意以下协议
                  </div>
                  <div className="text-[15px] text-[#576B95]">
                      《微信支付刷脸核身服务协议》
                  </div>
              </div>
              
              <div className="flex space-x-4 px-6">
                  <button 
                      className="flex-1 h-[48px] rounded-[8px] bg-[#F2F2F2] text-[17px] font-medium text-[#191919] active:bg-gray-200 transition-colors"
                      onClick={() => setShowConsent(false)}
                  >
                      不同意
                  </button>
                  <button 
                      className="flex-1 h-[48px] rounded-[8px] bg-[#07C160] text-[17px] font-medium text-white active:bg-[#06ad56] transition-colors"
                      onClick={() => {
                          setShowConsent(false);
                          onVerify();
                      }}
                  >
                      同意
                  </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default FaceVerificationPage;
