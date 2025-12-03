import React from 'react';

interface SuccessPageProps {
  email?: string;
  onFinish: () => void;
}

const SuccessPage: React.FC<SuccessPageProps> = ({ onFinish }) => {
  return (
    <div className="fixed inset-0 bg-white z-[200] flex flex-col">
      {/* Header with Close Button */}
      <div className="h-[calc(44px+env(safe-area-inset-top))] pt-[env(safe-area-inset-top)] flex items-center px-4 relative">
        <button 
          onClick={onFinish} 
          className="-ml-3 p-3 active:opacity-60 text-[#191919]"
        >
           <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path d="M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
             <path d="M6 6L18 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
           </svg>
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center pt-8">
        {/* Success Icon */}
        <div className="mb-6 text-[#07C160]">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
             <circle cx="32" cy="32" r="32" fill="currentColor"/>
             <path d="M18 32L27 41L46 22" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* Title */}
        <h2 className="text-[22px] font-medium text-[#191919] mb-4">申请已提交</h2>

        {/* Description */}
        <div className="text-[15px] text-[#191919] text-center px-10 leading-7 font-normal">
          <p>文件将在24小时内通过「微信支付」消息发</p>
          <p>送，请及时关注。</p>
        </div>

        {/* Footer Button */}
        <div className="mt-12">
          <button
            onClick={onFinish}
            className="w-[184px] h-[40px] bg-[#07C160] rounded-[6px] text-[16px] font-medium text-white active:bg-[#06ad56] transition-colors"
          >
            完成
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;