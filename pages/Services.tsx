
import React, { useState, useEffect } from 'react';
import { SERVICES, BUSINESS_INFO } from '../constants';
import { CheckCircle2, Phone, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  useEffect(() => {
    // Stagger animation for cards
    SERVICES.forEach((_, index) => {
      setTimeout(() => {
        setVisibleCards(prev => [...prev, index]);
      }, index * 100);
    });
  }, []);

  return (
    <div className="bg-gradient-to-b from-slate-50 to-white py-24 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center max-w-4xl mx-auto mb-20 animate-fadeIn">
          <div className="inline-flex items-center space-x-2 bg-brand-green/10 border border-brand-green/30 text-brand-green px-5 py-2 rounded-full text-sm font-black uppercase tracking-widest mb-6 hover:scale-105 transition-transform">
            <Sparkles size={16} />
            <span>Our Services</span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading font-black text-brand-blue mb-6 leading-tight">
            Expert Cleaning <span className="text-brand-green">Solutions</span>
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 leading-relaxed">
            We provide a comprehensive range of pressure washing and soft washing services designed to clean and protect every surface of your property.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {SERVICES.map((service, index) => (
            <div 
              key={service.id} 
              className={`bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 ${
                visibleCards.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {/* Image Section - Full width on mobile, side-by-side on desktop */}
              <div className="relative overflow-hidden h-80 lg:h-96 bg-gradient-to-br from-slate-100 to-slate-200">
                <div className="relative h-full w-full">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Overlay gradient for better text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                
                {/* Icon Badge */}
                <div className="absolute top-5 left-5 bg-brand-green text-brand-dark p-4 rounded-2xl shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  {service.icon}
                </div>
              </div>
              
              {/* Content Section */}
              <div className="p-8 lg:p-10 flex flex-col">
                <h3 className="text-2xl lg:text-3xl font-black text-brand-blue mb-4 uppercase leading-tight group-hover:text-brand-green transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-slate-600 mb-6 font-medium leading-relaxed italic border-l-4 border-brand-green pl-5 text-base">
                  {service.description}
                </p>
                
                {/* Features List */}
                <div className="space-y-4 mb-8">
                  <span className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center space-x-2">
                    <CheckCircle2 size={14} className="text-brand-green" />
                    <span>What's Included:</span>
                  </span>
                  {service.details.map((detail, idx) => (
                    <div 
                      key={idx} 
                      className="flex items-start space-x-3 group/item"
                      style={{ animationDelay: `${idx * 100}ms` }}
                    >
                      <CheckCircle2 size={20} className="text-brand-green mt-0.5 flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                      <span className="text-slate-700 font-medium leading-relaxed">{detail}</span>
                    </div>
                  ))}
                </div>

                {/* Target Audience */}
                <div className="mt-auto pt-6 border-t border-slate-100">
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-tight">
                    <span className="text-brand-blue">Perfect For:</span>{' '}
                    <span className="text-slate-600 normal-case font-semibold">{service.target}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 bg-gradient-to-br from-brand-blue via-brand-blue to-brand-dark rounded-[3rem] p-10 md:p-16 text-center shadow-2xl relative overflow-hidden group/cta">
          {/* Animated Background Blobs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/10 rounded-full blur-3xl -mr-48 -mt-48 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-green/10 rounded-full blur-3xl -ml-48 -mb-48 animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full blur-2xl"></div>
          
          <h3 className="text-3xl md:text-5xl font-heading font-black text-white mb-6 relative z-10 group-hover/cta:scale-105 transition-transform duration-300">
            Don't See What You're Looking For?
          </h3>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-10 relative z-10 leading-relaxed">
            We handle custom cleaning projects for both residential and commercial clients. Give us a call to discuss your specific needs!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
            <a 
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className="bg-brand-green text-brand-dark px-12 py-6 rounded-2xl font-black text-xl flex items-center justify-center space-x-3 hover:scale-110 hover:shadow-[0_0_30px_rgba(166,206,57,0.5)] transition-all duration-300"
            >
              <Phone className="animate-bounce" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
            <Link 
              to="/contact"
              className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-12 py-6 rounded-2xl font-black text-xl hover:bg-white/20 hover:border-brand-green hover:scale-105 transition-all duration-300"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
