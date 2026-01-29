
import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center">
                <i className="fas fa-bolt text-blue-900 text-xl"></i>
              </div>
              <span className="font-bold text-2xl tracking-tight text-blue-900">
                NEXT<span className="text-yellow-500">PHASE</span>
              </span>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#home" className="text-slate-700 hover:text-blue-600 px-3 py-2 font-medium">Home</a>
              <a href="#services" className="text-slate-700 hover:text-blue-600 px-3 py-2 font-medium">Services</a>
              <a href="#about" className="text-slate-700 hover:text-blue-600 px-3 py-2 font-medium">About</a>
              <a href="#contact" className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                Free Quote
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-700 hover:text-blue-600 focus:outline-none"
            >
              <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-slate-700 font-medium">Home</a>
            <a href="#services" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-slate-700 font-medium">Services</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-slate-700 font-medium">About</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-blue-600 font-bold">Get a Quote</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
