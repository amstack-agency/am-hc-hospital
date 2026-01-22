
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info Side */}
          <div>
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-2">Contact Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-blue-900 mb-8">Reach Out for Professional Assistance</h3>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <i className="fa-solid fa-location-dot text-2xl"></i>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-blue-900 mb-1">Our Location</h4>
                  <p className="text-slate-600">G-9 Markaz, Islamabad, Pakistan</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <i className="fa-solid fa-phone-volume text-2xl"></i>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-blue-900 mb-1">Phone Numbers</h4>
                  <p className="text-slate-600">0305-8863885</p>
                  <p className="text-slate-600">0308-5130964</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-teal-100 text-teal-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <i className="fa-solid fa-envelope text-2xl"></i>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-blue-900 mb-1">Email Us</h4>
                  <p className="text-slate-600">info@amhc-care.com</p>
                  <p className="text-slate-600">support@amhc-care.com</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <h5 className="font-bold text-blue-900 mb-2">Emergency Service Area</h5>
              <p className="text-sm text-slate-600">
                We primarily serve Islamabad (G-Series, F-Series, E-Series, Bahria, DHA) and Rawalpindi. Emergency response time varies by location.
              </p>
            </div>
          </div>

          {/* Map Side */}
          <div className="h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-slate-100 relative group">
            {/* Real Map Integration Placeholder - Normally would use iframe or library */}
            <div className="absolute inset-0 bg-slate-200 flex flex-col items-center justify-center">
               <i className="fa-solid fa-map-location-dot text-6xl text-slate-400 mb-4"></i>
               <p className="text-slate-500 font-medium">G-9 Markaz, Islamabad</p>
               <p className="text-xs text-slate-400 mt-2">Interactive Map Loading...</p>
               {/* Just for visuals: */}
               <img 
                 src="https://picsum.photos/seed/map/1000/1000?grayscale" 
                 className="absolute inset-0 w-full h-full object-cover opacity-20" 
                 alt="map"
               />
               <div className="z-10 bg-white p-4 rounded-xl shadow-lg border-2 border-blue-500 flex items-center gap-2">
                 <div className="w-4 h-4 bg-red-500 rounded-full animate-ping"></div>
                 <span className="font-bold text-slate-800">Our Hub is Here</span>
               </div>
            </div>
            {/* CTA Overlay for Map */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] bg-blue-700 text-white p-4 rounded-xl shadow-xl flex items-center justify-between z-20 group-hover:scale-105 transition-transform cursor-pointer">
              <span className="font-bold">Open in Google Maps</span>
              <i className="fa-solid fa-up-right-from-square"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
