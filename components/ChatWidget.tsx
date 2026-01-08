import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2, Bot } from 'lucide-react';
import { getChatResponse } from '../services/geminiService';
import { ChatMessage } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize welcome message when language changes or on mount
  useEffect(() => {
    setMessages([{
      id: 'init',
      role: 'model',
      text: t('chat.welcome'),
      timestamp: new Date()
    }]);
  }, [language, t]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      // Pass language to service
      const responseText = await getChatResponse(userMsg.text, history, language);

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 p-4 shadow-2xl transition-all transform hover:scale-105 flex items-center justify-center border-2 border-black ${
          isOpen ? 'hidden' : 'bg-cat-yellow text-cat-black'
        }`}
        style={{clipPath: 'polygon(10% 0, 100% 0, 100% 90%, 90% 100%, 0 100%, 0 10%)'}}
        aria-label="Contact Support"
      >
        <MessageCircle size={28} strokeWidth={2.5} />
        <span className="ml-2 font-black uppercase hidden sm:inline tracking-wider">{t('chat.btn')}</span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-full max-w-sm h-[600px] bg-white shadow-2xl z-50 flex flex-col overflow-hidden border-2 border-cat-black">
          {/* Header */}
          <div className="bg-cat-black text-white p-4 flex justify-between items-center border-b-4 border-cat-yellow">
            <div className="flex items-center space-x-3">
              <div className="bg-cat-yellow text-cat-black p-1.5 rounded-sm">
                <Bot size={24} strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="font-black uppercase tracking-wider text-lg">{t('chat.title')}</h3>
                <p className="text-[10px] text-cat-yellow uppercase font-bold tracking-widest">{t('chat.status')}</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-cat-yellow transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-5 bg-gray-100 space-y-5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-4 text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-cat-black text-white rounded-t-lg rounded-bl-lg'
                      : 'bg-white border-l-4 border-cat-yellow text-gray-800 rounded-r-lg rounded-tl-lg'
                  }`}
                >
                  {msg.role === 'model' && <div className="text-[10px] text-gray-400 font-bold uppercase mb-1">CAT Support</div>}
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border-l-4 border-cat-yellow p-4 rounded-r-lg rounded-tl-lg shadow-sm flex items-center space-x-3">
                  <Loader2 size={18} className="animate-spin text-cat-black" />
                  <span className="text-xs text-gray-500 font-bold uppercase">{t('chat.processing')}</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={t('chat.input.placeholder')}
                className="flex-1 border-2 border-gray-300 px-4 py-3 focus:outline-none focus:border-cat-yellow text-sm font-medium transition-colors"
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="bg-cat-yellow text-cat-black px-4 rounded-sm hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-bold"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatWidget;
