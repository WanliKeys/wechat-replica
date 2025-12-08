import React from 'react';
import { Icons } from '../constants';

interface ServicesPageProps {
  onBack: () => void;
  balance: string;
  setBalance: (val: string) => void;
  onNavigate?: (page: string) => void;
}

// Service Item Data
const SERVICE_SECTIONS = [
  {
    title: '金融理财',
    items: [
      { name: '信用卡还款', icon: <CreditCardIcon /> },
      { name: '理财通', icon: <WealthIcon /> },
      { name: '保险服务', icon: <InsuranceIcon /> },
    ]
  },
  {
    title: '生活服务',
    items: [
      { name: '手机充值', icon: <MobileIcon /> },
      { name: '生活缴费', icon: <UtilitiesIcon /> },
      { name: 'Q币充值', icon: <QBIcon /> },
      { name: '城市服务', icon: <CityIcon /> },
      { name: '腾讯公益', icon: <CharityIcon /> },
      { name: '医疗健康', icon: <HealthIcon /> },
    ]
  },
  {
    title: '交通出行',
    items: [
      { name: '出行服务', icon: <TravelIcon /> },
      { name: '火车票机票', icon: <TicketIcon /> },
      { name: '滴滴出行', icon: <DidiIcon /> },
      { name: '酒店民宿', icon: <HotelIcon /> },
    ]
  },
  {
    title: '购物消费',
    items: [
      { name: '品牌发现', icon: <BrandIcon /> },
      { name: '京东购物', icon: <JDIcon /> },
      { name: '美团外卖', icon: <MeituanIcon /> },
      { name: '电影演出玩乐', icon: <MovieIcon /> }, // Multi-line text handling needed
      { name: '美团团购', icon: <MeituanGroupIcon /> },
      { name: '拼多多', icon: <PinduoduoIcon /> },
      { name: '唯品会特卖', icon: <VipshopIcon /> },
      { name: '转转二手', icon: <ZhuanzhuanIcon /> },
    ]
  }
];

// --- Custom Icons for Services ---
function ScanPayIcon() {
    return (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 7V5a2 2 0 0 1 2-2h2" />
            <path d="M16 3h2a2 2 0 0 1 2 2v2" />
            <path d="M20 17v2a2 2 0 0 1-2 2h-2" />
            <path d="M8 21H6a2 2 0 0 1-2-2v-2" />
            <path d="M7 12h10" />
            <path d="M12 7v10" />
        </svg>
    )
}

function WalletIcon() {
    return (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="5" width="20" height="14" rx="2" />
            <path d="M16 12h2" />
        </svg>
    )
}

function CreditCardIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="2" y="5" width="20" height="14" rx="2" stroke="#07C160" strokeWidth="1.5"/><path d="M2 10h20" stroke="#07C160" strokeWidth="1.5"/></svg>;
}
function WealthIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#10AEFF" strokeWidth="1.5"/><path d="M12 12L16 8" stroke="#10AEFF" strokeWidth="1.5"/><path d="M12 12V7" stroke="#10AEFF" strokeWidth="1.5"/></svg>;
}
function InsuranceIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 3L4 6v6c0 5.5 8 10 8 10s8-4.5 8-10V6l-8-3z" stroke="#FA9D3B" strokeWidth="1.5"/><circle cx="12" cy="11" r="3" stroke="#FA9D3B" strokeWidth="1.5"/></svg>;
}
function MobileIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="7" y="4" width="10" height="16" rx="1" stroke="#10AEFF" strokeWidth="1.5"/><path d="M11 17h2" stroke="#10AEFF" strokeWidth="1.5"/><path d="M12 7v2" stroke="#10AEFF" strokeWidth="1.5"/><path d="M10 8h4" stroke="#10AEFF" strokeWidth="1.5"/></svg>;
}
function UtilitiesIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 22s6-4 6-10a6 6 0 0 0-12 0c0 6 6 10 6 10z" stroke="#07C160" strokeWidth="1.5"/><path d="M12 8l2 4h-4l2 4" stroke="#07C160" strokeWidth="1.5"/></svg>;
}
function QBIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 2C7 2 4 6 4 10c0 3 2 5 2 8 0 2 2 4 6 4s6-2 6-4c0-3 2-5 2-8 0-4-3-8-8-8z" stroke="#10AEFF" strokeWidth="1.5"/><circle cx="9" cy="9" r="1.5" fill="#10AEFF"/><circle cx="15" cy="9" r="1.5" fill="#10AEFF"/><path d="M9 14s1.5 1 3 1 3-1 3-1" stroke="#10AEFF" strokeWidth="1.5"/></svg>;
}
function CityIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M4 21V10l4-3 4 3v11" stroke="#07C160" strokeWidth="1.5"/><path d="M12 21V7l4-3 4 3v14" stroke="#07C160" strokeWidth="1.5"/><rect x="6" y="13" width="2" height="2" fill="#07C160"/><rect x="14" y="10" width="2" height="2" fill="#07C160"/><rect x="14" y="15" width="2" height="2" fill="#07C160"/></svg>;
}
function CharityIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke="#FA5151" strokeWidth="1.5"/><path d="M12 6v6" stroke="#FA5151" strokeWidth="1.5"/><path d="M9 9h6" stroke="#FA5151" strokeWidth="1.5"/></svg>;
}
function HealthIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="4" stroke="#FA9D3B" strokeWidth="1.5"/><path d="M12 8v8" stroke="#FA9D3B" strokeWidth="1.5"/><path d="M8 12h8" stroke="#FA9D3B" strokeWidth="1.5"/></svg>;
}
function TravelIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#10AEFF" strokeWidth="1.5"/><path d="M12 7l2 5-2 5-2-5 2-5z" fill="#10AEFF"/></svg>;
}
function TicketIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" fill="#07C160"/></svg>;
}
function DidiIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M6 5h5a7 7 0 0 1 7 7 7 7 0 0 1-7 7H6V5z" stroke="#FA9D3B" strokeWidth="2"/><path d="M11 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" fill="#FA9D3B"/></svg>;
}
function HotelIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M2 12h20" stroke="#07C160" strokeWidth="1.5"/><path d="M4 12V8a2 2 0 0 1 2-2h4" stroke="#07C160" strokeWidth="1.5"/><path d="M2 18v-6" stroke="#07C160" strokeWidth="1.5"/><path d="M22 18v-6" stroke="#07C160" strokeWidth="1.5"/><path d="M14 7h6a2 2 0 0 1 2 2v3" stroke="#07C160" strokeWidth="1.5"/><rect x="5" y="14" width="4" height="2" fill="#07C160"/></svg>;
}
function BrandIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M20 9v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9" stroke="#FA5151" strokeWidth="1.5"/><path d="M9 11V6a3 3 0 0 1 6 0v5" stroke="#FA5151" strokeWidth="1.5"/></svg>;
}
function JDIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M5 8l7-4 7 4v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8z" stroke="#FA5151" strokeWidth="1.5"/><circle cx="9" cy="13" r="1.5" fill="#FA5151"/><circle cx="15" cy="13" r="1.5" fill="#FA5151"/><path d="M12 17a3 3 0 0 0 3-1" stroke="#FA5151" strokeWidth="1.5"/></svg>;
}
function MeituanIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="5" y="5" width="14" height="14" rx="3" stroke="#F7C325" strokeWidth="2"/><path d="M8 12h8" stroke="#F7C325" strokeWidth="1.5"/><path d="M12 8v8" stroke="#F7C325" strokeWidth="1.5"/></svg>;
}
function MovieIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#FA5151" strokeWidth="1.5"/><path d="M8 9l2 2" stroke="#FA5151" strokeWidth="1.5"/><path d="M16 9l-2 2" stroke="#FA5151" strokeWidth="1.5"/><path d="M12 16a4 4 0 0 0 4-2" stroke="#FA5151" strokeWidth="1.5"/></svg>;
}
function MeituanGroupIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="2" fill="#FA9D3B"/><path d="M8 8h8" stroke="white" strokeWidth="1.5"/><path d="M12 12h4" stroke="white" strokeWidth="1.5"/><path d="M8 16h6" stroke="white" strokeWidth="1.5"/></svg>;
}
function PinduoduoIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke="#FA5151" strokeWidth="1.5"/><path d="M7 8h2" stroke="#FA5151"/><path d="M15 8h2" stroke="#FA5151"/></svg>;
}
function VipshopIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M4 6h16v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6z" stroke="#E05297" strokeWidth="1.5"/><path d="M12 16V6" stroke="#E05297" strokeWidth="1.5"/><path d="M8 6l4 5 4-5" stroke="#E05297" strokeWidth="1.5"/></svg>;
}
function ZhuanzhuanIcon() {
    return <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="#FA5151" strokeWidth="1.5"/><path d="M16 10l-4 4-4-4" stroke="#FA5151" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ onBack, balance, setBalance, onNavigate }) => {
  return (
    <div className="fixed inset-0 bg-[#EDEDED] z-[100] flex flex-col">
      {/* Navigation Bar */}
      <div className="h-[calc(44px+env(safe-area-inset-top))] pt-[env(safe-area-inset-top)] bg-[#EDEDED] flex items-center px-4 relative flex-shrink-0 z-10 sticky-header">
         {/* Back Button */}
         <button onClick={onBack} className="-ml-3 p-3 active:opacity-60">
            <Icons.Back />
         </button>
         
         {/* Title */}
         <div className="absolute left-1/2 transform -translate-x-1/2 font-medium text-[17px] text-[#191919]">
            服务
         </div>
         
         {/* More Button */}
         <button className="ml-auto p-2 active:opacity-60">
            <Icons.More />
         </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-3 pt-0">
          {/* Top Green Card */}
          <div className="bg-[#07C160] rounded-[8px] h-40 mb-3 flex relative overflow-hidden shadow-sm">
             <div className="flex-1 flex flex-col items-center justify-center active:bg-[#06ad56] transition-colors cursor-pointer">
                 <ScanPayIcon />
                 <span className="text-white text-[16px] mt-2 font-medium tracking-wide">收付款</span>
             </div>
             <div 
                className="flex-1 flex flex-col items-center justify-center active:bg-[#06ad56] transition-colors cursor-pointer"
                onClick={() => onNavigate && onNavigate('wallet')}
             >
                 <WalletIcon />
                 <span className="text-white text-[16px] mt-2 font-medium tracking-wide">钱包</span>
                 <div className="flex items-center justify-center text-white text-[12px] opacity-80 mt-0.5" onClick={e => e.stopPropagation()}>
                    <input 
                        type="text" 
                        value={`¥${balance}`}
                        onChange={(e) => {
                          const raw = e.target.value.replace(/[^0-9.]/g, '');
                          setBalance(raw);
                        }}
                        className="bg-transparent border-none outline-none text-white w-24 text-center p-0"
                    />
                 </div>
             </div>
          </div>

          {/* Service Sections */}
          {SERVICE_SECTIONS.map((section, idx) => (
              <div key={idx} className="mb-3">
                  <h3 className="text-[#7F7F7F] text-[12px] ml-1 mb-2">{section.title}</h3>
                  <div className="bg-white rounded-[8px] py-6 px-1 grid grid-cols-4 gap-y-7">
                      {section.items.map((item, i) => (
                          <div key={i} className="flex flex-col items-center cursor-pointer active:opacity-60">
                              <div className="mb-2">
                                  {item.icon}
                              </div>
                              <span className="text-[#333333] text-[12px] text-center px-1 leading-tight">
                                  {item.name}
                              </span>
                          </div>
                      ))}
                      {/* Fill empty spots if needed, but flex grid handles it */}
                  </div>
              </div>
          ))}
          
          <div className="h-6"></div>
      </div>
    </div>
  );
};

export default ServicesPage;
