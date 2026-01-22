
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        isScrolled ? 'bg-white shadow-lg py-3 glass-morphism' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <div className="w-12 h-12 bg-[#004AAD] rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-xl border-2 border-white/20 group-hover:rotate-6 transition-transform">
            A
          </div>
          <div>
            <h1 className="font-extrabold text-xl leading-none text-[#004AAD] tracking-tight">
              AM&HC
            </h1>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-600">Nursing Care</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-[14px] font-extrabold text-slate-700 hover:text-[#004AAD] transition-colors duration-300 relative group py-2"
            >
              {link.name}
              <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-[#004AAD] transition-all duration-300 group-hover:w-full -translate-x-1/2"></span>
            </a>
          ))}
          <a 
            href="tel:03058863885" 
            className="bg-[#004AAD] text-white px-8 py-3 rounded-[50px] font-bold text-sm tracking-wide btn-glow flex items-center gap-2 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <i className="fa-solid fa-phone-volume animate-pulse"></i>
            Call Now
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-slate-800 p-2 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <div className="w-6 h-6 flex flex-col justify-around">
            <span className={`block w-full h-0.5 bg-[#004AAD] transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-full h-0.5 bg-[#004AAD] transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-full h-0.5 bg-[#004AAD] transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[70px] bg-white z-40 flex flex-col p-8 space-y-6 animate-slide-up shadow-2xl">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-2xl font-extrabold text-slate-800 border-b border-slate-100 pb-2 hover:text-[#004AAD] transition-colors duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="tel:03058863885" 
            className="bg-[#004AAD] text-white text-center py-5 rounded-[50px] font-bold text-xl shadow-xl mt-4 btn-glow active:scale-95 transition-all duration-300"
            onClick={() => setIsMenuOpen(false)}
          >
            CALL NOW
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
