
import React from 'react';
import { Icons } from '../constants';

interface TabBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TabBar: React.FC<TabBarProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'chats', label: '微信', icon: Icons.TabChat },
    { id: 'contacts', label: '通讯录', icon: Icons.TabContacts },
    { id: 'discover', label: '发现', icon: Icons.TabDiscover },
    { id: 'me', label: '我', icon: Icons.TabMe },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 h-[calc(56px+env(safe-area-inset-bottom))] bg-[#F2F2F2] border-t border-[#E5E5E5] flex items-start justify-around pb-[env(safe-area-inset-bottom)] z-50">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className="flex-1 flex flex-col items-center justify-center pt-1.5 h-14 active:bg-[#E0E0E0] transition-colors"
        >
          <div className="relative">
             <tab.icon active={activeTab === tab.id} />
             {tab.id === 'chats' && (
                <span className="absolute -top-1 -right-2 bg-[#FA5151] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[16px] flex items-center justify-center">
                    8
                </span>
             )}
             {tab.id === 'discover' && (
                <span className="absolute top-0 -right-1 w-2.5 h-2.5 bg-[#FA5151] rounded-full border-2 border-[#F2F2F2]"></span>
             )}
          </div>
          <span className={`text-[10px] mt-1 ${activeTab === tab.id ? 'text-[#07C160]' : 'text-[#191919]'}`}>
            {tab.label}
          </span>
        </button>
      ))}
    </div>
  );
};

export default TabBar;
