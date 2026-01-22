
import React from 'react';

const MegaFooter: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12 border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Column 1: Brand */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#004AAD] rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-xl">
                A
              </div>
              <div>
                <h1 className="font-extrabold text-xl leading-none text-white tracking-tight">
                  AM&HC
                </h1>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400">Nursing Care</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              Islamabad's premier home health care provider. Dedicated to bringing professional healing, clinical excellence, and heartfelt compassion to your doorstep.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com/AMHCNursingCare" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-[#004AAD] hover:text-white hover:border-[#004AAD] transition-all">
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a href="https://wa.me/923058863885" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all">
                <i className="fa-brands fa-whatsapp"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-[#004AAD] hover:text-white hover:border-[#004AAD] transition-all">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-[#004AAD] hover:text-white hover:border-[#004AAD] transition-all">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          {/* Column 2: Main Services */}
          <div>
            <h4 className="text-lg font-extrabold mb-8 relative inline-block">
              Main Services
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-[#004AAD] rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li><a href="#services" className="hover:text-white transition-colors">Home Nursing Care</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Elderly Patient Care</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Post-Op Recovery</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Wound & Injury Care</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Physiotherapy at Home</a></li>
            </ul>
          </div>

          {/* Column 3: Medical Equipment */}
          <div>
            <h4 className="text-lg font-extrabold mb-8 relative inline-block">
              Equipment Rental
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-[#004AAD] rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li><a href="#equipment" className="hover:text-white transition-colors">Oxygen Concentrators</a></li>
              <li><a href="#equipment" className="hover:text-white transition-colors">Hospital Beds</a></li>
              <li><a href="#equipment" className="hover:text-white transition-colors">Patient Monitors</a></li>
              <li><a href="#equipment" className="hover:text-white transition-colors">Nebulizers & Suction</a></li>
              <li><a href="#equipment" className="hover:text-white transition-colors">Portable Ventilators</a></li>
            </ul>
          </div>

          {/* Column 4: Reach Us */}
          <div>
            <h4 className="text-lg font-extrabold mb-8 relative inline-block">
              Direct Support
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-[#004AAD] rounded-full"></span>
            </h4>
            <div className="space-y-6">
              <a href="tel:03058863885" className="flex gap-4 group">
                <i className="fa-solid fa-phone text-[#004AAD] mt-1 group-hover:scale-110 transition-transform"></i>
                <div>
                  <p className="text-xs font-black uppercase text-slate-500 mb-1">Emergency Call</p>
                  <p className="font-bold text-white group-hover:text-[#004AAD] transition-colors">0305 8863885</p>
                </div>
              </a>
              <div className="flex gap-4">
                <i className="fa-solid fa-location-dot text-[#004AAD] mt-1"></i>
                <div>
                  <p className="text-xs font-black uppercase text-slate-500 mb-1">Our Location</p>
                  <p className="font-bold text-white">G-9 Markaz, Islamabad</p>
                </div>
              </div>
              <a href="https://wa.me/923058863885" target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-800 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-emerald-600 transition-all">
                <span className="text-xs font-black uppercase tracking-widest">Chat on WhatsApp</span>
                <i className="fa-brands fa-whatsapp text-xl"></i>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm font-medium">
            © {new Date().getFullYear()} AM&HC Nursing & Home Health Care. Built with Excellence.
          </p>
          <div className="flex gap-8 text-xs font-black uppercase tracking-widest text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default MegaFooter;
