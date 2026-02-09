
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language, User, Chat, Message } from '../types';
import { VIP_CONTACTS } from '../constants';

interface AppState {
  currentUser: User | null;
  language: Language;
  chats: Chat[];
  messages: Record<string, Message[]>;
  currentChatId: string | null;
  setLanguage: (lang: Language) => void;
  setCurrentUser: (user: User | null) => void;
  setCurrentChat: (chatId: string | null) => void;
  addMessage: (chatId: string, message: Message) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>({
    id: 'me',
    name: 'Noble User',
    username: 'noble_one',
    bio: 'Golden Chat Premium Member',
    avatar: 'https://picsum.photos/seed/me/200',
    status: 'premium'
  });
  const [language, setLanguage] = useState<Language>('en');
  const [currentChatId, setCurrentChat] = useState<string | null>(null);
  const [chats, setChats] = useState<Chat[]>(
    VIP_CONTACTS.map(vip => ({
      id: `chat_${vip.id}`,
      participants: [vip],
      unreadCount: 0,
      type: 'private',
      lastMessage: {
        id: `m_${vip.id}`,
        senderId: vip.id,
        text: `Welcome to Golden Chat, I am ${vip.name}. How may I assist you in your endeavors today?`,
        timestamp: Date.now(),
        type: 'text',
        isRead: false
      }
    }))
  );
  const [messages, setMessages] = useState<Record<string, Message[]>>(() => {
    const initial: Record<string, Message[]> = {};
    VIP_CONTACTS.forEach(vip => {
      initial[`chat_${vip.id}`] = [{
        id: `m_${vip.id}`,
        senderId: vip.id,
        text: `Welcome to Golden Chat, I am ${vip.name}. How may I assist you in your endeavors today?`,
        timestamp: Date.now(),
        type: 'text',
        isRead: false
      }];
    });
    return initial;
  });

  const addMessage = (chatId: string, message: Message) => {
    setMessages(prev => ({
      ...prev,
      [chatId]: [...(prev[chatId] || []), message]
    }));
    // Update last message in chat list
    setChats(prev => prev.map(c => c.id === chatId ? { ...c, lastMessage: message } : c));
  };

  return (
    <AppContext.Provider value={{
      currentUser, language, chats, messages, currentChatId,
      setLanguage, setCurrentUser, setCurrentChat, addMessage
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppState must be used within AppProvider');
  return context;
};
