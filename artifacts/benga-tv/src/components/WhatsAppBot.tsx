import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';
import imgAvatar from "@assets/Screenshot_20260514_113930_Instagram_1778770239053.jpg";

export function WhatsAppBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) setShowTooltip(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, [isOpen]);

  const handleOpen = () => {
    setIsOpen(true);
    setShowTooltip(false);
  };

  const WHATSAPP_URL = "https://wa.me/5519999823239";
  
  const quickReplies = [
    "Quero fazer um Remap",
    "Difusor Golf GTI",
    "Stage 3 / Turbo",
    "Catback / Escapamento",
    "Outros serviços",
    "Localização / Endereço"
  ];

  const handleQuickReply = (text: string) => {
    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="mb-4 bg-white text-black px-4 py-2 rounded-2xl shadow-xl font-medium text-sm border-l-4 border-green-500 relative"
          >
            <button 
              onClick={() => setShowTooltip(false)}
              className="absolute -top-2 -right-2 bg-gray-200 rounded-full p-1 text-gray-500 hover:text-black"
            >
              <X className="w-3 h-3" />
            </button>
            Olá! Como podemos te ajudar?
            <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white transform rotate-45 border-r border-b border-transparent"></div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 w-80 bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="bg-zinc-800 p-4 flex items-center justify-between border-b border-zinc-700">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img src={imgAvatar} alt="Benga TV Bot" className="w-10 h-10 rounded-full object-cover border-2 border-green-500" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-zinc-800 rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-sm">Benga TV Bot</h3>
                  <p className="text-xs text-green-400">Online agora</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-4 bg-zinc-900 h-64 overflow-y-auto flex flex-col gap-3">
              <div className="bg-zinc-800 p-3 rounded-2xl rounded-tl-sm text-sm text-zinc-200 self-start max-w-[85%]">
                Salve! Bem-vindo à Loja Benga TV. No que podemos transformar seu carro hoje? 🔥
              </div>
              
              <div className="flex flex-col gap-2 mt-2">
                {quickReplies.map((reply, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickReply(reply)}
                    className="text-left bg-zinc-800 hover:bg-primary/20 hover:text-primary transition-colors border border-zinc-700 hover:border-primary p-2 rounded-xl text-sm text-zinc-300 font-medium flex items-center justify-between"
                  >
                    {reply}
                    <Send className="w-3 h-3 opacity-50" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleOpen}
        className={`w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-colors relative z-50 ${!isOpen ? 'animate-pulse' : ''}`}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </motion.button>
    </div>
  );
}
