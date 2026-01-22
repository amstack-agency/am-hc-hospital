
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-blue-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white text-blue-900 rounded-lg flex items-center justify-center font-bold text-xl">A</div>
              <h2 className="font-bold text-xl">AM&HC Nursing</h2>
            </div>
            <p className="text-blue-200 mb-6 leading-relaxed">
              Providing professional, sensitive, and dedicated home health care services to families in Islamabad and Rawalpindi. Your health, our priority.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors">
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors">
                <i className="fa-brands fa-whatsapp"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors">
                <i className="fa-brands fa-instagram"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-blue-200">
              <li><a href="#home" className="hover:text-emerald-400 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Our Services</a></li>
              <li><a href="#why-us" className="hover:text-emerald-400 transition-colors">About Us</a></li>
              <li><a href="#appointment" className="hover:text-emerald-400 transition-colors">Book Appointment</a></li>
              <li><a href="#contact" className="hover:text-emerald-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6">Services</h3>
            <ul className="space-y-4 text-blue-200">
              <li>Home Nursing</li>
              <li>Patient Attendant</li>
              <li>Post-Surgical Care</li>
              <li>Elderly Care</li>
              <li>Equipment Rental</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-bold mb-6">Health Tips</h3>
            <p className="text-blue-200 text-sm mb-4">Get monthly home-care tips and updates.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email address"
                className="bg-blue-800 border-none rounded-l-lg px-4 py-3 w-full focus:ring-1 focus:ring-emerald-400 outline-none"
              />
              <button className="bg-emerald-500 px-4 py-3 rounded-r-lg hover:bg-emerald-600 transition-colors">
                <i className="fa-solid fa-paper-plane"></i>
              </button>
            </div>
            <div className="mt-6 flex items-center gap-2 text-emerald-400">
              <i className="fa-solid fa-shield-halved"></i>
              <span className="text-xs uppercase font-bold tracking-wider">ISO Certified Standards</span>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-blue-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-blue-300 text-sm">
            © {new Date().getFullYear()} AM&HC Nursing Care Islamabad. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-xs text-blue-400">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
