import React from 'react';
import { DISCOVER_GROUPS, Icons } from '../constants';

const DiscoverList: React.FC = () => {
  return (
    <div className="pt-[calc(48px+env(safe-area-inset-top))] pb-[calc(56px+env(safe-area-inset-bottom))] bg-[#EDEDED] min-h-screen overflow-y-auto">
      {DISCOVER_GROUPS.map((group, groupIndex) => (
        <div key={groupIndex} className="mb-2 bg-white">
          {group.map((item, index) => (
            <div key={item.id} className="flex items-center h-[56px] active:bg-[#D4D4D4] transition-colors cursor-pointer">
               {/* Icon */}
               <div className="w-[56px] flex items-center justify-center shrink-0">
                 {item.icon}
               </div>
               
               {/* Text & Chevron */}
               <div className={`flex-1 h-full flex items-center justify-between pr-3 ${index !== group.length - 1 ? 'border-b-[0.5px] border-[#E5E5E5]' : ''}`}>
                 <span className="text-[16px] text-[#191919]">{item.title}</span>
                 
                 <div className="flex items-center">
                    {item.subText && (
                        <span className="text-[14px] text-[#7F7F7F] mr-2">{item.subText}</span>
                    )}
                    {item.hasNotification && item.notificationAvatar && (
                        <div className="relative mr-3">
                            <img src={item.notificationAvatar} alt="Notif" className="w-8 h-8 rounded-[4px]" />
                            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#FA5151] rounded-full border border-white"></div>
                        </div>
                    )}
                    {/* Specific handling for Game red dot */}
                    {item.id === 'games' && item.notificationAvatar && (
                        <div className="relative mr-2">
                            <img src={item.notificationAvatar} alt="Game" className="w-8 h-8 rounded-[4px] opacity-80" />
                            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#FA5151] rounded-full border border-white"></div>
                        </div>
                    )}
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

export default DiscoverList;