
import React from 'react';

const services = [
  {
    title: "Home Nursing Care",
    icon: "fa-user-nurse",
    items: [
      "Professional Injections",
      "Surgical Wound Dressing",
      "Vital Signs Monitoring",
      "Post-Op Recovery Support",
      "IV Cannula & Infusion"
    ],
    color: "blue"
  },
  {
    title: "Patient Care",
    icon: "fa-hands-holding-circle",
    items: [
      "Qualified Male/Female Attendants",
      "Daily Living Assistance",
      "Hygiene & Personal Care",
      "Feeding & Medication Help",
      "Mobility & Exercise Support"
    ],
    color: "emerald"
  },
  {
    title: "Medical Equipment",
    icon: "fa-hospital",
    items: [
      "Oxygen Concentrators",
      "Hospital Beds (Manual/Auto)",
      "Wheelchairs & Walkers",
      "Patient Monitors",
      "Nebulizers & Suction Machines"
    ],
    color: "teal"
  }
];

const Services: React.FC = () => {
  return (
    <div className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-2">What We Provide</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-blue-900">Our Professional Services</h3>
          <div className="w-20 h-1.5 bg-emerald-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100 hover:shadow-2xl transition-all group"
            >
              <div className={`w-16 h-16 bg-${service.color}-100 text-${service.color}-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <i className={`fa-solid ${service.icon} text-3xl`}></i>
              </div>
              <h4 className="text-2xl font-bold text-blue-900 mb-6">{service.title}</h4>
              <ul className="space-y-4">
                {service.items.map((item, i) => (
                  <li key={i} className="flex items-center text-slate-600">
                    <i className="fa-solid fa-circle-check text-emerald-500 mr-3 text-sm"></i>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <button className="text-blue-700 font-bold text-sm flex items-center group-hover:translate-x-2 transition-transform">
                  Learn More <i className="fa-solid fa-arrow-right ml-2"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-blue-900 rounded-[2rem] p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h4 className="text-2xl font-bold mb-2">Need a Custom Care Plan?</h4>
            <p className="text-blue-100">Every patient is unique. We design personalized care strategies tailored to your needs.</p>
          </div>
          <a href="#appointment" className="bg-white text-blue-900 px-8 py-4 rounded-full font-bold shadow-lg hover:bg-blue-50 transition-colors whitespace-nowrap">
            Request Custom Quote
          </a>
        </div>
      </div>
    </div>
  );
};

export default Services;
