import React from 'react';
import { ChatMessage, Contact, DiscoverItem, MeMenuItem } from './types';

// --- Icons ---

export const Icons = {
  Add: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 5V19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M5 12H19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Search: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M20 20L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  Back: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  More: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="1" fill="currentColor"/>
      <circle cx="19" cy="12" r="1" fill="currentColor"/>
      <circle cx="5" cy="12" r="1" fill="currentColor"/>
    </svg>
  ),
  ChevronRight: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-400">
      <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  
  // Tab Bar Icons (Replica)
  TabChat: ({ active }: { active: boolean }) => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {active ? (
        <path d="M20.5 11.5c0-4.7-4-8.5-9-8.5s-9 3.8-9 8.5c0 2.6 1.2 4.9 3.3 6.5-.1.5-.5 1.9-.7 2.3-.1.2.1.5.4.4.3-.1 2.5-1.5 3-1.8.8.2 1.6.3 2.5.3 5 0 9-3.8 9-8.5z" fill="#07C160"/>
      ) : (
        <path d="M19.5 11.5c0-4.1-3.6-7.5-8-7.5s-8 3.4-8 7.5c0 2.2 1 4.2 2.8 5.6-.1.5-.4 1.8-.7 2.2-.1.2 0 .4.3.4.2-.1 2-1.2 2.5-1.4.7.2 1.4.2 2 .2 4.4 0 8-3.4 8-7.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      )}
    </svg>
  ),
  TabContacts: ({ active }: { active: boolean }) => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {active ? (
         <g fill="#07C160">
            {/* Person matched to TabMe but shifted left by 3.5px (Center 8.5) */}
            <circle cx="8.5" cy="8.5" r="3.5" />
            <path d="M2 20.5h13c0-3.5-2.9-5.5-6.5-5.5s-6.5 2-6.5 5.5z" />
            {/* List Lines */}
            <rect x="16" y="8" width="5" height="1.5" rx="0.75" />
            <rect x="16" y="11.5" width="3" height="1.5" rx="0.75" />
         </g>
      ) : (
        <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
           {/* Head */}
           <path d="M8.5 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
           {/* Body - Matches TabMe path shifted left by 3.5px */}
           <path d="M2 20.5h13c0-3.5-2.9-5.5-6.5-5.5s-6.5 2-6.5 5.5" />
           {/* Lines */}
           <path d="M16 8h5" />
           <path d="M16 11.5h3" />
        </g>
      )}
    </svg>
  ),
  TabDiscover: ({ active }: { active: boolean }) => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {active ? (
        <>
            <circle cx="12" cy="12" r="9" fill="#07C160"/>
            <path d="M12 7l2.5 5-2.5 5-2.5-5 2.5-5z" fill="white" transform="rotate(45 12 12)"/>
        </>
      ) : (
        <>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
          {/* Compass Needle - Diamond rotated 45 degrees with bisecting line */}
          <g transform="rotate(45 12 12)">
             <path d="M12 7l2.5 5-2.5 5-2.5-5 2.5-5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
             <path d="M12 7v10" stroke="currentColor" strokeWidth="1.5" />
          </g>
        </>
      )}
    </svg>
  ),
  TabMe: ({ active }: { active: boolean }) => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {active ? (
         <g fill="#07C160">
            <circle cx="12" cy="8.5" r="3.5" />
            {/* Flatter body filled */}
            <path d="M5.5 20.5h13c0-3.5-2.9-5.5-6.5-5.5s-6.5 2-6.5 5.5z" />
         </g>
      ) : (
        <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Head */}
          <path d="M12 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
          {/* Body - Flatter curve ("扁一点") */}
          <path d="M5.5 20.5h13c0-3.5-2.9-5.5-6.5-5.5s-6.5 2-6.5 5.5" />
        </g>
      )}
    </svg>
  ),
  
  // Discover Icons
  Moments: () => (
    <img src="/icons/发现/朋友圈.png" alt="朋友圈" className="w-6 h-6" />
  ),
  Channels: () => (
    <img src="/icons/发现/视频号.png" alt="视频号" className="w-6 h-6" />
  ),
  Live: () => (
    <img src="/icons/发现/直播.png" alt="直播" className="w-6 h-6" />
  ),
  Scan: () => (
    <img src="/icons/发现/扫一扫.png" alt="扫一扫" className="w-6 h-6" />
  ),
  Listen: () => (
    <img src="/icons/发现/听一听.png" alt="听一听" className="w-6 h-6" />
  ),
  Look: () => (
    <img src="/icons/发现/看一看.png" alt="看一看" className="w-6 h-6" />
  ),
  SearchIconColor: () => (
    <img src="/icons/发现/搜一搜.png" alt="搜一搜" className="w-6 h-6" />
  ),
  Nearby: () => (
    <img src="/icons/发现/附近.png" alt="附近" className="w-6 h-6" />
  ),
  Game: () => (
    <img src="/icons/发现/游戏.png" alt="游戏" className="w-6 h-6" />
  ),
  MiniProgram: () => (
    <img src="/icons/发现/小程序.png" alt="小程序" className="w-6 h-6" />
  ),
  // Me Icons
  Service: () => (
    <img src="/icons/我/服务.png" alt="服务" className="w-6 h-6" />
  ),
  Pay: () => (
     <svg width="24" height="24" viewBox="0 0 24 24" fill="#07C160">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" fill="white"/>
     </svg>
  ),
  Favorites: () => (
    <img src="/icons/我/收藏.png" alt="收藏" className="w-6 h-6" />
  ),
  Emoji: () => (
    <img src="/icons/我/表情.png" alt="表情" className="w-6 h-6" />
  ),
  Settings: () => (
    <img src="/icons/我/设置.png" alt="设置" className="w-6 h-6" />
  ),
  QrCode: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
       {/* Top Left */}
       <rect x="2.5" y="2.5" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5"/>
       <rect x="5" y="5" width="2" height="2" rx="0.5" fill="currentColor"/>
       
       {/* Top Right */}
       <rect x="14.5" y="2.5" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5"/>
       <rect x="17" y="5" width="2" height="2" rx="0.5" fill="currentColor"/>
       
       {/* Bottom Left */}
       <rect x="2.5" y="14.5" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5"/>
       <rect x="5" y="17" width="2" height="2" rx="0.5" fill="currentColor"/>
       
       {/* Bottom Right */}
       <rect x="14.5" y="14.5" width="2.5" height="2.5" rx="0.5" fill="currentColor"/>
       <rect x="19" y="19" width="2.5" height="2.5" rx="0.5" fill="currentColor"/>
    </svg>
  ),
  Album: () => (
    <img src="/icons/我/朋友圈.png" alt="朋友圈" className="w-6 h-6" />
  ),
  NewFriend: () => (
     <img src="/icons/通讯录/新的朋友.png" alt="新的朋友" className="w-10 h-10 rounded-lg object-cover" />
  ),
  GroupChat: () => (
    <img src="/icons/通讯录/群聊.png" alt="群聊" className="w-10 h-10 rounded-lg object-cover" />
  ),
  Tags: () => (
    <img src="/icons/通讯录/标签.png" alt="标签" className="w-10 h-10 rounded-lg object-cover" />
  ),
  Official: () => (
     <img src="/icons/通讯录/公众号.png" alt="公众号" className="w-10 h-10 rounded-lg object-cover" />
  )
};

