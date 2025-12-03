import React from 'react';
import { Icons } from '../constants';

interface TopBarProps {
  activeTab: string;
}

const TopBar: React.FC<TopBarProps> = ({ activeTab }) => {
  // Me tab does not use this standard top bar in the screenshot (it has a clean profile look)
  if (activeTab === 'me') return null;

  const getTitle = () => {
    switch (activeTab) {
      case 'chats': return '微信(78)';
      case 'contacts': return '通讯录';
      case 'discover': return '发现';
      default: return '微信';
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 h-[calc(48px+env(safe-area-inset-top))] bg-[#EDEDED] flex items-end px-4 pb-3 z-50 sticky-header">
      {/* Title - Centered absolutely */}
      <div className="absolute left-1/2 transform -translate-x-1/2 bottom-3 text-[17px] font-medium text-[#191919] tracking-wide">
        {getTitle()}
      </div>

      {/* Actions - Pushed to the right */}
      <div className="flex items-center space-x-5 text-[#191919] ml-auto z-10">
        <button className="active:opacity-50">
          <Icons.Search />
        </button>
        <button className="active:opacity-50">
          <Icons.Add />
        </button>
      </div>
    </div>
  );
};

export default TopBar;