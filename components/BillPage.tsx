
import React, { useState } from 'react';
import { Icons } from '../constants';

interface BillPageProps {
  onBack: () => void;
  onDownloadClick?: () => void;
  onStatisticsClick?: () => void;
}

interface BillItem {
  id: string;
  type: 'transfer' | 'scan_qr' | 'transfer_bank';
  title: string;
  time: string;
  amount: string;
  isIncome: boolean;
  avatarType: 'c_logo' | 'qr_green' | 'qr_orange' | 'sushi' | 'avatar_url';
  avatarUrl?: string;
}

interface MonthSection {
  year: string;
  month: string;
  expense: string;
  income: string;
  items: BillItem[];
}

// Mock Data matching the screenshot
const BILL_DATA: MonthSection[] = [
  {
    year: '2025',
    month: '12',
    expense: '0.00',
    income: '150.00',
    items: [
      {
        id: '1',
        type: 'transfer',
        title: '转账-来自A 晨晖房产 张雷15840780778',
        time: '12月1日 01:57',
        amount: '150.00',
        isIncome: true,
        avatarType: 'c_logo',
      }
    ]
  },
  {
    year: '2025',
    month: '11',
    expense: '4081.00',
    income: '4000.00',
    items: [
      {
        id: '2',
        type: 'scan_qr',
        title: '扫二维码付款-给时尚手机贴膜',
        time: '11月29日 12:06',
        amount: '70.00',
        isIncome: false,
        avatarType: 'qr_green',
      },
      {
        id: '3',
        type: 'scan_qr',
        title: '扫二维码付款-给茹💃👠👑',
        time: '11月29日 11:55',
        amount: '6.00',
        isIncome: false,
        avatarType: 'qr_orange',
      },
      {
        id: '4',
        type: 'scan_qr',
        title: '扫二维码付款-给一元寿司',
        time: '11月29日 11:46',
        amount: '5.00',
        isIncome: false,
        avatarType: 'sushi',
      },
      {
        id: '5',
        type: 'transfer',
        title: '转账-来自A佳荣房产^_^晓荣💋（全款收房）',
        time: '11月25日 12:21',
        amount: '200.00',
        isIncome: true,
        avatarType: 'avatar_url',
        avatarUrl: 'https://picsum.photos/100/100?random=11'
      },
      {
        id: '6',
        type: 'transfer_bank',
        title: '转账-来自工行-宋哥',
        time: '11月24日 08:26',
        amount: '400.00',
        isIncome: true,
        avatarType: 'avatar_url',
        avatarUrl: 'https://picsum.photos/100/100?random=30'
      },
      {
        id: '7',
        type: 'transfer',
        title: '转账-来自孙大平🏦15641731111',
        time: '11月23日 20:28',
        amount: '1650.00',
        isIncome: true,
        avatarType: 'avatar_url',
        avatarUrl: 'https://picsum.photos/100/100?random=31'
      },
      {
        id: '8',
        type: 'scan_qr',
        title: '扫二维码付款-给真爱无价',
        time: '11月22日 23:00',
        amount: '800.00',
        isIncome: false,
        avatarType: 'qr_orange',
      },
      {
        id: '9',
        type: 'transfer',
        title: '转账-来自A二手房全款收房于海滨 垫资倒贷',
        time: '11月17日 13:04',
        amount: '150.00',
        isIncome: true,
        avatarType: 'avatar_url',
        avatarUrl: 'https://picsum.photos/100/100?random=15'
      },
      {
        id: '10',
        type: 'transfer',
        title: '转账-来自A 晨晖房产 张雷15840780778',
        time: '11月16日 19:42',
        amount: '150.00',
        isIncome: true,
        avatarType: 'c_logo',
      },
    ]
  }
];

// Helper components for icons
const BillIcons = {
  CLogo: () => (
    <div className="w-10 h-10 rounded-full bg-[#F7C325] flex items-center justify-center text-white font-bold text-lg border border-white shadow-sm">
      <div className="relative">
         <span className="text-[#191919] font-bold text-[14px]">C</span>
         <div className="absolute -bottom-1 -right-2 text-[8px] text-[#191919] scale-75">晨晖房产</div>
      </div>
    </div>
  ),
  QrGreen: () => (
    <div className="w-10 h-10 rounded-full bg-[#07C160] flex items-center justify-center">
       <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
          <path d="M3 3h6v6H3V3zm2 2v2h2V5H5zM3 15h6v6H3v-6zm2 2v2h2v-2H5zM15 3h6v6h-6V3zm2 2v2h2V5h-2zM15 15h2v2h-2v-2zm4 0h2v2h-2v-2zm-2 2h2v2h-2v-2zm-2 2h2v2h-2v-2z" />
       </svg>
    </div>
  ),
  QrOrange: () => (
    <div className="w-10 h-10 rounded-full bg-[#FA9D3B] flex items-center justify-center text-white">
       <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7V7z" />
       </svg>
    </div>
  ),
  Sushi: () => (
     <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center overflow-hidden">
        <span className="text-[8px] text-center leading-none scale-75">一元<br/>寿司</span>
     </div>
  )
};

