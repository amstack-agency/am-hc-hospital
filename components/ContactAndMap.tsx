
import React from 'react';

const ContactAndMap: React.FC = () => {
  return (
    <div className="py-24 container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16">
        
        {/* Section 24: Appointment Form */}
        <div id="appointment" className="bg-white p-10 lg:p-14 rounded-[50px] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] border border-slate-100">
          <h2 className="text-[#004AAD] font-extrabold uppercase tracking-[0.2em] text-sm mb-4">Start Your Healing</h2>
          <h3 className="text-4xl font-extrabold text-slate-900 mb-10 leading-tight">Request an Assessment</h3>
          
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-black uppercase text-slate-400 mb-2 tracking-widest">Patient Name</label>
                <input type="text" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#004AAD] outline-none font-bold" placeholder="Full Name" />
              </div>
              <div>
                <label className="block text-xs font-black uppercase text-slate-400 mb-2 tracking-widest">Mobile Number</label>
                <input type="tel" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#004AAD] outline-none font-bold" placeholder="03XX-XXXXXXX" />
              </div>
            </div>
            
            <div>
              <label className="block text-xs font-black uppercase text-slate-400 mb-2 tracking-widest">Required Service</label>
              <select className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#004AAD] outline-none font-bold appearance-none">
                <option>Nursing Care (24/7)</option>
                <option>Patient Attendant</option>
                <option>Elderly Support</option>
                <option>Equipment Rental</option>
              </select>
            </div>
            
            <div>
              <label className="block text-xs font-black uppercase text-slate-400 mb-2 tracking-widest">Brief Message</label>
              <textarea rows={4} className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#004AAD] outline-none font-bold" placeholder="How can we help your family?"></textarea>
            </div>
            
            <button className="w-full bg-[#004AAD] text-white py-5 rounded-[50px] font-bold text-xl btn-glow transition-all hover:scale-[1.02] active:scale-[0.98]">
              Send Request Now
            </button>
          </form>
        </div>

        {/* Section 25: Map & Footage */}
        <div className="flex flex-col gap-10">
          <div className="h-[400px] rounded-[50px] overflow-hidden shadow-2xl relative border-8 border-white group">
            {/* Real Map Integration Link: G-9 Markaz, Islamabad */}
            <div className="absolute inset-0 bg-slate-200">
               <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover opacity-50" alt="location" />
               <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <div className="w-20 h-20 bg-white rounded-full shadow-2xl flex items-center justify-center text-red-500 text-3xl mb-4 animate-bounce">
                   <i className="fa-solid fa-location-dot"></i>
                 </div>
                 <h4 className="bg-white px-6 py-2 rounded-full font-extrabold text-slate-800 shadow-xl">G-9 Markaz, Islamabad</h4>
               </div>
            </div>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[80%] bg-white text-slate-800 py-4 rounded-full shadow-2xl flex items-center justify-center gap-3 font-bold hover:bg-[#004AAD] hover:text-white transition-all cursor-pointer"
            >
              <i className="fa-solid fa-directions"></i> Get Directions
            </a>
          </div>
          
          {/* Section 26: Newsletter */}
          <div className="bg-[#004AAD] rounded-[40px] p-10 text-white relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="text-2xl font-extrabold mb-4">Subscribe to Health Alerts</h4>
              <p className="text-blue-100 text-sm font-medium mb-6">Receive expert home-care tips and emergency health alerts directly to your inbox.</p>
              <div className="flex gap-2 p-2 bg-white/10 rounded-full border border-white/20">
                <input type="email" placeholder="Email Address" className="bg-transparent border-none outline-none px-4 flex-grow text-white placeholder-blue-200 font-bold" />
                <button className="bg-white text-[#004AAD] px-6 py-3 rounded-full font-extrabold text-xs uppercase tracking-widest hover:bg-blue-50 transition-colors">Join</button>
              </div>
            </div>
            {/* Visual Sparkle */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-[80px]"></div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default ContactAndMap;
