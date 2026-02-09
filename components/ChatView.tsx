
import React, { useState, useRef, useEffect } from 'react';
import { useAppState } from '../store/state';
import { ICONS } from '../constants';
import { translateMessage, getAIResponse } from '../services/geminiService';

export const ChatView: React.FC = () => {
  const { currentChatId, chats, messages, addMessage, setCurrentChat } = useAppState();
  const [inputText, setInputText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const chat = chats.find(c => c.id === currentChatId);
  const currentMessages = messages[currentChatId || ''] || [];
  const participant = chat?.participants[0];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentMessages]);

  if (!chat || !participant) return null;

  const handleSend = () => {
    if (!inputText.trim()) return;
    const msg = {
      id: Date.now().toString(),
      senderId: 'me',
      text: inputText,
      timestamp: Date.now(),
      type: 'text' as const,
      isRead: true
    };
    addMessage(chat.id, msg);
    setInputText('');

    // Simulated Bot Reply with AI
    setTimeout(async () => {
      const aiReply = await getAIResponse(`As ${participant.name}, respond briefly to: ${inputText}`);
      addMessage(chat.id, {
        id: (Date.now() + 1).toString(),
        senderId: participant.id,
        text: aiReply || `I have received your message.`,
        timestamp: Date.now(),
        type: 'text',
        isRead: false
      });
    }, 2000);
  };

  const handleTranslate = async (text: string) => {
    setIsTranslating(true);
    const result = await translateMessage(text, 'French'); // Default to French for demo
    alert(`Golden Translation (FR):\n${result}`);
    setIsTranslating(false);
  };

  return (
    <div className="flex flex-col h-full bg-black">
      {/* Chat Header */}
      <div className="gold-gradient p-3 flex items-center justify-between text-black">
        <div className="flex items-center">
          <button onClick={() => setCurrentChat(null)} className="mr-3">
            <ICONS.Back className="w-6 h-6" />
          </button>
          <img src={participant.avatar} className="w-10 h-10 rounded-full border border-black mr-3" />
          <div>
            <h2 className="font-bold">{participant.name}</h2>
            <p className="text-[10px] uppercase tracking-tighter opacity-70">Premium VIP Protocol Active</p>
          </div>
        </div>
        <div className="flex space-x-3">
          <ICONS.Phone className="w-5 h-5 cursor-pointer" />
          <ICONS.Video className="w-5 h-5 cursor-pointer" />
          <ICONS.More className="w-5 h-5 cursor-pointer" />
        </div>
      </div>

      {/* Messages Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')] bg-repeat">
        {currentMessages.map((msg) => {
          const isMe = msg.senderId === 'me';
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-2xl shadow-lg relative group ${
                isMe 
                  ? 'gold-gradient text-black rounded-tr-none' 
                  : 'bg-gray-900 text-[#FFD700] border border-gray-800 rounded-tl-none'
              }`}>
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <div className={`flex items-center justify-end mt-1 space-x-1 ${isMe ? 'text-black/60' : 'text-gray-500'}`}>
                  <span className="text-[10px] uppercase font-bold">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  {!isMe && (
                    <button 
                      onClick={() => handleTranslate(msg.text)} 
                      className="text-[9px] underline decoration-dotted ml-2 hover:text-[#FFD700]"
                    >
                      AI TRANSLATE
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input Area */}
      <div className="p-3 bg-black border-t border-gray-900 flex items-end space-x-2">
        <div className="p-2 text-[#FFD700] cursor-pointer"><ICONS.Attach className="w-6 h-6" /></div>
        <div className="flex-1 bg-gray-900 rounded-2xl p-2 border border-gray-800 flex items-center">
          <textarea
            rows={1}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
            placeholder="Send golden message..."
            className="flex-1 bg-transparent text-[#FFD700] text-sm focus:outline-none resize-none px-2 max-h-32"
          />
        </div>
        <button
          onClick={handleSend}
          className="gold-gradient p-3 rounded-full text-black shadow-lg hover:scale-110 transition-transform active:scale-95"
        >
          <ICONS.Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
