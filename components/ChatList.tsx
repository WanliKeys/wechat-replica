
import React, { useRef } from 'react';
import { ChatMessage } from '../types';

interface ChatListProps {
  chats: ChatMessage[];
  onChatClick?: (chat: ChatMessage) => void;
  onEditChat?: (chat: ChatMessage) => void;
}

const ChatList: React.FC<ChatListProps> = ({ chats, onChatClick, onEditChat }) => {
  const longPressTimeout = useRef<number | null>(null);

  const startLongPress = (chat: ChatMessage) => {
    if (!onEditChat) return;
    if (longPressTimeout.current) {
      window.clearTimeout(longPressTimeout.current);
    }
    longPressTimeout.current = window.setTimeout(() => onEditChat(chat), 500);
  };

  const cancelLongPress = () => {
    if (longPressTimeout.current) {
      window.clearTimeout(longPressTimeout.current);
      longPressTimeout.current = null;
    }
  };

  return (
    <div className="pt-[calc(48px+env(safe-area-inset-top))] pb-[calc(56px+env(safe-area-inset-bottom))] bg-[#EDEDED] min-h-screen">
      {chats.map((chat) => (
        <div 
          key={chat.id} 
          className="flex items-center bg-white active:bg-[#D4D4D4] h-[72px] relative overflow-hidden transition-colors cursor-pointer"
          onClick={() => onChatClick && onChatClick(chat)}
          onContextMenu={(e) => {
            e.preventDefault();
            onEditChat && onEditChat(chat);
          }}
          onMouseDown={() => startLongPress(chat)}
          onMouseUp={cancelLongPress}
          onMouseLeave={cancelLongPress}
          onTouchStart={() => startLongPress(chat)}
          onTouchEnd={cancelLongPress}
        >
          {/* Avatar */}
          <div className="w-[72px] h-[72px] flex items-center justify-center shrink-0">
             <div className="relative">
                <img
                    src={chat.avatar}
                    alt={chat.name}
                    className="w-12 h-12 rounded-[6px] object-cover bg-gray-200"
                />
                {chat.unreadCount !== undefined && chat.unreadCount > 0 && (
                    <div className="absolute -top-1 -right-1 bg-[#FA5151] text-white text-[10px] px-1.5 h-4 min-w-[16px] flex items-center justify-center rounded-full border border-white font-medium">
                        {chat.unreadCount}
                    </div>
                )}
                {/* Red dot for simple unread without count if needed */}
                {chat.isOfficial && chat.unreadCount === 0 && (
                     <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#FA5151] rounded-full border border-white"></div>
                )}
             </div>
          </div>

          {/* Content */}
          <div className="flex-1 h-full flex flex-col justify-center pr-4 border-b-[0.5px] border-[#E5E5E5]">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-[16px] text-[#191919] font-normal truncate max-w-[200px]">{chat.name}</h3>
              <span className="text-[10px] text-[#B2B2B2]">{chat.time}</span>
            </div>
            <p className="text-[14px] text-[#B2B2B2] truncate">{chat.lastMessage}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ChatList;
