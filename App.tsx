
import React, { useRef, useState } from 'react';
import TabBar from './components/TabBar';
import TopBar from './components/TopBar';
import ChatList from './components/ChatList';
import ContactList from './components/ContactList';
import DiscoverList from './components/DiscoverList';
import Profile from './components/Profile';
import ServicesPage from './components/ServicesPage';
import WalletPage from './components/WalletPage';
import BillPage from './components/BillPage';
import DownloadBillPage from './components/DownloadBillPage';
import ProofMaterialPage from './components/ProofMaterialPage';
import FaceVerificationPage from './components/FaceVerificationPage';
import FaceScanningPage from './components/FaceScanningPage';
import SuccessPage from './components/SuccessPage';
import StatisticsPage from './components/StatisticsPage';
import WeChatPayPage from './components/WeChatPayPage';
import { CHATS, CONTACTS } from './constants';
import { ChatMessage, Contact } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('chats');
  const [subPage, setSubPage] = useState<string | null>(null);
  const [walletBalance, setWalletBalance] = useState('8126.00');
  const [yieldRate, setYieldRate] = useState('1.12');
  const [proofEmail, setProofEmail] = useState('');
  const [profileName, setProfileName] = useState('宁静');
  const [wechatId, setWechatId] = useState('dyrj-2');
  const [profileAvatar, setProfileAvatar] = useState('https://images.unsplash.com/photo-1500964757637-c85e8a162699?w=200&h=200&fit=crop');
  
  // Chat List State to support adding new messages
  const [chatList, setChatList] = useState<ChatMessage[]>(CHATS);
  const [contactList, setContactList] = useState<Contact[]>(CONTACTS);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [pendingAvatarTarget, setPendingAvatarTarget] = useState<{ type: 'profile' | 'contact' | 'chat'; contactId?: string; chatId?: string } | null>(null);

  // SVG Data URI for WeChat Pay Icon (Green background, white bubble with green check)
  const wechatPayIcon = `data:image/svg+xml;base64,${btoa(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="15" fill="#07C160"/><path d="M50 18C32.3 18 18 31.4 18 48C18 64.6 32.3 78 50 78C54 78 57.8 77.3 61.4 76L76 82L69.8 69.4C77.4 63.8 82 56.3 82 48C82 31.4 67.7 18 50 18Z" fill="white"/><path d="M38 48 L47 57 L64 38" stroke="#07C160" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'
  )}`;

  const handleFinishProcess = () => {
    // Create new WeChat Pay message
    const newMsg: ChatMessage = {
      id: `wechat-pay-${Date.now()}`,
      name: '微信支付',
      avatar: wechatPayIcon,
      lastMessage: '交易明细证明发送成功',
      time: '下午 12:36',
      unreadCount: 1,
      isOfficial: true,
    };

    // Prepend to chat list
    setChatList(prev => [newMsg, ...prev]);
    
    // Reset navigation
    setSubPage(null);
    setActiveTab('chats');
  };

  const handleChatClick = (chat: ChatMessage) => {
    if (chat.name === '微信支付') {
      setSubPage('wechat_pay');
    }
  };

  const handleEditChat = (chat: ChatMessage) => {
    setPendingAvatarTarget({ type: 'chat', chatId: chat.id });
    fileInputRef.current?.click();

    const name = window.prompt('编辑昵称', chat.name);
    if (name === null) return;
    const lastMessage = window.prompt('编辑聊天记录', chat.lastMessage ?? '');
    if (lastMessage === null) return;
    const time = window.prompt('编辑时间', chat.time ?? '');
    if (time === null) return;
    const unreadInput = window.prompt('未读数（留空则为0）', chat.unreadCount?.toString() ?? '0');
    if (unreadInput === null) return;
    const unread = unreadInput.trim() === '' ? 0 : Number(unreadInput);

    setChatList(prev =>
      prev.map(item =>
        item.id === chat.id
          ? { ...item, name: name.trim() || item.name, lastMessage: lastMessage.trim(), time: time.trim(), unreadCount: Number.isNaN(unread) ? item.unreadCount : unread }
          : item
      )
    );
  };

  const handleEditContact = (contact: Contact) => {
    // Trigger file picker first to keep user gesture alive
    setPendingAvatarTarget({ type: 'contact', contactId: contact.id });
    fileInputRef.current?.click();

    const name = window.prompt('编辑联系人名称', contact.name);
    if (name === null) return;
    setContactList(prev => prev.map(item => (item.id === contact.id ? { ...item, name: name.trim() || item.name } : item)));
  };

  const handleEditProfile = () => {
    // Trigger file picker first to keep user gesture alive
    setPendingAvatarTarget({ type: 'profile' });
    fileInputRef.current?.click();

    const nextName = window.prompt('编辑昵称', profileName);
    if (nextName === null) return;
    const nextWechatId = window.prompt('编辑微信号', wechatId);
    if (nextWechatId === null) return;
    setProfileName(nextName.trim() || profileName);
    setWechatId(nextWechatId.trim() || wechatId);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !pendingAvatarTarget) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) return;
      if (pendingAvatarTarget.type === 'profile') {
        setProfileAvatar(dataUrl);
      } else if (pendingAvatarTarget.type === 'contact' && pendingAvatarTarget.contactId) {
        setContactList(prev =>
          prev.map(item => (item.id === pendingAvatarTarget.contactId ? { ...item, avatar: dataUrl } : item))
        );
      } else if (pendingAvatarTarget.type === 'chat' && pendingAvatarTarget.chatId) {
        setChatList(prev =>
          prev.map(item => (item.id === pendingAvatarTarget.chatId ? { ...item, avatar: dataUrl } : item))
        );
      }
      setPendingAvatarTarget(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsDataURL(file);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'chats':
        return <ChatList chats={chatList} onChatClick={handleChatClick} onEditChat={handleEditChat} />;
      case 'contacts':
        return <ContactList contacts={contactList} onEditContact={handleEditContact} />;
      case 'discover':
        return <DiscoverList />;
      case 'me':
        // Pass navigation handler to Profile
        return <Profile onNavigate={(page) => setSubPage(page)} name={profileName} wechatId={wechatId} avatar={profileAvatar} onEditProfile={handleEditProfile} />;
      default:
        return <ChatList chats={chatList} onChatClick={handleChatClick} onEditChat={handleEditChat} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#EDEDED] max-w-md mx-auto shadow-xl relative overflow-hidden">
      {/* 
        Note: Added max-w-md and mx-auto to simulate mobile view on desktop screens for better presentation 
        since WeChat is a mobile app. In a real mobile web view, these utility classes might be removed or adjusted.
      */}
      
      {/* Render SubPage Overlay if active */}
      {subPage === 'services' && (
         <ServicesPage 
            onBack={() => setSubPage(null)} 
            balance={walletBalance} 
            setBalance={setWalletBalance}
            onNavigate={(page) => setSubPage(page)}
         />
      )}
      
      {subPage === 'wallet' && (
         <WalletPage 
            onBack={() => setSubPage('services')} 
            balance={walletBalance} 
            yieldRate={yieldRate}
            setYieldRate={setYieldRate}
            onBillClick={() => setSubPage('bill')}
         />
      )}

      {subPage === 'bill' && (
        <BillPage 
           onBack={() => setSubPage('wallet')}
           onDownloadClick={() => setSubPage('download_bill')}
           onStatisticsClick={() => setSubPage('statistics')}
        />
      )}

      {subPage === 'statistics' && (
        <StatisticsPage 
           onBack={() => setSubPage('bill')}
        />
      )}

      {subPage === 'download_bill' && (
        <DownloadBillPage 
           onBack={() => setSubPage('bill')}
           onProofClick={() => setSubPage('proof_material')}
        />
      )}

      {subPage === 'proof_material' && (
        <ProofMaterialPage 
           onBack={() => setSubPage('download_bill')}
           onSuccess={(email) => {
             setProofEmail(email);
             setSubPage('face_verification');
           }}
        />
      )}

      {subPage === 'face_verification' && (
        <FaceVerificationPage 
           onBack={() => setSubPage('proof_material')}
           onVerify={() => setSubPage('face_scanning')}
        />
      )}

      {subPage === 'face_scanning' && (
        <FaceScanningPage 
           onScanComplete={() => setSubPage('success')}
        />
      )}

      {subPage === 'success' && (
        <SuccessPage 
           email={proofEmail}
           onFinish={handleFinishProcess}
        />
      )}

      {subPage === 'wechat_pay' && (
        <WeChatPayPage 
           onBack={() => setSubPage(null)}
        />
      )}
      
      <TopBar activeTab={activeTab} />
      
      <main className="flex-1 relative overflow-y-auto no-scrollbar scroll-smooth">
        {renderContent()}
      </main>

      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
      <input 
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
};

export default App;
