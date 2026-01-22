
import React from 'react';

const MobileStickyCTA: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[110] md:hidden p-4 bg-gradient-to-t from-white via-white/80 to-transparent flex flex-col items-center">
      <div className="flex gap-3 w-full max-w-sm">
        <a 
          href="tel:03058863885"
          className="flex-[3] bg-[#004AAD] hover:bg-blue-800 text-white py-4 rounded-[50px] flex items-center justify-center gap-3 font-bold shadow-[0_10px_30px_rgba(0,74,173,0.4)] active:scale-95 transition-all"
        >
          <i className="fa-solid fa-phone-volume animate-pulse"></i>
          EMERGENCY CALL
        </a>
        <a 
          href="https://wa.me/923058863885"
          className="flex-1 bg-emerald-500 text-white rounded-[50px] flex items-center justify-center text-2xl shadow-[0_10px_30px_rgba(16,185,129,0.3)] active:scale-95 transition-all"
          aria-label="WhatsApp Us"
        >
          <i className="fa-brands fa-whatsapp"></i>
        </a>
      </div>
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-2">24/7 Professional Assistance</p>
    </div>
  );
};

export default MobileStickyCTA;
