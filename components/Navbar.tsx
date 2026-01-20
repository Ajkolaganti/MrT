
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-brand-dark/95 backdrop-blur-md border-b border-white/10 fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex flex-col items-start">
              <span className="text-brand-green font-heading text-xl font-bold leading-none">MR. T'S</span>
              <span className="text-white text-[10px] tracking-widest font-bold">PRESSURE CLEANING</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`${
                  isActive(link.path) 
                    ? 'text-brand-green border-b-2 border-brand-green' 
                    : 'text-gray-300 hover:text-brand-green'
                } px-1 py-1 text-sm font-medium transition-colors`}
              >
                {link.name}
              </Link>
            ))}
            <a 
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className="bg-brand-green text-brand-dark px-5 py-2.5 rounded-full font-bold flex items-center space-x-2 hover:bg-opacity-90 transition-all transform hover:scale-105"
            >
              <Phone size={18} />
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden ${isOpen ? 'block' : 'hidden'} bg-brand-blue border-t border-white/5 shadow-2xl transition-all`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-center py-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-4 text-lg font-bold ${
                isActive(link.path) ? 'text-brand-green bg-white/5' : 'text-gray-300 hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href={`tel:${BUSINESS_INFO.phoneClean}`}
            className="block w-full text-center bg-brand-green text-brand-dark py-4 text-xl font-bold mt-4"
          >
            CALL {BUSINESS_INFO.phone}
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
