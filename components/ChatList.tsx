
import React from 'react';
import { useAppState } from '../store/state';

export const ChatList: React.FC = () => {
  const { chats, setCurrentChat } = useAppState();

  return (
    <div className="flex-1 overflow-y-auto bg-black">
      {chats.map((chat) => {
        const participant = chat.participants[0];
        return (
          <div
            key={chat.id}
            onClick={() => setCurrentChat(chat.id)}
            className="flex items-center p-4 border-b border-gray-900 hover:bg-gray-900 transition-colors cursor-pointer group"
          >
            <div className="relative">
              <img
                src={participant.avatar}
                alt={participant.name}
                className="w-14 h-14 rounded-full border-2 border-[#D4AF37] object-cover group-hover:scale-105 transition-transform"
              />
              {participant.status === 'premium' && (
                <div className="absolute -bottom-1 -right-1 gold-gradient w-4 h-4 rounded-full border border-black" title="Premium" />
              )}
            </div>
            <div className="ml-4 flex-1">
              <div className="flex justify-between items-center">
                <h3 className="text-[#FFD700] font-bold text-lg">{participant.name}</h3>
                <span className="text-gray-500 text-xs">
                  {chat.lastMessage ? new Date(chat.lastMessage.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                </span>
              </div>
              <p className="text-gray-400 text-sm truncate pr-4">
                {chat.lastMessage?.text || 'Start conversation...'}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
