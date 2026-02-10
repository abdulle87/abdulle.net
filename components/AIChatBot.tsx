
import React, { useState, useRef, useEffect } from 'react';
import { getAIResponse } from '../services/gemini';
import { MOCK_PRODUCTS } from '../constants';
import { Send, Bot, User, Sparkles, Loader2, Info } from 'lucide-react';

const AIChatBot: React.FC<{ isInternal?: boolean }> = ({ isInternal = true }) => {
  const [messages, setMessages] = useState<{ role: 'ai' | 'user'; text: string }[]>([
    { 
      role: 'ai', 
      text: isInternal 
        ? "Hello! I'm the Xarrago Search Assistant. How can I help you check inventory today?" 
        : "Welcome to Xarrago Collection! How can I assist you with our catalog or store information?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userQuery = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userQuery }]);
    setIsLoading(true);

    const aiAnswer = await getAIResponse(userQuery, MOCK_PRODUCTS, isInternal);
    
    setMessages(prev => [...prev, { role: 'ai', text: aiAnswer }]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-16rem)] bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden animate-in zoom-in duration-300">
      <div className="p-6 bg-charcoal text-white flex items-center justify-between border-b border-gold/30">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center shadow-lg shadow-gold/20">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h4 className="font-serif font-bold tracking-widest uppercase">Xarrago Assistant</h4>
            <p className="text-[10px] text-gold font-bold tracking-tighter uppercase">AI Powered Support</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-medium px-3 py-1 bg-white/5 rounded-full">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
          <span>OPERATIONAL</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6" ref={scrollRef}>
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[80%] space-x-3 ${m.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                m.role === 'ai' ? 'bg-slate-100' : 'bg-gold'
              }`}>
                {m.role === 'ai' ? <Bot className="w-4 h-4 text-slate-500" /> : <User className="w-4 h-4 text-white" />}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                m.role === 'ai' 
                  ? 'bg-slate-50 text-slate-800 border border-slate-100 rounded-tl-none' 
                  : 'bg-charcoal text-white rounded-tr-none'
              }`}>
                {m.text}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex space-x-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                <Loader2 className="w-4 h-4 text-gold animate-spin" />
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl text-sm italic text-slate-400 rounded-tl-none flex items-center space-x-2">
                <span>Assistant is thinking</span>
                <span className="flex space-x-1">
                  <span className="w-1 h-1 bg-slate-300 rounded-full animate-bounce"></span>
                  <span className="w-1 h-1 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1 h-1 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 border-t border-slate-100 bg-slate-50">
        <div className="mb-4 flex items-center text-[10px] text-slate-400 font-bold uppercase tracking-widest bg-white w-fit px-3 py-1 rounded-full border border-slate-200">
           <Info className="w-3 h-3 mr-1 text-gold" />
           Try: "Check stock for SKU XR-COS-002" or "What is our store address?"
        </div>
        <div className="relative group">
          <input 
            type="text" 
            placeholder="Type your command or question..." 
            className="w-full pl-6 pr-24 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-gold outline-none text-slate-800 placeholder:text-slate-400"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-2 px-6 py-2.5 bg-charcoal text-white rounded-xl font-bold text-sm hover:bg-gold transition-all duration-300 group-hover:shadow-lg disabled:opacity-50"
          >
            <span>Ask</span>
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChatBot;
