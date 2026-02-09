
export type Language = 'en' | 'ar' | 'fr' | 'da' | 'no' | 'de' | 'sv' | 'zh-CN' | 'he' | 'ja' | 'es' | 'nl-BE';

export interface User {
  id: string;
  name: string;
  username: string;
  bio: string;
  avatar: string;
  status: 'online' | 'offline' | 'premium';
  isVIP?: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
  type: 'text' | 'image' | 'voice' | 'video' | 'poll';
  isRead: boolean;
}

export interface Chat {
  id: string;
  participants: User[];
  lastMessage?: Message;
  unreadCount: number;
  type: 'private' | 'group' | 'channel' | 'secret';
}

export interface Localization {
  chats: string;
  calls: string;
  status: string;
  communities: string;
  discover: string;
  me: string;
  search: string;
  settings: string;
  privacy: string;
  account: string;
  logout: string;
  typeMessage: string;
  online: string;
}