// --- Mock Data ---

export const CHATS: ChatMessage[] = [
  {
    id: '1',
    name: '公众号',
    avatar: 'https://picsum.photos/100/100?random=1',
    lastMessage: '快讯：老年人艾滋病感染比例上升',
    time: '中午12:29',
    unreadCount: 0,
    isOfficial: true,
  },
  {
    id: '2',
    name: '薛_',
    avatar: 'https://picsum.photos/100/100?random=2',
    lastMessage: '下午给你个新版本',
    time: '昨天',
    unreadCount: 1,
  },
  {
    id: '3',
    name: '曾顺强',
    avatar: 'https://picsum.photos/100/100?random=3',
    lastMessage: '[图片]',
    time: '昨天',
    unreadCount: 0,
  },
  {
    id: '4',
    name: 'A 晨晖房产 张雷15840780778',
    avatar: 'https://picsum.photos/100/100?random=4',
    lastMessage: '[转账] 已收款',
    time: '昨天',
    unreadCount: 0,
  },
  {
    id: '5',
    name: '微信团队',
    avatar: 'https://picsum.photos/100/100?random=5',
    lastMessage: '欢迎你再次回到微信。如果在... ',
    time: '11月29日',
    unreadCount: 0,
  },
    {
    id: '6',
    name: '夏季',
    avatar: 'https://picsum.photos/100/100?random=6',
    lastMessage: '，',
    time: '11月29日',
    unreadCount: 0,
  },
  {
    id: '7',
    name: '菲菲',
    avatar: 'https://picsum.photos/100/100?random=7',
    lastMessage: '嗯 这回好了',
    time: '11月28日',
    unreadCount: 0,
  },
  {
    id: '8',
    name: '小蔡',
    avatar: 'https://picsum.photos/100/100?random=8',
    lastMessage: '2',
    time: '11月28日',
    unreadCount: 0,
  },
  {
    id: '9',
    name: '传奇',
    avatar: 'https://picsum.photos/100/100?random=9',
    lastMessage: '麻烦了',
    time: '11月27日',
    unreadCount: 0,
  },
  {
    id: '10',
    name: '曹 ~ 宪生',
    avatar: 'https://picsum.photos/100/100?random=10',
    lastMessage: '[图片]',
    time: '11月27日',
    unreadCount: 0,
  },
    {
    id: '11',
    name: 'A佳荣房产^_^晓荣💋（全款收房）',
    avatar: 'https://picsum.photos/100/100?random=11',
    lastMessage: '给你个赞',
    time: '11月25日',
    unreadCount: 0,
  },
   {
    id: '12',
    name: '文件传输助手',
    avatar: 'https://picsum.photos/100/100?random=12',
    lastMessage: '[图片]',
    time: '11月25日',
    unreadCount: 0,
    isOfficial: true,
  },
];

