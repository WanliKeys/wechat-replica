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
    <div className="w-6 h-6 flex items-center justify-center">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="rotate(-45 12 12)">
           {/* Blue - Top (After rotation) */}
           <path d="M12 2.5 A9.5 9.5 0 0 1 21.5 12" stroke="#10AEFF" strokeWidth="2.5" strokeLinecap="round" />
           {/* Red - Right */}
           <path d="M21.5 12 A9.5 9.5 0 0 1 12 21.5" stroke="#FA5151" strokeWidth="2.5" strokeLinecap="round" />
           {/* Yellow - Bottom */}
           <path d="M12 21.5 A9.5 9.5 0 0 1 2.5 12" stroke="#F7C325" strokeWidth="2.5" strokeLinecap="round" />
           {/* Green - Left */}
           <path d="M2.5 12 A9.5 9.5 0 0 1 12 2.5" stroke="#07C160" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  ),
  Channels: () => (
    <div className="w-6 h-6 flex items-center justify-center">
      {/* Orange Infinity/Butterfly Symbol */}
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 12C9.5 15.5 5.5 15.5 4 13.5C2.5 11.5 4 8.5 6 7.5C8 6.5 11 9 12 12ZM12 12C14.5 8.5 18.5 8.5 20 10.5C21.5 12.5 20 15.5 18 16.5C16 17.5 13 15 12 12Z" stroke="#FA9D3B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  ),
  Live: () => (
    <div className="w-6 h-6 flex items-center justify-center">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
         <circle cx="12" cy="12" r="9" stroke="#FA5151" strokeWidth="1.5"/>
         <circle cx="12" cy="12" r="4.5" fill="#FA5151" />
      </svg>
    </div>
  ),
  Scan: () => (
    <div className="w-6 h-6 flex items-center justify-center">
      {/* Blue Viewfinder/QR Frame */}
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 8V5a2 2 0 0 1 2-2h3 M16 3h3a2 2 0 0 1 2 2v3 M21 16v3a2 2 0 0 1-2 2h-3 M8 21H5a2 2 0 0 1-2-2v-3" stroke="#10AEFF" strokeWidth="2" strokeLinecap="round"/>
        <path d="M3 12h18" stroke="#10AEFF" strokeWidth="1" strokeOpacity="0.3"/>
      </svg>
    </div>
  ),
  Listen: () => (
    <div className="w-6 h-6 flex items-center justify-center">
      {/* Red Single Music Note */}
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 19C10.3431 19 9 17.6569 9 16C9 14.3431 10.3431 13 12 13C13.6569 13 15 14.3431 15 16V5L15 4L9 6" stroke="#FA5151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 5L19 4V7" stroke="#FA5151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  ),
  Look: () => (
    <div className="w-6 h-6 flex items-center justify-center">
       {/* Yellow 8-Pointed Star/Flower */}
       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F7C325" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
         <path d="M12 2l2.4 5.2L19 9l-4 4.8 1.4 6.2L12 17l-4.4 3L9 13.8 5 9l4.6-1.8L12 2z"/>
       </svg>
    </div>
  ),
  SearchIconColor: () => (
    <div className="w-6 h-6 flex items-center justify-center">
        {/* Red Search Logo with Stylized Spark */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
           <path d="M10.5 17C14.0899 17 17 14.0899 17 10.5C17 6.91015 14.0899 4 10.5 4C6.91015 4 4 6.91015 4 10.5C4 14.0899 6.91015 17 10.5 17Z" stroke="#FA5151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
           <path d="M15.5 15.5L20 20" stroke="#FA5151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
           <path d="M11 6C13.5 6 15 7.5 15 7.5" stroke="#FA5151" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
    </div>
  ),
  Nearby: () => (
    <div className="w-6 h-6 flex items-center justify-center">
       {/* Blue Person Signal Icon */}
       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10AEFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
         <circle cx="12" cy="12" r="2.5" />
         <path d="M12 16c-3 0-5 1.5-5 3v1h10v-1c0-1.5-2-3-5-3z" fill="none" />
         <path d="M8 8c-1-1-2-1-3 0" opacity="0.8"/>
         <path d="M16 8c1-1 2-1 3 0" opacity="0.8"/>
         <path d="M5.5 5.5c-1.5-1.5-3-1.5-4.5 0" opacity="0.6"/>
         <path d="M18.5 5.5c1.5-1.5 3-1.5 4.5 0" opacity="0.6"/>
       </svg>
    </div>
  ),
  Game: () => (
     <div className="w-6 h-6 flex items-center justify-center">
        {/* Multicolor Diamond */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
             {/* Diamond rotated 45deg, composed of 4 strokes */}
             <g transform="rotate(45 12 12)">
               {/* Top-Left: Red */}
               <path d="M4 12 L12 4" stroke="#FA5151" strokeWidth="2" strokeLinecap="round" />
               {/* Top-Right: Blue */}
               <path d="M12 4 L20 12" stroke="#10AEFF" strokeWidth="2" strokeLinecap="round" />
               {/* Bottom-Right: Green */}
               <path d="M20 12 L12 20" stroke="#07C160" strokeWidth="2" strokeLinecap="round" />
               {/* Bottom-Left: Yellow */}
               <path d="M12 20 L4 12" stroke="#F7C325" strokeWidth="2" strokeLinecap="round" />
               
               {/* Inner decorative cross or star (optional, keeping clean hollow diamond) */}
             </g>
        </svg>
     </div>
  ),
  MiniProgram: () => (
    <div className="w-6 h-6 flex items-center justify-center">
       {/* Purple S Link in Circle */}
       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
         <circle cx="12" cy="12" r="10" stroke="#7D55C7" strokeWidth="2"/>
         <path d="M9 11C9 9.5 10 8.5 11.5 8.5H12.5C14 8.5 15 9.5 15 11C15 12 14.5 12.5 13.5 13L10.5 14.5C9.5 15 9 15.5 9 16.5C9 18 10 19 11.5 19H12.5C14 19 15 18 15 16.5" stroke="#7D55C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
       </svg>
    </div>
  ),
  // Me Icons
  Service: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
       <path d="M21 12C21 16.9706 16.9706 21 12 21C10.3 21 8.8 20.5 7.5 19.8L3 21L4.5 17C3.5 15.6 3 13.9 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#07C160" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M8 12L11 15L16 9" stroke="#07C160" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Pay: () => (
     <svg width="24" height="24" viewBox="0 0 24 24" fill="#07C160">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" fill="white"/>
     </svg>
  ),
  Favorites: () => (
     <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        {/* Left Face - Yellow */}
        <path d="M12 12L4 8V16L12 20V12Z" stroke="#F7C325" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        {/* Right Face - Red */}
        <path d="M12 12L20 8V16L12 20V12Z" stroke="#FA5151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        {/* Top Face - Blue */}
        <path d="M12 4L20 8L12 12L4 8L12 4Z" stroke="#10AEFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
     </svg>
  ),
  Emoji: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" stroke="#F7C325" strokeWidth="2"/>
      <circle cx="9" cy="9" r="1.5" fill="#F7C325"/>
      <circle cx="15" cy="9" r="1.5" fill="#F7C325"/>
      <path d="M7 13.5C7 13.5 9.5 17 12 17C14.5 17 17 13.5 17 13.5" stroke="#F7C325" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Settings: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
       <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="#10AEFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="#10AEFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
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
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
       <rect x="2" y="4" width="20" height="16" rx="2" stroke="#10AEFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M4 17L9 11L13 15L17 11L20 14" stroke="#10AEFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  NewFriend: () => (
     <div className="w-10 h-10 rounded-lg bg-[#FA9D3B] flex items-center justify-center text-white">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
        </svg>
     </div>
  ),
  GroupChat: () => (
    <div className="w-10 h-10 rounded-lg bg-[#07C160] flex items-center justify-center text-white">
         <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
         </svg>
    </div>
  ),
  Tags: () => (
    <div className="w-10 h-10 rounded-lg bg-[#10AEFF] flex items-center justify-center text-white">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
           <path d="M17.63 5.84C17.27 5.33 16.67 5 16 5L5 5.01C3.9 5.01 3 5.9 3 7v10c0 1.1.9 1.99 2 1.99L16 19c.67 0 1.27-.33 1.63-.84L22 12l-4.37-6.16zM16 17H5V7h11l3.55 5L16 17z"/>
        </svg>
    </div>
  ),
  Official: () => (
     <div className="w-10 h-10 rounded-lg bg-[#10AEFF] flex items-center justify-center text-white">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
           <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
        </svg>
     </div>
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