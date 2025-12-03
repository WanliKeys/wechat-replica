import React from 'react';

export interface ChatMessage {
  id: string;
  name: string;
  avatar: string; // URL or placeholder color
  lastMessage: string;
  time: string;
  isMuted?: boolean;
  unreadCount?: number;
  isOfficial?: boolean;
}

export interface Contact {
  id: string;
  name: string;
  avatar: string;
  section?: string; // For A, B, C headers
  isSystem?: boolean; // For "New Friends", etc.
  iconColor?: string; // For system icons
}

export interface DiscoverItem {
  id: string;
  title: string;
  icon: React.ReactNode;
  hasNotification?: boolean;
  notificationAvatar?: string;
  subText?: string;
}

export interface MeMenuItem {
  id: string;
  title: string;
  icon: React.ReactNode;
  rightElement?: React.ReactNode;
}