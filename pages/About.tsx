
import React from 'react';
import { BUSINESS_INFO } from '../constants';
import { CheckCircle2, ShieldCheck, Heart, User, MapPin } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white py-24 text-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="absolute -inset-6 bg-brand-blue/5 rounded-[4rem] rotate-3 z-0"></div>
            <img 
              src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=800&auto=format&fit=crop" 
              alt="Our Professional Service Team" 
              className="relative z-10 rounded-3xl shadow-2xl object-cover w-full h-[600px]"
            />
            <div className="absolute bottom-8 right-8 bg-brand-green p-6 rounded-2xl shadow-xl z-20 text-brand-dark transform rotate-2">
               <h4 className="font-black text-2xl">Alexander Tellez</h4>
               <p className="font-bold opacity-80 uppercase tracking-widest text-xs">Owner & Operator</p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h1 className="text-brand-green text-sm font-black uppercase tracking-[0.3em] mb-4">About Us</h1>
            <h2 className="text-5xl font-heading font-black text-brand-blue mb-8">Locally Owned. Quality Driven.</h2>
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed mb-10">
              <p>
                Mr. T’s Pressure Cleaning LLC was founded by Alexander Tellez with a simple mission: to provide South Florida homeowners and property managers with an exterior cleaning service they can truly rely on.
              </p>
              <p>
                Based in the heart of Florida, we are a locally owned and owner-operated business. This means that Alexander is involved in the quality of every single project we take on. We don't just "power wash"—we treat every property as if it were our own, ensuring safety, quality, and complete customer satisfaction.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
               <div className="flex items-start space-x-4">
                 <div className="bg-brand-green/10 p-3 rounded-xl text-brand-green">
                   <ShieldCheck size={28} />
                 </div>
                 <div>
                   <h4 className="font-black text-brand-blue uppercase">Licensed & Insured</h4>
                   <p className="text-sm text-slate-500">Full peace of mind for every customer.</p>
                 </div>
               </div>
               <div className="flex items-start space-x-4">
                 <div className="bg-brand-green/10 p-3 rounded-xl text-brand-green">
                   <User size={28} />
                 </div>
                 <div>
                   <h4 className="font-black text-brand-blue uppercase">Owner-Operated</h4>
                   <p className="text-sm text-slate-500">Alexander handles the quality control.</p>
                 </div>
               </div>
               <div className="flex items-start space-x-4">
                 <div className="bg-brand-green/10 p-3 rounded-xl text-brand-green">
                   <Heart size={28} />
                 </div>
                 <div>
                   <h4 className="font-black text-brand-blue uppercase">Satisfaction First</h4>
                   <p className="text-sm text-slate-500">We don't leave until you're happy.</p>
                 </div>
               </div>
               <div className="flex items-start space-x-4">
                 <div className="bg-brand-green/10 p-3 rounded-xl text-brand-green">
                   <MapPin size={28} />
                 </div>
                 <div>
                   <h4 className="font-black text-brand-blue uppercase">Local Experts</h4>
                   <p className="text-sm text-slate-500">Serving Broward & Palm Beach Counties.</p>
                 </div>
               </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
               <h4 className="text-xl font-black text-brand-blue mb-4 uppercase">Our Commitment</h4>
               <p className="text-slate-600 leading-relaxed italic">
                 "We understand that your home or business is one of your largest investments. Our goal is to protect and enhance that investment through professional maintenance and exceptional care."
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
