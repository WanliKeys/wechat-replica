import React, { useRef } from 'react';
import { Icons } from '../constants';
import { Contact } from '../types';

interface ContactListProps {
  contacts: Contact[];
  onEditContact?: (contact: Contact) => void;
}

const ContactList: React.FC<ContactListProps> = ({ contacts, onEditContact }) => {
  const longPressTimeout = useRef<number | null>(null);

  const startLongPress = (contact: Contact) => {
    if (!onEditContact || contact.isSystem) return;
    if (longPressTimeout.current) {
      window.clearTimeout(longPressTimeout.current);
    }
    longPressTimeout.current = window.setTimeout(() => onEditContact(contact), 500);
  };

  const cancelLongPress = () => {
    if (longPressTimeout.current) {
      window.clearTimeout(longPressTimeout.current);
      longPressTimeout.current = null;
    }
  };

  // Group contacts by section
  const sections = Array.from(new Set(contacts.map(c => c.section).filter(Boolean)));
  
  const renderItem = (contact: Contact, isLast: boolean) => (
     <div 
       key={contact.id} 
       className="flex items-center bg-white active:bg-[#D4D4D4] h-[56px] transition-colors"
       onContextMenu={(e) => {
         if (contact.isSystem) return;
         e.preventDefault();
         onEditContact && onEditContact(contact);
       }}
       onMouseDown={() => startLongPress(contact)}
       onMouseUp={cancelLongPress}
       onMouseLeave={cancelLongPress}
       onTouchStart={() => startLongPress(contact)}
       onTouchEnd={cancelLongPress}
     >
        <div className="w-[72px] h-[56px] flex items-center justify-center shrink-0">
             {contact.isSystem ? (
                 contact.iconColor === 'new' ? <Icons.NewFriend /> :
                 contact.iconColor === 'group' ? <Icons.GroupChat /> :
                 contact.iconColor === 'tag' ? <Icons.Tags /> :
                 <Icons.Official />
             ) : (
                <img src={contact.avatar} alt={contact.name} className="w-10 h-10 rounded-[6px] object-cover bg-gray-200" />
             )}
        </div>
        <div className={`flex-1 h-full flex items-center pr-8 ${!isLast ? 'border-b-[0.5px] border-[#E5E5E5]' : ''}`}>
             <span className="text-[16px] text-[#191919] font-normal truncate">{contact.name}</span>
        </div>
     </div>
  );

  return (
    <div className="pt-[calc(48px+env(safe-area-inset-top))] pb-[calc(56px+env(safe-area-inset-bottom))] bg-[#EDEDED] min-h-screen">
      {/* System Items */}
      <div className="flex flex-col mb-0">
         {contacts.filter(c => c.isSystem).map((c, i, arr) => renderItem(c, i === arr.length - 1))}
      </div>

      {/* Alphabet Sections */}
      {sections.map(section => (
        <div key={section}>
           <div className="h-8 px-4 flex items-center text-[14px] text-[#787878] bg-[#EDEDED] font-medium sticky top-[calc(48px+env(safe-area-inset-top))] z-10">
               {section}
           </div>
           <div className="bg-white">
             {contacts.filter(c => c.section === section).map((c, i, arr) => renderItem(c, i === arr.length - 1))}
           </div>
        </div>
      ))}
      
      {/* Footer count */}
      <div className="py-6 text-center text-[#787878] text-[14px] bg-[#EDEDED]">
          {contacts.filter(c => !c.isSystem).length} 位联系人
      </div>

      {/* Side Index Bar (Visual only for replica) */}
      <div className="fixed right-1 top-[100px] bottom-[80px] w-6 flex flex-col items-center justify-center z-20 text-[10px] text-[#555] font-semibold space-y-1 select-none pointer-events-none">
          <span>↑</span>
          <span>☆</span>
          {['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z','#'].map(l => (
              <span key={l}>{l}</span>
          ))}
      </div>
    </div>
  );
};

export default ContactList;
