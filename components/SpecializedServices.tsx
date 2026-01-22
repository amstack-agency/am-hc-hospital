
import React from 'react';

const services = [
  {
    id: "nursing",
    title: "Home Nursing Care",
    icon: "fa-user-nurse",
    desc: "Critical and daily nursing interventions delivered by PMDC registered professionals.",
    features: ["Drip & IV Infusions", "Surgical Dressing", "Injections & Meds", "Vital Monitoring"],
    color: "blue"
  },
  {
    id: "attendant",
    title: "Patient Attendant",
    icon: "fa-hands-holding-circle",
    desc: "Qualified male/female attendants for non-medical daily support and companionship.",
    features: ["Personal Hygiene", "Feeding & Diet", "Mobility Help", "Companionship"],
    color: "emerald"
  },
  {
    id: "elderly",
    title: "Elderly Care",
    icon: "fa-heart-circle-check",
    desc: "Sensitive senior care focusing on comfort, respect, and specialized medical needs.",
    features: ["Dementia Support", "Exercise Routines", "Chronic Monitoring", "Sleep Assistance"],
    color: "teal"
  },
  {
    id: "recovery",
    title: "Post-Op Recovery",
    icon: "fa-kit-medical",
    desc: "Speed up healing after surgery with our dedicated post-operative care plans.",
    features: ["Wound Care", "Pain Management", "Physical Therapy", "Drainage Mgmt"],
    color: "indigo"
  },
  {
    id: "wound",
    title: "Complex Wound Care",
    icon: "fa-bandage",
    desc: "Specialized treatment for diabetic ulcers, bedsores, and deep surgical wounds.",
    features: ["Diabetic Ulcers", "Bedsore Mgmt", "Vacuum Dressing", "Infection Control"],
    color: "rose"
  }
];

const SpecializedServices: React.FC = () => {
  return (
    <div className="py-24 container mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
        <h2 className="text-[#004AAD] font-extrabold uppercase tracking-[0.2em] text-sm">Precision Care</h2>
        <h3 className="text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">Our Specialized Services</h3>
        <p className="text-lg text-slate-500 font-medium">We offer a wide spectrum of health services tailored to provide healing at home.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((s, idx) => (
          <div 
            key={s.id} 
            className={`service-card bg-white p-10 rounded-[40px] shadow-xl border border-slate-100 hover:border-[#004AAD]/20 transition-all group relative overflow-hidden flex flex-col`}
          >
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform bg-blue-50 text-[#004AAD]`}>
              <i className={`fa-solid ${s.icon} text-3xl service-icon transition-colors`}></i>
            </div>
            
            <h4 className="text-2xl font-extrabold text-slate-900 mb-4">{s.title}</h4>
            <p className="text-slate-500 mb-8 leading-relaxed font-medium flex-grow">{s.desc}</p>
            
            <ul className="space-y-3 mb-8">
              {s.features.map(f => (
                <li key={f} className="flex items-center gap-3 text-sm font-bold text-slate-700">
                  <div className="w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-[10px]">
                    <i className="fa-solid fa-check"></i>
                  </div>
                  {f}
                </li>
              ))}
            </ul>
            
            <a href="#appointment" className="mt-auto inline-flex items-center gap-2 text-[#004AAD] font-extrabold text-sm uppercase tracking-widest group-hover:translate-x-2 transition-transform">
              Explore More <i className="fa-solid fa-chevron-right text-[10px]"></i>
            </a>
            
            {/* Background Decoration */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-50 rounded-full opacity-30 blur-2xl group-hover:bg-[#004AAD]/10 transition-colors"></div>
          </div>
        ))}
      </div>
      
      {/* Recovery Stories Section (Internal Section 21) Preview */}
      <div className="mt-20 p-10 lg:p-16 rounded-[40px] bg-[#004AAD] text-white flex flex-col lg:flex-row items-center gap-12 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="lg:w-1/2 z-10">
          <div className="flex text-yellow-400 mb-4 text-xs tracking-[0.2em] font-black uppercase">
            <i className="fa-solid fa-star"></i> Real Story
          </div>
          <h4 className="text-3xl font-extrabold mb-6 leading-tight">Patient Recovery Story: "Walking Again"</h4>
          <p className="text-blue-100 text-lg mb-8 italic">
            "Mr. Hashmi was bedridden for 3 months after a stroke. With 24/7 AM&HC Nursing and targeted physiotherapy, he walked independently last week. This is why we do what we do."
          </p>
          <button className="px-8 py-4 bg-white text-[#004AAD] rounded-[50px] font-bold shadow-xl hover:scale-105 transition-all">View All Cases</button>
        </div>
        <div className="lg:w-1/2 z-10">
           <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
             <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800" alt="Recovery" className="w-full h-64 object-cover" />
             <div className="absolute inset-0 bg-blue-900/40 flex items-center justify-center">
               <button className="w-16 h-16 bg-white text-[#004AAD] rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform">
                 <i className="fa-solid fa-play ml-1"></i>
               </button>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SpecializedServices;
