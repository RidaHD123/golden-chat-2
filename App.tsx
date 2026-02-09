
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { TopBar, BottomNav } from './components/Navigation';
import { ChatList } from './components/ChatList';
import { ChatView } from './components/ChatView';
import { AppProvider, useAppState } from './store/state';

const SplashScreen: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 3000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center">
      <div className="relative w-32 h-32 mb-8">
        <div className="absolute inset-0 gold-gradient rounded-full animate-ping opacity-20"></div>
        <div className="absolute inset-0 border-4 border-[#FFD700] rounded-full flex items-center justify-center">
           <span className="text-4xl font-['Playfair_Display'] font-bold text-[#FFD700]">GC</span>
        </div>
      </div>
      <h1 className="text-3xl font-['Playfair_Display'] gold-text-gradient font-bold tracking-widest mb-2">GOLDEN CHAT</h1>
      <p className="text-gray-500 uppercase tracking-widest text-xs">Excellence in Communication</p>
      
      <div className="mt-20 w-48 h-1 bg-gray-900 rounded-full overflow-hidden">
        <div className="h-full gold-gradient shimmer w-full"></div>
      </div>
    </div>
  );
};

const HomeScreen: React.FC = () => {
  const { currentChatId } = useAppState();
  const [activeTab, setActiveTab] = useState('chats');

  if (currentChatId) {
    return <ChatView />;
  }

  const renderTab = () => {
    switch(activeTab) {
      case 'chats': return <ChatList />;
      case 'status': return (
        <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
          <div className="w-20 h-20 gold-gradient rounded-full flex items-center justify-center mb-4">
             <span className="text-black font-bold text-3xl">+</span>
          </div>
          <h2 className="text-[#FFD700] font-bold text-xl mb-2">Moments of Gold</h2>
          <p className="text-gray-500 text-sm">Post temporary updates visible to your elite contacts for 24 hours.</p>
        </div>
      );
      case 'calls': return (
        <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
          <div className="text-6xl mb-4">📞</div>
          <h2 className="text-[#FFD700] font-bold text-xl mb-2">Secure Encrypted Calls</h2>
          <p className="text-gray-500 text-sm">Call any contact with zero latency and quantum-resistant security.</p>
        </div>
      );
      case 'me': return (
        <div className="flex-1 bg-black p-6 space-y-6">
          <div className="flex flex-col items-center">
            <img src="https://picsum.photos/seed/me/200" className="w-24 h-24 rounded-full border-4 border-[#FFD700] mb-4" />
            <h2 className="text-2xl font-bold gold-text-gradient">Noble User</h2>
            <p className="text-gray-500">@noble_one</p>
            <div className="mt-4 gold-gradient px-4 py-1 rounded-full text-black text-xs font-bold uppercase">Premium Gold Member</div>
          </div>
          <div className="space-y-2">
            {['Account Settings', 'Privacy & Security', 'Payments & Wallet', 'Appearance', 'Notifications', 'Help'].map(item => (
              <div key={item} className="p-4 bg-gray-950 border border-gray-900 rounded-xl flex justify-between items-center group cursor-pointer hover:border-[#FFD700]">
                <span className="text-gray-300 font-medium">{item}</span>
                <span className="text-[#FFD700] opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </div>
            ))}
          </div>
          <button className="w-full py-4 text-red-500 font-bold border border-red-900 rounded-xl hover:bg-red-900/10 transition-colors mt-8">
            LOGOUT SESSION
          </button>
        </div>
      );
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-full bg-black">
      <TopBar title={activeTab.toUpperCase()} />
      {renderTab()}
      <BottomNav activeTab={activeTab} setTab={setActiveTab} />
      
      {/* Floating Action Button */}
      {activeTab === 'chats' && (
        <button className="absolute bottom-20 right-6 w-14 h-14 gold-gradient rounded-full shadow-2xl flex items-center justify-center text-black font-bold text-2xl hover:scale-110 active:scale-95 transition-transform">
          +
        </button>
      )}
    </div>
  );
};

const MainApp: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <Layout>
      {showSplash ? (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      ) : (
        <HomeScreen />
      )}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
};

export default App;
