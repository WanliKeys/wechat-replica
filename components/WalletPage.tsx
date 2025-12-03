import React from 'react';
import { Icons } from '../constants';

interface WalletPageProps {
  onBack: () => void;
  balance: string;
  yieldRate?: string;
  setYieldRate?: (rate: string) => void;
  onBillClick?: () => void;
}

// --- Local Icons for Wallet Page ---
const WalletIcons = {
  Money: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" stroke="#F7C325" strokeWidth="2" />
      <path d="M8.5 8H15.5" stroke="#F7C325" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M8.5 16H15.5" stroke="#F7C325" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M12 8V16" stroke="#F7C325" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M12 11H10C9 11 8.5 11.5 8.5 12C8.5 12.5 9 13 10 13H14C15 13 15.5 13.5 15.5 14C15.5 14.5 15 15 14 15H12" stroke="#F7C325" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  Wealth: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L20 9L12 22L4 9L12 2Z" stroke="#F7C325" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M4 9H20" stroke="#F7C325" strokeWidth="1.5"/>
      <path d="M12 9V2" stroke="#F7C325" strokeWidth="1.5"/>
    </svg>
  ),
  Card: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="5" width="20" height="14" rx="2" stroke="#10AEFF" strokeWidth="2"/>
      <path d="M2 10H22" stroke="#10AEFF" strokeWidth="1.5"/>
      <rect x="5" y="14" width="4" height="2" fill="#10AEFF"/>
    </svg>
  ),
  Relative: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 6C12 6 16 2 20 6C23 9 20 13 12 19C4 13 1 9 4 6C8 2 12 6 12 6Z" stroke="#FA9D3B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 6V11" stroke="#FA9D3B" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M12 11H8" stroke="#FA9D3B" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M12 11H16" stroke="#FA9D3B" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  Score: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z" stroke="#07C160" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 7V12L15 15" stroke="#07C160" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="12" cy="12" r="3" stroke="#07C160" strokeWidth="1.5"/>
    </svg>
  ),
  Help: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 12C21 16.9706 16.9706 21 12 21C10.3 21 8.8 20.5 7.5 19.8L3 21L4.5 17C3.5 15.6 3 13.9 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#07C160" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8 12H16" stroke="#07C160" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M15 9V12" stroke="#07C160" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
};

const WalletPage: React.FC<WalletPageProps> = ({ onBack, balance, yieldRate, setYieldRate, onBillClick }) => {
  const longPressTimers: { [key: string]: number } = {};

  const handleYieldEdit = () => {
    if (!setYieldRate) return;
    const next = window.prompt('编辑收益率（%）', yieldRate || '1.12');
    if (next === null) return;
    const cleaned = next.trim();
    if (!cleaned) return;
    setYieldRate(cleaned);
  };

  const bindLongPress = (key: string, onLongPress: () => void) => ({
    onMouseDown: () => {
      longPressTimers[key] = window.setTimeout(onLongPress, 500);
    },
    onMouseUp: () => clearTimeout(longPressTimers[key]),
    onMouseLeave: () => clearTimeout(longPressTimers[key]),
    onTouchStart: () => {
      longPressTimers[key] = window.setTimeout(onLongPress, 500);
    },
    onTouchEnd: () => clearTimeout(longPressTimers[key]),
  });

  const menuGroups = [
    [
      { icon: <WalletIcons.Money />, label: '零钱', rightText: `¥${balance}`, showArrow: true },
      { icon: <WalletIcons.Wealth />, label: '零钱通', rightText: `收益率${yieldRate || '1.12'}%`, rightTextColor: '#FA9D3B', showArrow: true, onLongPress: handleYieldEdit },
      { icon: <WalletIcons.Card />, label: '银行卡', showArrow: true },
      { icon: <WalletIcons.Relative />, label: '亲属卡', showArrow: true },
    ],
    [
      { icon: <WalletIcons.Score />, label: '支付分', showArrow: true },
      { icon: <WalletIcons.Help />, label: '客服中心', showArrow: true },
    ]
  ];

  return (
    <div className="fixed inset-0 bg-[#EDEDED] z-[110] flex flex-col">
      {/* Navigation Bar */}
      <div className="h-[calc(44px+env(safe-area-inset-top))] pt-[env(safe-area-inset-top)] bg-[#EDEDED] flex items-center px-4 relative flex-shrink-0 z-10 sticky-header">
         <button onClick={onBack} className="-ml-3 p-3 active:opacity-60 text-[#191919]">
            <Icons.Back />
         </button>
         <div className="absolute left-1/2 transform -translate-x-1/2 font-medium text-[17px] text-[#191919]">
            钱包
         </div>
         <button 
           className="ml-auto text-[#191919] text-[16px] font-normal px-2 active:opacity-60"
           onClick={onBillClick}
         >
            账单
         </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
         {menuGroups.map((group, groupIndex) => (
           <div key={groupIndex} className="mt-2 bg-white">
             {group.map((item, index) => {
               const longPressHandlers = item.onLongPress ? bindLongPress(item.label, item.onLongPress) : {};
               return (
               <div key={index} className="flex items-center h-[56px] pl-6 pr-4 active:bg-[#D4D4D4] transition-colors cursor-pointer" {...longPressHandlers}>
                  <div className="w-8 flex items-center justify-start shrink-0">
                    {item.icon}
                  </div>
                  <div className={`flex-1 h-full flex items-center justify-between ${index !== group.length - 1 ? 'border-b-[0.5px] border-[#E5E5E5]' : ''}`}>
                    <span className="text-[16px] text-[#191919]">{item.label}</span>
                    <div className="flex items-center">
                       {item.rightText && (
                         <span className="text-[15px] mr-2" style={{ color: item.rightTextColor || '#191919' }}>
                           {item.rightText}
                         </span>
                       )}
                       {item.showArrow && <Icons.ChevronRight />}
                    </div>
                  </div>
                </div>
             )})}
           </div>
         ))}
         
         {/* Footer */}
         <div className="mt-auto py-10 flex justify-center items-center text-[13px] text-[#576B95]">
            <span>身份信息</span>
            <span className="mx-2 text-[#D8D8D8]">|</span>
            <span>支付设置</span>
         </div>
      </div>
    </div>
  );
};

export default WalletPage;
