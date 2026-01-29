
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-slate-800 pb-16">
          
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-yellow-400 rounded-md flex items-center justify-center">
                <i className="fas fa-bolt text-blue-900"></i>
              </div>
              <span className="font-bold text-xl tracking-tight">
                NEXT<span className="text-yellow-500">PHASE</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-6">
              California's premier source for complete home energy solutions. We build sustainable futures one house at a time.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 relative">
              Our Services
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-yellow-400"></span>
            </h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#services" className="hover:text-yellow-400 transition-colors">Solar Installation</a></li>
              <li><a href="#services" className="hover:text-yellow-400 transition-colors">HVAC Systems</a></li>
              <li><a href="#services" className="hover:text-yellow-400 transition-colors">Roof Replacement</a></li>
              <li><a href="#services" className="hover:text-yellow-400 transition-colors">Premium Windows</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 relative">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-yellow-400"></span>
            </h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#home" className="hover:text-yellow-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-yellow-400 transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-yellow-400 transition-colors">Free Quote</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 relative">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-yellow-400"></span>
            </h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex gap-3">
                <i className="fas fa-map-marker-alt text-yellow-500 mt-1"></i>
                <span>5409 Aldrin Ct, Bakersfield, CA 93313</span>
              </li>
              <li className="flex gap-3">
                <i className="fas fa-phone-alt text-yellow-500 mt-1"></i>
                <span>916.469.5427</span>
              </li>
              <li className="flex gap-3">
                <i className="fas fa-envelope text-yellow-500 mt-1"></i>
                <span>info@nextphaseelect.com</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Next Phase Electric. All Rights Reserved. License #1234567.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
