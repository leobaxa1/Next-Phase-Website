
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 -z-10 skew-x-12 translate-x-32 hidden lg:block"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1558444479-c84851727d2b?auto=format&fit=crop&q=80&w=1000" 
                alt="Electric Expert" 
                className="rounded-3xl shadow-2xl z-10 relative"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-yellow-400 rounded-full -z-10 animate-pulse"></div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-2 italic">Who We Are</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-blue-900 mb-8">
              California's #1 source for energy solutions
            </h3>
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                Next Phase Electric is dedicated to revolutionizing the way Californians power their lives. 
                From homeowners interested in cost-effective home energy panels to business owners looking 
                for an electrical expert, we can help.
              </p>
              <p>
                Our mission is to provide seamless, high-quality installations that not only save you money 
                but also contribute to a greener planet. We treat every project as if it were for our own family, 
                ensuring safety, performance, and aesthetic beauty.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="text-yellow-500 mt-1">
                  <i className="fas fa-check-circle text-2xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-blue-900">Expert Team</h4>
                  <p className="text-sm text-slate-500">Certified professionals with years of field experience.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="text-yellow-500 mt-1">
                  <i className="fas fa-check-circle text-2xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-blue-900">Quality First</h4>
                  <p className="text-sm text-slate-500">Only the highest-rated hardware and materials.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
