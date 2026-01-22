
import React from 'react';

const products = [
  { name: "Oxygen Concentrator", model: "5L/10L Grade", img: "https://images.unsplash.com/photo-1585960410426-86a4b41a34f3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8b3h5Z2VuJTIwdGFua3xlbnwwfHwwfHx8MA%3D%3D", price: "Rent/Sale" },
  { name: "Hospital Bed", model: "Full Electric 5-Func", img: "https://plus.unsplash.com/premium_photo-1681995326134-cdc947934015?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGhvc3BpdGFsfGVufDB8fDB8fHww", price: "Monthly Rent" },
  { name: "Cardiac Monitor", model: "Multi-Para 12.1\"", img: "https://images.unsplash.com/photo-1513224502586-d1e602410265?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Q2FyZGlhYyUyME1vbml0b3J8ZW58MHx8MHx8fDA%3D", price: "Sale Only" },
  { name: "Wheelchair", model: "Foldable Lightweight", img: "https://images.unsplash.com/photo-1619618691037-751d1e6c9ad1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2hlZWwlMjBjaGFpcnxlbnwwfHwwfHx8MA%3D%3D", price: "Rent/Sale" }
];

const MedicalEquipment: React.FC = () => {
  return (
    <div className="py-24 bg-white container mx-auto px-6">
      <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-2xl">
          <h2 className="text-[#004AAD] font-extrabold uppercase tracking-[0.2em] text-sm mb-2">Hospital at Home</h2>
          <h3 className="text-4xl font-extrabold text-slate-900 leading-tight">Medical Equipment for Rent & Sale</h3>
          <p className="text-slate-500 mt-4 font-medium">We provide high-quality, sanitized medical equipment with free home delivery in Islamabad G-Series and F-Series.</p>
        </div>
        <a href="#appointment" className="px-8 py-4 border-2 border-[#004AAD] text-[#004AAD] rounded-[50px] font-bold hover:bg-blue-50 transition-all whitespace-nowrap">
          Browse Full Catalog
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((p, i) => (
          <div key={i} className="group cursor-pointer">
            <div className="aspect-square bg-slate-100 rounded-[30px] overflow-hidden mb-6 relative shadow-inner">
              <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase text-[#004AAD] border border-blue-100">
                {p.price}
              </div>
            </div>
            <h4 className="text-lg font-extrabold text-slate-900 group-hover:text-[#004AAD] transition-colors">{p.name}</h4>
            <p className="text-sm font-bold text-slate-400">{p.model}</p>
          </div>
        ))}
      </div>

      {/* Section 13: Rent/Sale CTA Banner */}
      <div className="mt-16 bg-emerald-50 rounded-[30px] p-8 flex flex-col md:flex-row items-center justify-between border border-emerald-100 gap-6">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-emerald-600 shadow-lg text-3xl">
            <i className="fa-solid fa-truck-fast"></i>
          </div>
          <div>
            <h4 className="text-xl font-extrabold text-slate-800">Fast Delivery & Setup</h4>
            <p className="text-slate-500 font-medium text-sm">Free installation and orientation by our technical team.</p>
          </div>
        </div>
        <button className="px-10 py-4 bg-emerald-600 text-white rounded-[50px] font-bold btn-glow hover:bg-emerald-700 transition-all">
          Order Equipment
        </button>
      </div>
    </div>
  );
};

export default MedicalEquipment;