const BillPage: React.FC<BillPageProps> = ({ onBack, onDownloadClick, onStatisticsClick }) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="fixed inset-0 bg-[#EDEDED] z-[120] flex flex-col">
      {/* Header */}
      <div className="h-[calc(44px+env(safe-area-inset-top))] pt-[env(safe-area-inset-top)] bg-[#EDEDED] flex items-center px-4 relative flex-shrink-0 z-20">
         <button onClick={onBack} className="-ml-3 p-3 active:opacity-60 text-[#191919]">
            <Icons.Back />
         </button>
         <div className="absolute left-1/2 transform -translate-x-1/2 font-medium text-[17px] text-[#191919]">
            账单
         </div>
         <button 
           className="ml-auto p-2 active:opacity-60 text-[#191919]"
           onClick={() => setShowMenu(true)}
         >
            <Icons.More />
         </button>
      </div>

      {/* Sticky Filter Bar */}
      <div className="bg-[#EDEDED] px-4 py-2 flex items-center justify-between z-10 sticky top-[calc(44px+env(safe-area-inset-top))]">
         <div className="flex items-center space-x-3">
             <button className="bg-[#E5E5E5] px-3 py-1 rounded-full text-[14px] text-[#191919] flex items-center active:bg-[#D6D6D6]">
                全部账单
                <svg width="10" height="10" viewBox="0 0 24 24" fill="#191919" className="ml-1 mt-0.5">
                   <path d="M7 10l5 5 5-5H7z" />
                </svg>
             </button>
             <button className="bg-[#E5E5E5] px-3 py-1 rounded-full text-[14px] text-[#191919] flex items-center active:bg-[#D6D6D6]">
                <span className="mr-1 scale-75 opacity-60"><Icons.Search /></span>
                查找交易
             </button>
         </div>
         <button 
            className="text-[12px] text-[#576B95] flex items-center active:opacity-60"
            onClick={onStatisticsClick}
         >
             收支统计
             <span className="text-[10px] ml-0.5">{'>'}</span>
         </button>
      </div>

      {/* Bill List */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
         {BILL_DATA.map((section, idx) => (
           <div key={idx}>
              {/* Month Header */}
              <div className="px-4 py-2 flex items-center justify-between text-[#7F7F7F] bg-[#EDEDED]">
                 <div className="flex items-center text-[14px] font-medium text-[#191919]">
                    {section.year}年{section.month}月
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="#7F7F7F" className="ml-1 mt-0.5">
                       <path d="M7 10l5 5 5-5H7z" />
                    </svg>
                 </div>
                 <div className="text-[12px]">
                    <span className="mr-2">支出¥{section.expense}</span>
                    <span>收入¥{section.income}</span>
                 </div>
              </div>

              {/* Items */}
              <div className="bg-white">
                 {section.items.map((item, i) => (
                    <div key={item.id} className="flex items-start px-4 py-3 active:bg-[#F5F5F5] transition-colors cursor-pointer">
                       {/* Icon */}
                       <div className="shrink-0 mr-3">
                          {item.avatarType === 'c_logo' && <BillIcons.CLogo />}
                          {item.avatarType === 'qr_green' && <BillIcons.QrGreen />}
                          {item.avatarType === 'qr_orange' && <BillIcons.QrOrange />}
                          {item.avatarType === 'sushi' && <BillIcons.Sushi />}
                          {item.avatarType === 'avatar_url' && (
                             <img src={item.avatarUrl} alt="" className="w-10 h-10 rounded-[6px] object-cover bg-gray-200" />
                          )}
                       </div>

                       {/* Content */}
                       <div className={`flex-1 flex justify-between items-start pb-2 ${i !== section.items.length - 1 ? 'border-b-[0.5px] border-[#E5E5E5]' : ''}`}>
                          <div className="flex-1 pr-2">
                             <h4 className="text-[16px] text-[#191919] font-normal leading-tight mb-1 line-clamp-1 break-all">
                                {item.title}
                             </h4>
                             <span className="text-[12px] text-[#B2B2B2]">
                                {item.time}
                             </span>
                          </div>
                          <div className={`text-[16px] font-medium ${item.isIncome ? 'text-[#D4A038]' : 'text-[#191919]'}`}>
                             {item.isIncome ? '+' : '-'}{item.amount}
                          </div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
         ))}
      </div>

      {/* Popup Menu Overlay with Dimmed Background */}
      {showMenu && (
        <div 
          className="fixed inset-0 z-[150] bg-black/50 transition-opacity duration-200"
          onClick={() => setShowMenu(false)}
        >
           {/* Center Dialog */}
           <div 
             className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-[6px] shadow-2xl w-[280px] overflow-hidden"
             onClick={e => e.stopPropagation()}
           >
              <div 
                className="px-6 py-4 text-[17px] text-[#191919] active:bg-[#f5f5f5] cursor-pointer"
                onClick={() => {
                  setShowMenu(false);
                  if (onDownloadClick) onDownloadClick();
                }}
              >
                下载账单
              </div>
              <div 
                className="px-6 py-4 text-[17px] text-[#191919] active:bg-[#f5f5f5] cursor-pointer"
                onClick={() => setShowMenu(false)}
              >
                客服中心
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default BillPage;
