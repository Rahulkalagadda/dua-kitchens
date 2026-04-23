"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";

export default function FloatingActions() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Welcome to Dua Kitchens. I am your AI Concierge. How may I assist you with your bespoke kitchen design today?", isBot: true }
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    const newMessages = [...messages, { id: Date.now(), text: inputValue, isBot: false }];
    setMessages(newMessages);
    setInputValue("");

    // Simulate bot response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        text: "Thank you for your inquiry. A senior design consultant will review your request and contact you shortly. In the meantime, please feel free to explore our portfolio.", 
        isBot: true 
      }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50 flex flex-col items-end gap-4 pointer-events-none">
      
      {/* Chat Window */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="w-[calc(100vw-2rem)] sm:w-[400px] h-[55vh] min-h-[350px] max-h-[500px] bg-[#121212] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden origin-bottom-right pointer-events-auto"
          >
            {/* Header */}
            <div className="bg-[#1A1A1A] border-b border-white/5 p-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#C8A24A]/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[#C8A24A] text-sm">smart_toy</span>
                </div>
                <div>
                  <h4 className="font-label-sm text-white uppercase tracking-widest text-[10px]">Dua Concierge</h4>
                  <p className="text-[10px] text-[#C8A24A]">Typically replies instantly</p>
                </div>
              </div>
              <button 
                onClick={() => setIsChatOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-white/5 flex items-center justify-center transition-colors text-zinc-400 hover:text-white"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>
            
            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4 no-scrollbar bg-surface-container-lowest">
              {messages.map((msg) => (
                <div key={msg.id} className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed ${msg.isBot ? 'bg-[#1A1A1A] border border-white/5 text-zinc-300 self-start rounded-tl-sm' : 'bg-[#C8A24A] text-black self-end rounded-tr-sm font-medium'}`}>
                  {msg.text}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
            
            {/* Input Area */}
            <form onSubmit={handleSendMessage} className="p-4 bg-[#1A1A1A] border-t border-white/5 flex gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 bg-black/50 border border-white/10 rounded-full px-5 py-3 text-sm text-white focus:outline-none focus:border-[#C8A24A]/50 transition-colors placeholder:text-zinc-600 min-w-0"
              />
              <button 
                type="submit"
                disabled={!inputValue.trim()}
                className="w-[48px] h-[48px] shrink-0 bg-[#C8A24A] text-black rounded-full flex items-center justify-center hover:bg-white transition-colors disabled:opacity-50 disabled:hover:bg-[#C8A24A]"
              >
                <span className="material-symbols-outlined text-sm">send</span>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-4 items-end pointer-events-auto w-full">
        {/* AI Chatbot Button */}
        <div className="relative group flex items-center justify-end w-max ml-auto">
          <div className="absolute right-full mr-4 px-3 py-1.5 bg-[#1A1A1A] border border-white/10 rounded text-[10px] font-bold uppercase tracking-widest text-[#C8A24A] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap hidden md:block">
            AI Assistant
          </div>
          <motion.button 
            onClick={() => setIsChatOpen(!isChatOpen)}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`w-14 h-14 bg-[#1A1A1A] border border-white/20 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.5)] transition-colors ${isChatOpen ? 'border-[#C8A24A] bg-[#C8A24A]/10 text-[#C8A24A]' : 'hover:border-[#C8A24A] text-[#C8A24A]'}`}
          >
            <span className="material-symbols-outlined text-inherit">
              {isChatOpen ? 'close' : 'smart_toy'}
            </span>
          </motion.button>
        </div>
        
        {/* WhatsApp Button */}
        <div className="relative group flex items-center justify-end w-max ml-auto">
          <div className="absolute right-full mr-4 px-3 py-1.5 bg-[#25D366] rounded text-[10px] font-bold uppercase tracking-widest text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-lg hidden md:block">
            Chat on WhatsApp
          </div>
          <motion.a 
            href="https://wa.me/918520938870"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(37,211,102,0.3)] hover:bg-[#1ebd57] transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 ml-[1px] mt-[1px]">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </motion.a>
        </div>
      </div>
    </div>
  );
}
