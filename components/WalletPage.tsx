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
  Money: () => <img src="/icons/钱包/零钱.png" alt="零钱" className="w-6 h-6" />,
  Wealth: () => <img src="/icons/钱包/零钱通.png" alt="零钱通" className="w-6 h-6" />,
  Card: () => <img src="/icons/钱包/银行卡.png" alt="银行卡" className="w-6 h-6" />,
  Relative: () => <img src="/icons/钱包/亲属卡.png" alt="亲属卡" className="w-6 h-6" />,
  Score: () => <img src="/icons/钱包/支付分.png" alt="支付分" className="w-6 h-6" />,
  Help: () => <img src="/icons/钱包/客服中心.png" alt="客服中心" className="w-6 h-6" />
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
                    <div className="flex items-center justify-center min-w-[96px]">
                       {item.rightText && (
                         <span className="text-[15px] mr-2 text-center" style={{ color: item.rightTextColor || '#191919' }}>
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
