
import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import { Language } from '../translations';

interface Message {
  text: string;
  sender: 'user' | 'advisor';
  timestamp: Date;
}

interface ChatButtonProps {
  language: Language;
}

const ChatButton: React.FC<ChatButtonProps> = ({ language }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      text: language === 'zh' 
        ? '您好，歡迎來到 SEANDSP。我是您的技術顧問，有任何關於插件安裝、硬體連接或音色調校的問題嗎？' 
        : 'Welcome to SEANDSP. I am your technical advisor. How can I assist you with plugin installation, hardware connectivity, or tone sculpting today?',
      sender: 'advisor',
      timestamp: new Date()
    }
  ]);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Update initial message if language changes while chat is empty or just has the first message
  useEffect(() => {
    if (messages.length === 1) {
      setMessages([{
        text: language === 'zh' 
          ? '您好，歡迎來到 SEANDSP。我是您的技術顧問，有任何關於插件安裝、硬體連接或音色調校的問題嗎？' 
          : 'Welcome to SEANDSP. I am your technical advisor. How can I assist you with plugin installation, hardware connectivity, or tone sculpting today?',
        sender: 'advisor',
        timestamp: new Date()
      }]);
    }
  }, [language]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simulate advisor response
    setTimeout(() => {
      const advisorResponse: Message = {
        text: language === 'zh' 
          ? '相關回答已傳送到您的信箱，請查收。' 
          : 'The relevant answer has been sent to your email. Please check it.',
        sender: 'advisor',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, advisorResponse]);
    }, 600);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[200]">
      {/* Chat Window */}
      <div className={`absolute bottom-24 right-0 w-[380px] bg-[#0a0a0a] rounded-[32px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] border border-white/10 overflow-hidden transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) transform origin-bottom-right ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-8 pointer-events-none'}`}>
        {/* Header */}
        <div className="bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] p-8 text-white border-b border-white/5 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-600/10 blur-[60px] rounded-full"></div>
          
          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center relative">
                <Sparkles className="w-6 h-6 text-blue-400" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#1a1a1a]"></span>
              </div>
              <div>
                <h4 className="font-black text-xs uppercase tracking-[0.2em] text-white">
                  {language === 'zh' ? 'SEANDSP 專屬顧問' : 'SEANDSP ADVISOR'}
                </h4>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">
                  {language === 'zh' ? '即時技術支援' : 'LIVE TECHNICAL SUPPORT'}
                </p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Messages area */}
        <div className="h-[320px] p-8 bg-[#0a0a0a] overflow-y-auto space-y-6 no-scrollbar flex flex-col">
          {messages.map((msg, index) => (
            <div key={index} className={`flex flex-col space-y-2 max-w-[85%] ${msg.sender === 'user' ? 'self-end' : 'self-start'}`}>
              <div className={`p-5 rounded-3xl border shadow-xl ${
                msg.sender === 'user' 
                  ? 'bg-blue-600 border-blue-500 rounded-tr-none' 
                  : 'bg-[#111111] border-white/5 rounded-tl-none'
              }`}>
                <p className={`text-[13px] leading-relaxed font-medium ${msg.sender === 'user' ? 'text-white' : 'text-gray-300'}`}>
                  {msg.text}
                </p>
              </div>
              <span className={`text-[9px] text-gray-600 font-black uppercase tracking-widest px-1 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                {msg.sender === 'user' ? (language === 'zh' ? '您' : 'YOU') : (language === 'zh' ? '顧問' : 'ADVISOR')} • {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="p-6 bg-[#0a0a0a] border-t border-white/5">
          <div className="relative flex items-center">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={language === 'zh' ? '在此輸入您的問題...' : 'Speak with us...'}
              className="w-full bg-[#111111] border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold uppercase tracking-widest text-white placeholder-gray-600 outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 transition-all"
            />
            <button 
              onClick={handleSend}
              className="absolute right-3 bg-white text-black p-2.5 rounded-xl hover:scale-105 active:scale-95 transition-all shadow-[0_8px_16px_rgba(255,255,255,0.1)]"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[8px] text-center text-gray-700 font-black uppercase tracking-[0.3em] mt-4">
            PRO AUDIO ECOSYSTEM SUPPORT
          </p>
        </div>
      </div>

      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) transform active:scale-90 border border-white/10 ${
          isOpen 
          ? 'bg-white rotate-90 scale-110' 
          : 'bg-[#111111] hover:bg-black hover:-translate-y-2'
        }`}
      >
        {isOpen ? (
          <X className="w-7 h-7 text-black" />
        ) : (
          <div className="relative">
            <MessageCircle className="w-7 h-7 text-white stroke-[1.5px]" />
            <div className="absolute -top-1 -right-1 flex">
              <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500 border-2 border-[#111111]"></span>
            </div>
          </div>
        )}
      </button>
    </div>
  );
};

export default ChatButton;
