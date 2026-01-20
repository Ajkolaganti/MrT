
import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Calendar, ShieldCheck, MapPin, Star, CheckCircle2, Award, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../constants';

const Home: React.FC = () => {
  const smsUrl = `sms:+1${BUSINESS_INFO.phoneClean}?body=Hi Alexander, I'd like to request a quote for pressure cleaning.`;

  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-brand-dark overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=1920&auto=format&fit=crop" 
            alt="Professional Pressure Washing" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 gradient-overlay"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-4xl">
            <div className="inline-flex items-center space-x-2 bg-brand-green/20 border border-brand-green/30 text-brand-green px-4 py-2 rounded-full text-sm font-bold uppercase tracking-widest mb-6">
              <ShieldCheck size={16} />
              <span>{BUSINESS_INFO.status}</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-black text-white leading-tight mb-6">
              Professional <span className="text-brand-green">Pressure Washing</span> Services
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
              Restore your property's shine with {BUSINESS_INFO.name}. Licensed & insured exterior cleaning you can trust throughout Broward and Palm Beach County.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <a 
                href={smsUrl}
                className="inline-flex items-center justify-center space-x-3 bg-brand-green text-brand-dark px-8 py-4 rounded-full font-black text-lg transition-all hover:shadow-[0_0_20px_rgba(166,206,57,0.4)] active:scale-95"
              >
                <MessageSquare size={20} />
                <span>Text For Quote</span>
              </a>
              <a 
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="inline-flex items-center justify-center space-x-3 bg-white text-brand-blue px-8 py-4 rounded-full font-black text-lg transition-all hover:bg-gray-100 active:scale-95"
              >
                <Phone size={20} />
                <span>Call {BUSINESS_INFO.phone}</span>
              </a>
            </div>
            
            <div className="mt-12 flex flex-wrap gap-8">
               <div className="flex items-center space-x-2">
                 <Star className="text-brand-green fill-brand-green" size={20} />
                 <span className="font-bold text-gray-300">5-Star Service</span>
               </div>
               <div className="flex items-center space-x-2">
                 <MapPin className="text-brand-green" size={20} />
                 <span className="font-bold text-gray-300">Local Business</span>
               </div>
               <div className="flex items-center space-x-2">
                 <Award className="text-brand-green" size={20} />
                 <span className="font-bold text-gray-300">Owner-Operated</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-brand-blue text-sm font-black uppercase tracking-[0.3em] mb-4">Why Choose Us</h2>
              <h3 className="text-4xl md:text-5xl font-heading font-black text-slate-900 mb-8">
                Your Property Deserves the Best Treatment
              </h3>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                At Mr. T’s Pressure Cleaning LLC, we specialize in high-quality exterior cleaning for both residential and commercial properties. From soft washing delicate roofs to high-pressure concrete cleaning, we have the tools and expertise to handle any job.
              </p>
              <div className="space-y-6">
                {["Experienced & Licensed Professionals", "Eco-Friendly Cleaning Solutions", "Reliable & On-Time Service", "Satisfaction Guaranteed"].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <CheckCircle2 className="text-brand-green" size={24} />
                    <span className="text-xl font-bold text-slate-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-brand-green/20 rounded-3xl -rotate-3 z-0"></div>
              <img 
                src="/Hero1.jpeg" 
                alt="Mr. T's Pressure Cleaning in action - Professional driveway cleaning" 
                className="relative z-10 rounded-2xl shadow-2xl object-cover w-full h-[500px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-24 bg-slate-50 text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-brand-green text-sm font-black uppercase tracking-[0.3em] mb-4">Our Core Services</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-black text-slate-900">What We Can Clean For You</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.slice(0, 4).map((service) => (
              <Link 
                key={service.id} 
                to="/services" 
                className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-xl hover:shadow-2xl transition-all group flex flex-col"
              >
                <div className="relative h-48 overflow-hidden bg-slate-200">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 w-12 h-12 bg-brand-green/90 backdrop-blur-sm text-white rounded-xl flex items-center justify-center shadow-lg">
                    {service.icon}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h4 className="text-xl font-black mb-3 text-brand-blue uppercase">{service.title}</h4>
                  <p className="text-slate-600 mb-4 text-sm leading-relaxed flex-grow">{service.description}</p>
                  <div className="text-brand-green font-bold flex items-center space-x-2 group-hover:underline">
                    <span>Learn More</span>
                    <CheckCircle2 size={16} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/services" className="bg-brand-blue text-white px-8 py-4 rounded-full font-bold hover:bg-brand-dark transition-colors inline-block">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-brand-blue py-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between text-center lg:text-left gap-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-heading font-black mb-6">Ready to Refresh Your Property?</h2>
              <p className="text-xl text-gray-300 max-w-xl">Contact Alexander Tellez today for a crystal-clear home tomorrow. Serving Broward & Palm Beach Counties.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <a href={smsUrl} className="bg-brand-green text-brand-dark px-10 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-transform flex items-center justify-center space-x-3 shadow-xl">
                <MessageSquare />
                <span>Text Us Now</span>
              </a>
              <a href={`tel:${BUSINESS_INFO.phoneClean}`} className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-white/20 transition-all flex items-center justify-center space-x-3">
                <Phone />
                <span>Call Alexander</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
