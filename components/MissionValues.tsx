
import React from 'react';

const MissionValues: React.FC = () => {
  const values = [
    {
      label: "Empathy",
      text: "We lead with our hearts, understanding that healing requires emotional support as much as medical attention.",
      icon: "fa-heart"
    },
    {
      label: "Excellence",
      text: "We never settle for average. Our team constantly updates their skills to provide world-class clinical care.",
      icon: "fa-award"
    },
    {
      label: "Integrity",
      text: "Honesty and transparency are the foundations of our relationship with patients and their families.",
      icon: "fa-shield-check"
    },
    {
      label: "Reliability",
      text: "You can count on us 24/7. We are dedicated to being there whenever you need professional medical help.",
      icon: "fa-handshake-angle"
    }
  ];

  return (
    <div className="py-24 container mx-auto px-6">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left Side: Content */}
        <div className="lg:w-1/2 space-y-8">
          <div>
            <h2 className="text-[#004AAD] font-extrabold uppercase tracking-[0.2em] text-sm mb-4">Our Purpose</h2>
            <h3 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              Driven by a Mission to <br />
              <span className="text-emerald-600">Heal and Empower</span>
            </h3>
            <div className="p-8 bg-white rounded-3xl border-l-8 border-[#004AAD] shadow-xl">
              <p className="text-xl text-slate-700 font-bold italic leading-relaxed">
                "To provide accessible, high-quality, and compassionate healthcare services in the comfort of home, empowering patients and families to achieve better health outcomes and an enhanced quality of life."
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 pt-4">
            {values.map((val, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-[#004AAD]">
                  <i className={`fa-solid ${val.icon}`}></i>
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 mb-1">{val.label}</h4>
                  <p className="text-sm text-slate-500 font-medium">{val.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Imagery */}
        <div className="lg:w-1/2 relative">
          <div className="relative z-10 rounded-[50px] overflow-hidden shadow-2xl border-8 border-white group">
            <img 
              src="https://images.pexels.com/photos/7563452/pexels-photo-7563452.jpeg" 
              alt="Medical Team Collaboration" 
              className="w-full h-[600px] object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent flex flex-col justify-end p-10">
              <div className="flex items-center gap-4 text-white">
                <div className="w-16 h-1 bg-emerald-500 rounded-full"></div>
                <span className="text-sm font-black uppercase tracking-widest">Our Global Vision</span>
              </div>
              <p className="text-white text-2xl font-extrabold mt-2">Setting the Gold Standard for Home Health Care in Pakistan.</p>
            </div>
          </div>
          
          {/* Decorative Backdrops */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-50 rounded-full -z-10 blur-3xl opacity-60"></div>
          <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-blue-100 rounded-full -z-10 blur-3xl opacity-60"></div>
        </div>
        
      </div>
    </div>
  );
};

export default MissionValues;
