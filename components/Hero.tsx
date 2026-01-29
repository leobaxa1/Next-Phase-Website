
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div id="home" className="relative h-[90vh] flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=2000" 
          alt="Solar Panel Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-900/40"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
            The Future of <span className="text-yellow-400">California's</span> Energy Starts Here
          </h1>
          <p className="text-xl text-slate-200 mb-8 leading-relaxed">
            Next Phase Electric provides premium solar, HVAC, roofing, and window solutions tailored for your home and business. Join the energy revolution today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-300 transition-all transform hover:scale-105 shadow-xl text-center">
              Start Your Quote
            </a>
            <a href="#services" className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all text-center">
              Our Services
            </a>
          </div>
          
          <div className="mt-12 flex items-center gap-8 text-white/80">
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-white">#1</span>
              <span className="text-sm uppercase tracking-wider">In California</span>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-white">10+</span>
              <span className="text-sm uppercase tracking-wider">Years Exp</span>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-white">100%</span>
              <span className="text-sm uppercase tracking-wider">Expertise</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
