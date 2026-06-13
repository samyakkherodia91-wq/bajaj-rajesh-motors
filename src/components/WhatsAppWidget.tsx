import React, { useState, useEffect } from 'react';
import { MessageSquare, ThumbsUp, Send, Smartphone } from 'lucide-react';
import { WHATSAPP_PHONE } from '../data';

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [typedMessage, setTypedMessage] = useState('');
  const [hasNotified, setHasNotified] = useState(false);

  // Auto show a small popup suggestion after 5 seconds to initiate luxury CRM conversion
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
      setHasNotified(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleSendCustomMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const finalMsg = typedMessage.trim() || "Hello Bajaj Rajesh Motors! I am highly interested in discussing test rides and the latest on-road pricing for Vallabhnagar Rajasthan.";
    const url = `https://wa.me/9413849311?text=${encodeURIComponent(finalMsg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
    setTypedMessage('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3.5 font-sans">
      {/* Dynamic Popover Chat Bubble */}
      {isOpen && (
        <div className="w-80 glass-panel rounded-2xl overflow-hidden shadow-2xl shadow-black animate-scale-up font-sans">
          {/* Header styling */}
          <div className="p-4 bg-white/3 border-b border-white/5 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border-2 border-black animate-pulse"></span>
                <div className="bg-white/5 p-1.5 rounded-full text-base font-bold">
                  🏍
                </div>
              </div>
              <div>
                <h4 className="font-black text-xs uppercase tracking-wider text-white">Rajesh Motors</h4>
                <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Online Desk</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/40 hover:text-white font-bold text-xs p-1"
            >
              ✕
            </button>
          </div>

          {/* Quick Body greeting */}
          <div className="p-4 bg-[#050505]/95 space-y-4">
            <div className="p-3 bg-white/3 rounded-xl border border-white/5 text-xs text-white/70 leading-relaxed">
              👋 Namaste! Welcome to <strong>Bajaj Rajesh Motors</strong>, Vallabhnagar. Ask us about seasonal offers, Exchange valuation, and direct on-road bookings. Write your message below!
            </div>

            {/* Quick prefill presets */}
            <div className="flex flex-wrap gap-2 pt-1 text-[9px] uppercase font-bold tracking-wider">
              <button 
                onClick={() => setTypedMessage("Hi, what is the on-road price of the new Pulsar NS400Z in Vallabhnagar?")}
                className="px-2.5 py-1.5 bg-white/5 hover:bg-white/10 text-white/70 rounded-lg border border-white/5 text-left transition"
              >
                Price: NS400Z ⚡
              </button>
              <button 
                onClick={() => setTypedMessage("Please share brochure & down-payment options for Freedom 125 CNG bike.")}
                className="px-2.5 py-1.5 bg-white/5 hover:bg-white/10 text-white/70 rounded-lg border border-white/5 text-left transition"
              >
                CNG Freedom ☘
              </button>
              <button 
                onClick={() => setTypedMessage("I want to schedule a test ride of Pulsar NS200 at Vallabhnagar Near Bypass.")}
                className="px-2.5 py-1.5 bg-white/5 hover:bg-white/10 text-white/70 rounded-lg border border-white/5 text-left transition"
              >
                Book ride 🗓
              </button>
            </div>

            {/* Interactive Message input form */}
            <form onSubmit={handleSendCustomMessage} className="flex gap-2">
              <input 
                type="text"
                value={typedMessage}
                onChange={(e) => setTypedMessage(e.target.value)}
                placeholder="Type your showroom inquiry..."
                className="flex-1 bg-black border border-white/10 rounded-xl px-3 py-2 text-white text-xs focus:border-[#00F5FF]/40 focus:outline-none"
              />
              <button 
                type="submit"
                id="whatsapp-submit-btn"
                className="p-2.5 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-white transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Pulsating Sticky Floating Button Widget */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        id="whatsapp-sticky-bubble"
        className="relative p-4 rounded-full text-white bg-emerald-600 hover:bg-emerald-500 transition-all duration-300 shadow-2xl hover:scale-105 pointer-events-auto cursor-pointer flex items-center justify-center group"
        title="Chat in WhatsApp with Rajesh Motors"
      >
        {/* Glow pulsing ring outer border */}
        <span className="absolute -inset-1 rounded-full border border-emerald-500/80 animate-ping opacity-75"></span>
        <span className="absolute -inset-2 rounded-full border border-emerald-500/20 animate-pulse"></span>
        
        <MessageSquare className="w-6 h-6 text-white group-hover:rotate-12 transition-transform duration-300" />
        
        {/* Total inquiries unread simulation block if not yet dismissed */}
        {!hasNotified && (
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-neon-cyan rounded-full border-2 border-black text-[8px] flex items-center justify-center font-bold text-black font-mono">
            1
          </span>
        )}
      </button>
    </div>
  );
}
