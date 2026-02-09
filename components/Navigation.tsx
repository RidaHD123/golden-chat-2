
import React from 'react';
import { ICONS } from '../constants';
import { useAppState } from '../store/state';

export const TopBar: React.FC<{ title: string; showBack?: boolean; onBack?: () => void }> = ({ title, showBack, onBack }) => {
  return (
    <div className="gold-gradient p-4 flex items-center justify-between text-black shadow-lg">
      <div className="flex items-center space-x-3">
        {showBack && (
          <button onClick={onBack} className="p-1">
            <ICONS.Back className="w-6 h-6" />
          </button>
        )}
        <h1 className="font-['Playfair_Display'] text-xl font-bold">{title}</h1>
      </div>
      <div className="flex space-x-4">
        <ICONS.Search className="w-6 h-6 cursor-pointer" />
        <ICONS.More className="w-6 h-6 cursor-pointer" />
      </div>
    </div>
  );
};

export const BottomNav: React.FC<{ activeTab: string; setTab: (t: string) => void }> = ({ activeTab, setTab }) => {
  const tabs = [
    { id: 'chats', label: 'Chats' },
    { id: 'status', label: 'Status' },
    { id: 'calls', label: 'Calls' },
    { id: 'me', label: 'Me' },
  ];

  return (
    <div className="bg-black border-t border-gray-800 flex justify-around p-2">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setTab(tab.id)}
          className={`flex flex-col items-center py-1 transition-colors ${
            activeTab === tab.id ? 'text-[#FFD700]' : 'text-gray-500'
          }`}
        >
          <div className={`w-1.5 h-1.5 rounded-full mb-1 ${activeTab === tab.id ? 'bg-[#FFD700]' : 'bg-transparent'}`} />
          <span className="text-xs uppercase font-bold tracking-widest">{tab.label}</span>
        </button>
      ))}
    </div>
  );
};
