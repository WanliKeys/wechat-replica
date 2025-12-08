import React, { useRef } from 'react';
import { ME_GROUPS, Icons } from '../constants';

interface ProfileProps {
  onNavigate?: (page: string) => void;
  name: string;
  wechatId: string;
  onEditProfile?: () => void;
  avatar?: string;
}

const Profile: React.FC<ProfileProps> = ({ onNavigate, name, wechatId, onEditProfile, avatar }) => {
  const longPressTimeout = useRef<number | null>(null);

  const startLongPress = () => {
    if (!onEditProfile) return;
    if (longPressTimeout.current) {
      window.clearTimeout(longPressTimeout.current);
    }
    longPressTimeout.current = window.setTimeout(() => onEditProfile(), 500);
  };

  const cancelLongPress = () => {
    if (longPressTimeout.current) {
      window.clearTimeout(longPressTimeout.current);
      longPressTimeout.current = null;
    }
  };

  return (
    <div className="pb-[calc(56px+env(safe-area-inset-bottom))] bg-[#EDEDED] min-h-screen overflow-y-auto no-scrollbar">
      {/* Header Profile Section */}
      <div 
        className="bg-white pt-[calc(30px+env(safe-area-inset-top))] pb-8 px-6 mb-2 flex"
        onContextMenu={(e) => {
          e.preventDefault();
          onEditProfile && onEditProfile();
        }}
        onMouseDown={startLongPress}
        onMouseUp={cancelLongPress}
        onMouseLeave={cancelLongPress}
        onTouchStart={startLongPress}
        onTouchEnd={cancelLongPress}
      >
         {/* Avatar */}
         <div className="mr-5 shrink-0 pt-1">
            <img 
               src={avatar || 'https://images.unsplash.com/photo-1500964757637-c85e8a162699?w=200&h=200&fit=crop'} 
               alt="Avatar" 
               className="w-16 h-16 rounded-[8px] object-cover bg-gray-200" 
            />
         </div>
         
         {/* Info Column */}
         <div className="flex-1 flex flex-col">
            <h2 className="text-[22px] font-semibold text-[#191919] mb-1 leading-tight">{name}</h2>
            <p className="text-[14px] text-[#7F7F7F] mb-3">微信号：{wechatId}</p>
            
            <div className="flex items-center">
               <button className="flex items-center space-x-1 border border-[#E5E5E5] rounded-full px-3 py-[3px] bg-white active:bg-gray-50 transition-colors mr-2">
                  <span className="text-[15px] text-[#7F7F7F] font-normal leading-none relative top-[-1px]">+</span>
                  <span className="text-[13px] text-[#555]">状态</span>
               </button>
               
               {/* Status Icon (Circle outside) */}
               <div className="opacity-40">
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                       <path d="M20 12a8 8 0 1 1-5.5-7.6" />
                   </svg>
               </div>
            </div>
         </div>

         {/* Right Column: QR and Arrow */}
         <div className="flex flex-col justify-between items-end ml-4 py-1 self-stretch">
             <div className="text-[#7F7F7F] opacity-80"><Icons.QrCode /></div>
             <div className="mb-1"><Icons.ChevronRight /></div>
         </div>
      </div>

      {/* Menu Groups */}
      {ME_GROUPS.map((group, groupIndex) => (
        <div key={groupIndex} className="mb-2 bg-white">
          {group.map((item, index) => (
            <div 
              key={item.id} 
              className="flex items-center h-[56px] active:bg-[#D4D4D4] transition-colors cursor-pointer"
              onClick={() => {
                if (item.id === 'services' && onNavigate) {
                  onNavigate('services');
                }
              }}
            >
               {/* Icon */}
               <div className="w-[56px] flex items-center justify-center shrink-0">
                 {item.icon}
               </div>
               
               {/* Text & Chevron */}
               <div className={`flex-1 h-full flex items-center justify-between pr-4 ${index !== group.length - 1 ? 'border-b-[0.5px] border-[#E5E5E5]' : ''}`}>
                 <span className="text-[16px] text-[#191919]">{item.title}</span>
                 <div className="flex items-center">
                    <Icons.ChevronRight />
                 </div>
               </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Profile;
