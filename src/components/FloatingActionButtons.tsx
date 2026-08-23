import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { COMPANY_DETAILS, buildQuickWhatsApp } from '../data/businessData';

export const FloatingActionButtons: React.FC = () => {
  return (
    <aside aria-label="Quick contact shortcuts" className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2.5 pointer-events-auto">
      
      {/* 💬 WhatsApp Fixed Button */}
      <a
        id="floating-whatsapp-btn"
        href={buildQuickWhatsApp()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with CoolGlows on WhatsApp"
        className="group flex items-center gap-2 px-4 py-3 sm:px-5 sm:py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-xl hover:shadow-2xl shadow-emerald-950/30 transition-all hover:scale-105 border-2 border-white/80 focus:outline-hidden focus:ring-4 focus:ring-emerald-400"
      >
        <div className="relative">
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-emerald-600" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-300 rounded-full animate-ping"></span>
        </div>
        <span className="font-heading font-extrabold text-xs sm:text-sm tracking-wide">
          💬 WhatsApp
        </span>
      </a>

      {/* 📞 Call Now Fixed Button */}
      <a
        id="floating-call-btn"
        href={`tel:${COMPANY_DETAILS.phoneRaw}`}
        aria-label="Call CoolGlows at +91 7863936813"
        className="group flex items-center gap-2 px-4 py-3 sm:px-5 sm:py-3.5 bg-sky-600 hover:bg-sky-500 text-white rounded-full shadow-xl hover:shadow-2xl shadow-sky-950/30 transition-all hover:scale-105 border-2 border-white/80 focus:outline-hidden focus:ring-4 focus:ring-sky-400"
      >
        <Phone className="w-5 h-5 sm:w-6 sm:h-6 fill-white" />
        <span className="font-heading font-extrabold text-xs sm:text-sm tracking-wide">
          📞 Call Now
        </span>
      </a>

    </aside>
  );
};
