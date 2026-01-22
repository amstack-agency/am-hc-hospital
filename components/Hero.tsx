
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-gradient-to-br from-white via-blue-50/20 to-white">
      {/* Abstract Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#004AAD]/5 -skew-x-12 translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 px-6 py-2 bg-blue-100/50 border border-blue-200 rounded-full text-[#004AAD] font-bold text-xs uppercase tracking-[0.2em]">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-500"></span>
              </span>
              24/7 Home Health Care Hub
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
              Clinical Excellence <br />
              <span className="text-[#004AAD]">At Your Home.</span>
            </h1>
            
            <p className="text-xl text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              We provide professional nursing and comprehensive medical care services in Islamabad. Hospital-standard expertise delivered with heartfelt compassion.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5 pt-4">
              <a 
                href="#contact" 
                className="w-full sm:w-auto px-12 py-5 bg-[#004AAD] text-white rounded-full font-bold text-lg btn-glow"
              >
                Book Care Now
              </a>
              
              <button className="flex items-center gap-3 text-slate-600 font-bold text-lg hover:text-[#004AAD] group px-6 py-4 rounded-full hover:bg-white/50 transition-all">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border border-blue-50 group-hover:scale-110 transition-transform">
                  <i className="fa-solid fa-play ml-1 text-[#004AAD]"></i>
                </div>
                Learn Process
              </button>
            </div>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 pt-8">
              {[
                { label: 'ISO Certified', icon: 'shield-halved' },
                { label: 'PMDC Qualified', icon: 'award' },
                { label: 'Licensed Team', icon: 'id-card' }
              ].map(badge => (
                <div key={badge.label} className="flex items-center gap-2 opacity-60">
                  <i className={`fa-solid fa-${badge.icon} text-slate-400`}></i>
                  <span className="font-bold text-slate-500 text-[10px] uppercase tracking-widest">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Visuals */}
          <div className="relative lg:block">
            <div className="relative z-10 rounded-[60px] overflow-hidden shadow-3xl border-[15px] border-white/50 group">
              <img 
                src="https://images.pexels.com/photos/668298/pexels-photo-668298.jpeg" 
                alt="Nurse Care" 
                className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#004AAD]/40 to-transparent"></div>
              
              <div className="absolute bottom-8 left-8 right-8 glass-morphism p-6 rounded-[30px] border border-white/40 flex items-center justify-between">
                <div>
                  <div className="flex -space-x-3 mb-2">
                    {[1,2,3,4].map(i => (
                      <img key={i} src={`https://i.pravatar.cc/100?img=${i+20}`} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" alt="user" />
                    ))}
                  </div>
                  <p className="text-slate-900 text-[11px] font-extrabold uppercase tracking-widest">Trusted by 2k+ Patients</p>
                </div>
                <div className="text-right">
                  <div className="flex text-yellow-500 text-xs mb-1">
                    {[1,2,3,4,5].map(i => <i key={i} className="fa-solid fa-star"></i>)}
                  </div>
                  <p className="text-[10px] font-black text-slate-400 uppercase">Top Rated Agency</p>
                </div>
              </div>
            </div>
            
            {/* Pulsing Floating Badge */}
            <div className="absolute -top-6 -right-6 w-36 h-36 bg-white shadow-2xl rounded-full p-4 flex flex-col items-center justify-center text-center animate-bounce-slow">
              <i className="fa-solid fa-heart-pulse text-[#004AAD] text-3xl mb-1"></i>
              <p className="text-[10px] font-black uppercase text-slate-400 leading-tight">Emergency Support</p>
              <p className="text-lg font-bold text-[#004AAD]">24/7</p>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Hero;
