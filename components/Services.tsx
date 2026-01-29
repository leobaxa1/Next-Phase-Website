
import React from 'react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    id: 'solar',
    title: 'Solar Panel Installation',
    description: 'Custom-engineered solar solutions designed to maximize efficiency and ROI for homeowners and businesses.',
    image: 'https://images.unsplash.com/photo-1509391366360-fe5bb58583bb?auto=format&fit=crop&q=80&w=800',
    icon: 'fa-sun'
  },
  {
    id: 'hvac',
    title: 'HVAC Solutions',
    description: 'High-performance heating and cooling systems to keep your home comfortable year-round while saving on energy.',
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ec3?auto=format&fit=crop&q=80&w=800',
    icon: 'fa-fan'
  },
  {
    id: 'roof',
    title: 'Roof Replacement',
    description: 'Durable, weather-resistant roofing systems that integrate perfectly with solar or stand alone as a total home upgrade.',
    image: 'https://images.unsplash.com/photo-1632759162351-3065a40188d1?auto=format&fit=crop&q=80&w=800',
    icon: 'fa-house'
  },
  {
    id: 'windows',
    title: 'Premium Windows',
    description: 'Energy-efficient window replacements that enhance curb appeal and block heat transfer for better insulation.',
    image: 'https://images.unsplash.com/photo-1503708928676-1cb796a0891e?auto=format&fit=crop&q=80&w=800',
    icon: 'fa-window-maximize'
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-2 italic">Comprehensive Solutions</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-blue-900">What We Offer</h3>
          <div className="w-20 h-1.5 bg-yellow-400 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div key={service.id} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col h-full border border-slate-100">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-yellow-400 text-blue-900 w-10 h-10 rounded-lg flex items-center justify-center shadow-lg">
                  <i className={`fas ${service.icon}`}></i>
                </div>
              </div>
              <div className="p-6 flex-grow">
                <h4 className="text-xl font-bold text-blue-900 mb-3">{service.title}</h4>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>
              <div className="px-6 pb-6">
                <a href="#contact" className="text-blue-600 font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                  Get Started <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
