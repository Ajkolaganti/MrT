
import React from 'react';
import { Phone, Mail, MapPin, ShieldCheck, Facebook, Instagram } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-gray-400 py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <span className="text-brand-green font-heading text-2xl font-bold leading-none block">MR. T'S</span>
              <span className="text-white text-xs tracking-[0.2em] font-bold block">PRESSURE CLEANING</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Professional exterior cleaning you can trust. Locally owned and operated, serving South Florida with pride.
            </p>
            <div className="flex items-center space-x-2 text-brand-green">
              <ShieldCheck size={18} />
              <span className="text-sm font-bold uppercase tracking-wider">{BUSINESS_INFO.status}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="hover:text-brand-green transition-colors">Home</Link></li>
              <li><Link to="/services" className="hover:text-brand-green transition-colors">Services</Link></li>
              <li><Link to="/about" className="hover:text-brand-green transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-brand-green transition-colors">Request a Quote</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1">
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Phone className="text-brand-green flex-shrink-0" size={18} />
                <a href={`tel:${BUSINESS_INFO.phoneClean}`} className="hover:text-brand-green transition-colors">{BUSINESS_INFO.phone}</a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="text-brand-green flex-shrink-0" size={18} />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-brand-green transition-colors break-all">{BUSINESS_INFO.email}</a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="text-brand-green flex-shrink-0" size={18} />
                <span>{BUSINESS_INFO.serviceAreas}</span>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div className="col-span-1">
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider">Area of Focus</h3>
            <div className="flex flex-wrap gap-2">
              <span className="bg-white/5 border border-white/10 px-3 py-1 text-xs rounded-full">Fort Lauderdale</span>
              <span className="bg-white/5 border border-white/10 px-3 py-1 text-xs rounded-full">Boca Raton</span>
              <span className="bg-white/5 border border-white/10 px-3 py-1 text-xs rounded-full">Pompano Beach</span>
              <span className="bg-white/5 border border-white/10 px-3 py-1 text-xs rounded-full">Delray Beach</span>
              <span className="bg-white/5 border border-white/10 px-3 py-1 text-xs rounded-full">Coral Springs</span>
              <span className="bg-white/5 border border-white/10 px-3 py-1 text-xs rounded-full">Boynton Beach</span>
              <span className="bg-white/5 border border-white/10 px-3 py-1 text-xs rounded-full">West Palm Beach</span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-6">
             <span className="text-gray-500">Owner-Operated by {BUSINESS_INFO.owner}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
