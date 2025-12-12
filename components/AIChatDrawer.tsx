import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, MessageCircle } from 'lucide-react';
import { Button } from './Button';
import { generateMusicianChatResponse } from '../services/geminiService';
import { Musician, ChatMessage } from '../types';

interface AIChatDrawerProps {
  musicianContext?: Musician;
  isOpen: boolean;
  onClose: () => void;
}

export const AIChatDrawer: React.FC<AIChatDrawerProps> = ({ musicianContext, isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: musicianContext 
        ? `您好，我是文臻。关于${musicianContext.name}，您想了解些什么？` 
        : '您好，我是文臻。愿为您解答关于古典音乐的疑问。',
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reset or update initial message when context changes
    setMessages([
      {
        role: 'model',
        text: musicianContext 
          ? `您好，我是文臻。关于${musicianContext.name}，您想了解些什么？` 
          : '您好，我是文臻。愿为您解答关于古典音乐的疑问。',
        timestamp: Date.now()
      }
    ]);
  }, [musicianContext]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Prepare history for API
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      // Add placeholder for streaming
      const modelMsgId = Date.now();
      setMessages(prev => [...prev, { role: 'model', text: '', timestamp: modelMsgId }]);

      const stream = await generateMusicianChatResponse(history, userMsg.text, musicianContext);

      let fullText = '';
      for await (const chunk of stream) {
        fullText += chunk;
        setMessages(prev => {
          const newMsgs = [...prev];
          const lastMsg = newMsgs[newMsgs.length - 1];
          if (lastMsg.timestamp === modelMsgId) {
            lastMsg.text = fullText;
          }
          return newMsgs;
        });
      }

    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: '抱歉，我现在有些走神，请稍后再试。', timestamp: Date.now() }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full md:w-96 bg-white shadow-2xl flex flex-col border-l border-stone-200 transform transition-transform duration-300 ease-in-out">
      {/* Header */}
      <div className="p-4 border-b border-stone-100 flex items-center justify-between bg-wenzhen-paper">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-wenzhen-gold" />
          <h2 className="font-serif font-bold text-lg text-wenzhen-ink">文臻助手</h2>
        </div>
        <button onClick={onClose} className="text-stone-400 hover:text-wenzhen-ink">
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-stone-50 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
              className={`max-w-[85%] rounded-lg p-3 text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-wenzhen-ink text-wenzhen-paper rounded-br-none' 
                  : 'bg-white border border-stone-200 text-stone-800 rounded-bl-none shadow-sm'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="bg-white border border-stone-200 p-3 rounded-lg rounded-bl-none shadow-sm flex items-center space-x-1">
                <div className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '0ms'}}></div>
                <div className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '150ms'}}></div>
                <div className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '300ms'}}></div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-stone-100">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={musicianContext ? `询问关于 ${musicianContext.name} 的故事...` : "探索古典音乐..."}
            className="flex-1 border border-stone-300 rounded-md px-3 py-2 focus:outline-none focus:border-wenzhen-gold focus:ring-1 focus:ring-wenzhen-gold bg-stone-50 text-sm"
          />
          <Button 
            variant="primary" 
            size="sm" 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="h-9 w-9 p-0 flex items-center justify-center rounded-full"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};