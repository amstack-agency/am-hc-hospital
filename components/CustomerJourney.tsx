
import React, { useState } from 'react';

const faqs = [
  { q: "What are your operating hours in Islamabad?", a: "We operate 24 hours a day, 7 days a week, including public holidays." },
  { q: "Do you provide female attendants for elderly ladies?", a: "Yes, we have a large team of qualified female nurses and attendants." },
  { q: "How quickly can you start the service?", a: "Typically within 2-4 hours of confirmation for areas within Islamabad." },
  { q: "Are your nurses registered?", a: "Every single nurse on our team is PMDC/PNC registered with verified experience." }
];

const CustomerJourney: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <div className="py-24 container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-20">
        
        {/* Section 19: Testimonials */}
        <div>
          <div className="mb-12">
            <h2 className="text-[#004AAD] font-extrabold uppercase tracking-[0.2em] text-sm mb-2">Voices of Trust</h2>
            <h3 className="text-4xl font-extrabold text-slate-900">What Our Families Say</h3>
          </div>
          
          <div className="bg-white p-10 rounded-[40px] shadow-2xl relative border border-slate-100">
            <i className="fa-solid fa-quote-left text-6xl text-blue-50 absolute top-10 right-10 -z-10"></i>
            <div className="flex text-yellow-400 gap-1 mb-6">
              {[1,2,3,4,5].map(i => <i key={i} className="fa-solid fa-star"></i>)}
            </div>
            <p className="text-xl text-slate-700 font-medium italic mb-8 leading-relaxed">
              "AM&HC Nursing Care was a godsend during my mother's post-surgical phase. Their nurse was so gentle and professional that my mother felt at ease instantly. The 24/7 support made a world of difference."
            </p>
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-slate-200 rounded-full overflow-hidden">
                <img src="https://i.pravatar.cc/100?img=50" alt="Client" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 text-lg">Dr. Zeeshan Haider</h4>
                <p className="text-slate-400 text-sm font-bold">Consultant, Islamabad</p>
              </div>
            </div>
          </div>
          
          {/* Section 22: Google Reviews */}
          <div className="mt-10 flex items-center justify-between p-6 bg-white rounded-[30px] shadow-lg border border-slate-100">
            <div className="flex items-center gap-4">
              <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_\logo.svg" className="w-8 h-8" alt="google" />
              <div>
                <p className="font-extrabold text-slate-800">4.9/5 Average</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Based on 120+ Reviews</p>
              </div>
            </div>
            <a href="#" className="text-[#004AAD] font-black text-xs uppercase tracking-widest">Verify Reviews</a>
          </div>
        </div>

        {/* Section 20: FAQ Accordion */}
        <div>
          <div className="mb-12">
            <h2 className="text-emerald-600 font-extrabold uppercase tracking-[0.2em] text-sm mb-2">Get Answers</h2>
            <h3 className="text-4xl font-extrabold text-slate-900">Common Questions</h3>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden border border-slate-100 transition-all">
                <button 
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full p-6 text-left flex justify-between items-center group"
                >
                  <span className={`font-extrabold text-lg transition-colors ${activeFaq === i ? 'text-[#004AAD]' : 'text-slate-700'}`}>
                    {faq.q}
                  </span>
                  <div className={`w-8 h-8 rounded-full border transition-all flex items-center justify-center ${activeFaq === i ? 'bg-[#004AAD] border-[#004AAD] text-white rotate-180' : 'border-slate-200 text-slate-400'}`}>
                    <i className="fa-solid fa-chevron-down text-xs"></i>
                  </div>
                </button>
                {activeFaq === i && (
                  <div className="px-6 pb-6 animate-slide-up">
                    <p className="text-slate-500 font-medium leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default CustomerJourney;