export const CONTACTS: Contact[] = [
  { id: 'new', name: '新的朋友', avatar: '', isSystem: true, iconColor: 'new' },
  { id: 'group', name: '群聊', avatar: '', isSystem: true, iconColor: 'group' },
  { id: 'tag', name: '标签', avatar: '', isSystem: true, iconColor: 'tag' },
  { id: 'public', name: '公众号', avatar: '', isSystem: true, iconColor: 'public' },
  // A
  { id: 'c1', name: 'A💰💰💰信息咨询', avatar: 'https://picsum.photos/100/100?random=13', section: 'A' },
  { id: 'c2', name: 'A🏠老贾🏠A13614979947', avatar: 'https://picsum.photos/100/100?random=14', section: 'A' },
  { id: 'c3', name: 'A 晨晖房产 张雷15840780778', avatar: 'https://picsum.photos/100/100?random=4', section: 'A' },
  { id: 'c4', name: 'A二手房全款收房于海滨 垫资倒贷', avatar: 'https://picsum.photos/100/100?random=15', section: 'A' },
  { id: 'c5', name: 'A佳荣房产^_^晓荣💋（全款收房）', avatar: 'https://picsum.photos/100/100?random=11', section: 'A' },
  { id: 'c6', name: 'A美华房产全款收房垫资倒贷', avatar: 'https://picsum.photos/100/100?random=16', section: 'A' },
  { id: 'c7', name: 'Angel~lbj~二手房18940798898', avatar: 'https://picsum.photos/100/100?random=17', section: 'A' },
  { id: 'c8', name: 'A起点房产小马全款收房15640730777', avatar: 'https://picsum.photos/100/100?random=18', section: 'A' },
  { id: 'c9', name: 'A小虎', avatar: 'https://picsum.photos/100/100?random=19', section: 'A' },
  // C
  { id: 'c10', name: '曹 ~ 宪生', avatar: 'https://picsum.photos/100/100?random=10', section: 'C' },
  { id: 'c11', name: '传奇', avatar: 'https://picsum.photos/100/100?random=9', section: 'C' },
  // For demo, just few sections
];

export const DISCOVER_GROUPS: DiscoverItem[][] = [
  [{ id: 'moments', title: '朋友圈', icon: <Icons.Moments />, hasNotification: true, notificationAvatar: 'https://picsum.photos/100/100?random=20' }],
  [{ id: 'channels', title: '视频号', icon: <Icons.Channels />, hasNotification: true, notificationAvatar: 'https://picsum.photos/100/100?random=9', subText: '传奇♡' },
   { id: 'live', title: '直播', icon: <Icons.Live /> }],
  [{ id: 'scan', title: '扫一扫', icon: <Icons.Scan /> },
   { id: 'listen', title: '听一听', icon: <Icons.Listen /> }],
  [{ id: 'look', title: '看一看', icon: <Icons.Look /> },
   { id: 'search', title: '搜一搜', icon: <Icons.SearchIconColor /> }],
  [{ id: 'nearby', title: '附近', icon: <Icons.Nearby /> }],
  [{ id: 'games', title: '游戏', icon: <Icons.Game />, subText: '运气好，简单', notificationAvatar: 'https://picsum.photos/100/100?random=22' }],
  [{ id: 'miniprograms', title: '小程序', icon: <Icons.MiniProgram /> }]
];

export const ME_GROUPS: MeMenuItem[][] = [
  [{ id: 'services', title: '服务', icon: <Icons.Service /> }],
  [{ id: 'favorites', title: '收藏', icon: <Icons.Favorites /> },
   { id: 'posts', title: '朋友圈', icon: <Icons.Album /> },
   { id: 'stickers', title: '表情', icon: <Icons.Emoji /> }],
  [{ id: 'settings', title: '设置', icon: <Icons.Settings /> }]
];
