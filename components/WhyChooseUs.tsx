
import React from 'react';

const WhyChooseUs: React.FC = () => {
  const benefits = [
    {
      title: "24/7 Service",
      description: "Hum din raat hospital-standard care mohayya karte hain, taake aapko har waqt sukoon mil sakay.",
      icon: "fa-clock-rotate-left",
      color: "blue"
    },
    {
      title: "Expert Team",
      description: "Hamare paas trained nursing aur paramedical staff hai jo sensitive care mein mahir hain.",
      icon: "fa-user-graduate",
      color: "emerald"
    },
    {
      title: "Medical Equipment",
      description: "Hum medical equipment (hospital beds, oxygen) rent aur sale par poore Islamabad mein dete hain.",
      icon: "fa-hospital",
      color: "teal"
    },
    {
      title: "Location Hub",
      description: "Hum Islamabad, G-9 Markaz mein waqai hain aur poore shehar mein services faraham karte hain.",
      icon: "fa-location-dot",
      color: "rose"
    }
  ];

  return (
    <div className="py-24 container mx-auto px-6 overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center gap-20">
        
        {/* Left Column: Image & Visual Impact */}
        <div className="lg:w-1/2 relative">
          <div className="relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=800" 
              alt="Care Specialist" 
              className="rounded-[40px] shadow-2xl border-[12px] border-white transform -rotate-2 hover:rotate-0 transition-all duration-500"
            />
            
            {/* Experience Badge */}
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[30px] shadow-2xl border border-slate-100 animate-bounce-slow">
              <p className="text-4xl font-black text-[#004AAD] mb-1">10+</p>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Years of Service</p>
            </div>
          </div>
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-blue-50/50 rounded-full -z-10 blur-3xl"></div>
        </div>

        {/* Right Column: Benefits Content */}
        <div className="lg:w-1/2">
          <h2 className="text-[#004AAD] font-extrabold uppercase tracking-[0.2em] text-sm mb-4">About Our Center</h2>
          <h3 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">
            AM&HC Nursing Care & <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#004AAD] to-teal-500">Home Health Care</span>
          </h3>
          <p className="text-lg text-slate-500 mb-12 font-medium leading-relaxed">
            Hum Islamabad mein 24/7 hospital medical aur nursing services provide karte hain. Hamara maqsad mareezon ko unke ghar ke sukoon mein behtareen paramedical aur health care dena hai.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-8">
            {benefits.map((benefit, idx) => (
              <div 
                key={idx} 
                className="group p-6 rounded-3xl bg-white border border-slate-100 hover:border-[#004AAD]/20 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#004AAD] transition-all duration-300">
                  <i className={`fa-solid ${benefit.icon} text-2xl text-[#004AAD] group-hover:text-white`}></i>
                </div>
                <h4 className="text-xl font-extrabold text-slate-900 mb-3">{benefit.title}</h4>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default WhyChooseUs;