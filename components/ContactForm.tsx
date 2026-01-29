
import React, { useState, useEffect } from 'react';
import { FormData, ServiceType } from '../types';
import { getEnergyAdvice } from '../services/geminiService';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    contactNumber: '',
    email: '',
    address: '',
    service: ServiceType.SOLAR,
    electricBill: '',
    creditScore: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [advisorAdvice, setAdvisorAdvice] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Real-time AI Advisor logic
  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      if (formData.electricBill && parseInt(formData.electricBill) > 0) {
        const advice = await getEnergyAdvice(formData.electricBill, formData.service);
        setAdvisorAdvice(advice || null);
      }
    }, 1500);

    return () => clearTimeout(timeoutId);
  }, [formData.electricBill, formData.service]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // In a real Google Sheets integration, you would POST to a Google Apps Script Web App URL.
    // Example: await fetch('YOUR_APPS_SCRIPT_URL', { method: 'POST', body: JSON.stringify(formData) });
    
    // Simulating the delay for the submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        contactNumber: '',
        email: '',
        address: '',
        service: ServiceType.SOLAR,
        electricBill: '',
        creditScore: '',
      });
      
      // Auto-hide success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          <div className="lg:w-1/3 text-white">
            <h2 className="text-yellow-400 font-bold tracking-widest uppercase text-sm mb-2 italic">Contact Us</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold mb-8">Get Your Free Consultation</h3>
            <p className="text-blue-100 text-lg mb-10 leading-relaxed">
              Fill out the form to request a personalized quote. Our specialists will review your details and reach out within 24 hours.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-yellow-400">
                  <i className="fas fa-phone-alt text-xl"></i>
                </div>
                <div>
                  <p className="text-blue-200 text-sm uppercase font-semibold">Call Us</p>
                  <p className="text-xl font-bold">916.469.5427</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-yellow-400">
                  <i className="fas fa-envelope text-xl"></i>
                </div>
                <div>
                  <p className="text-blue-200 text-sm uppercase font-semibold">Email Us</p>
                  <p className="text-xl font-bold">info@nextphaseelect.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-yellow-400">
                  <i className="fas fa-map-marker-alt text-xl"></i>
                </div>
                <div>
                  <p className="text-blue-200 text-sm uppercase font-semibold">Address</p>
                  <p className="text-xl font-bold">5409 Aldrin Ct, Bakersfield, CA 93313</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3 w-full">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl shadow-blue-950/50">
              {isSuccess ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center text-4xl mb-6">
                    <i className="fas fa-check"></i>
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-2">Request Received!</h4>
                  <p className="text-slate-600">Our team at Next Phase Electric will contact you shortly.</p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="mt-8 text-blue-600 font-bold hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name *</label>
                      <input 
                        required
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Contact Number *</label>
                      <input 
                        required
                        type="tel" 
                        name="contactNumber"
                        value={formData.contactNumber}
                        onChange={handleInputChange}
                        placeholder="(916) 000-0000"
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address *</label>
                      <input 
                        required
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Service Needed *</label>
                      <select 
                        required
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                      >
                        {Object.values(ServiceType).map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Home Address *</label>
                    <input 
                      required
                      type="text" 
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="123 Energy Lane, Bakersfield, CA"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative">
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Average Electric Bill ($)</label>
                      <input 
                        type="number" 
                        name="electricBill"
                        value={formData.electricBill}
                        onChange={handleInputChange}
                        placeholder="150"
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                      />
                      {advisorAdvice && (
                        <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800 animate-in fade-in slide-in-from-top-1 duration-500">
                          <i className="fas fa-lightbulb mr-2"></i>
                          {advisorAdvice}
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Credit Score Range</label>
                      <input 
                        type="text" 
                        name="creditScore"
                        value={formData.creditScore}
                        onChange={handleInputChange}
                        placeholder="650 - 700"
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <button 
                    disabled={isSubmitting}
                    type="submit" 
                    className={`w-full py-5 rounded-2xl text-lg font-bold transition-all shadow-xl flex items-center justify-center gap-3 ${
                      isSubmitting 
                      ? 'bg-slate-400 cursor-not-allowed' 
                      : 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-[1.02]'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <i className="fas fa-circle-notch animate-spin"></i>
                        Sending Request...
                      </>
                    ) : (
                      <>
                        Submit Quote Request
                        <i className="fas fa-paper-plane"></i>
                      </>
                    )}
                  </button>
                  <p className="text-xs text-center text-slate-400">
                    By submitting this form, you agree to being contacted by Next Phase Electric regarding your quote request.
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;
