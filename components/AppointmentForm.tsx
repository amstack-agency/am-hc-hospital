
import React, { useState } from 'react';

const AppointmentForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-3xl text-center">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <i className="fa-solid fa-check text-2xl"></i>
        </div>
        <h3 className="text-2xl font-bold text-emerald-800 mb-2">Request Received!</h3>
        <p className="text-emerald-700">Thank you for reaching out. A care coordinator will call you within 15-30 minutes.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 md:p-10 rounded-3xl shadow-xl border border-slate-100">
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
          <input 
            type="text" 
            required
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder="e.g. Ahmed Khan"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
          <input 
            type="tel" 
            required
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder="03XX-XXXXXXX"
          />
        </div>
      </div>
      
      <div className="mb-6">
        <label className="block text-sm font-semibold text-slate-700 mb-2">Service Required</label>
        <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all">
          <option>Home Nursing Care</option>
          <option>Patient Attendant</option>
          <option>Medical Equipment Rental</option>
          <option>Other / Not Sure</option>
        </select>
      </div>

      <div className="mb-8">
        <label className="block text-sm font-semibold text-slate-700 mb-2">Brief Message (Optional)</label>
        <textarea 
          rows={3}
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          placeholder="How can we help you?"
        ></textarea>
      </div>

      <button 
        type="submit"
        className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 rounded-xl text-lg shadow-lg hover:shadow-xl transition-all active:scale-95"
      >
        Send Care Request
      </button>
      
      <p className="text-center text-xs text-slate-400 mt-6">
        <i className="fa-solid fa-lock mr-1"></i> Your information is safe and confidential.
      </p>
    </form>
  );
};

export default AppointmentForm;
