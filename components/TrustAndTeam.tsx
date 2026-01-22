
import React from 'react';

const nurses = [
  { name: "Sr. Sofia Khan", role: "Head Nurse (ICU Exp)", img: "https://i.pravatar.cc/150?u=sofia" },
  { name: "Sr. Maria Zeb", role: "Post-Op Specialist", img: "https://i.pravatar.cc/150?u=maria" },
  { name: "Br. Ahmed Ali", role: "Critical Care Nurse", img: "https://i.pravatar.cc/150?u=ahmed" },
];

const TrustAndTeam: React.FC = () => {
  return (
    <div className="py-24 container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        
        {/* Section 14: Meet Our Nurses */}
        <div>
          <h2 className="text-[#004AAD] font-extrabold uppercase tracking-[0.2em] text-sm mb-4">Dedicated Professionals</h2>
          <h3 className="text-4xl font-extrabold text-slate-900 mb-8 leading-tight">Meet the Hands of Healing</h3>
          <p className="text-lg text-slate-500 mb-10 leading-relaxed font-medium">
            Our team isn't just staff; they are family. Each member is PMDC registered and goes through a rigorous background check and clinical competency test.
          </p>
          
          <div className="space-y-6">
            {nurses.map((n, i) => (
              <div key={i} className="flex items-center gap-6 p-4 rounded-3xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                <img src={n.img} alt={n.name} className="w-16 h-16 rounded-2xl object-cover shadow-lg" />
                <div>
                  <h4 className="text-xl font-extrabold text-slate-900">{n.name}</h4>
                  <p className="text-[#004AAD] font-bold text-sm">{n.role}</p>
                </div>
                <div className="ml-auto flex gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="text-[10px] font-black uppercase text-slate-400">Available</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 flex items-center gap-6 p-8 bg-blue-50 rounded-[40px] border border-blue-100">
            <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-[#004AAD] shadow-xl text-3xl">
              <i className="fa-solid fa-user-doctor"></i>
            </div>
            {/* Section 15: Doctor on Call */}
            <div>
              <h4 className="text-xl font-extrabold text-slate-900">Doctor on Call (24/7)</h4>
              <p className="text-slate-500 text-sm font-medium">Immediate tele-consultation with our senior physicians for home patients.</p>
              <button className="mt-3 text-[#004AAD] font-black text-xs uppercase tracking-widest hover:translate-x-1 transition-transform">Book Consultation →</button>
            </div>
          </div>
        </div>

        {/* Section 16-18: Training & Certs */}
        <div className="space-y-12">
          <div className="relative rounded-[50px] overflow-hidden group shadow-2xl">
            <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800" alt="Training" className="w-full h-[500px] object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#004AAD]/90 via-[#004AAD]/40 to-transparent p-12 flex flex-col justify-end">
              <h4 className="text-white text-3xl font-extrabold mb-4">Staff Training Center</h4>
              <p className="text-blue-100 text-lg font-medium leading-relaxed">
                We maintain a state-of-the-art simulation lab in Islamabad to keep our nurses updated on the latest medical protocols.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="p-8 bg-slate-50 rounded-[40px] text-center border border-slate-100 hover:border-[#004AAD]/20 transition-all">
              <i className="fa-solid fa-award text-4xl text-[#004AAD] mb-4"></i>
              <h5 className="font-extrabold text-slate-900 mb-2">Certification</h5>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">ISO 9001:2015</p>
            </div>
            <div className="p-8 bg-slate-50 rounded-[40px] text-center border border-slate-100 hover:border-[#004AAD]/20 transition-all">
              <i className="fa-solid fa-building-circle-check text-4xl text-emerald-500 mb-4"></i>
              <h5 className="font-extrabold text-slate-900 mb-2">Registration</h5>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">PMDC Registered</p>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default TrustAndTeam;
