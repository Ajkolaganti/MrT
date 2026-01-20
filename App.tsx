
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Phone, MessageSquare } from 'lucide-react';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { BUSINESS_INFO } from './constants';

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        
        {/* Sticky Mobile Communication Buttons */}
        <div className="md:hidden fixed bottom-6 right-4 z-50 flex flex-col space-y-3">
          <a 
            href={`sms:+1${BUSINESS_INFO.phoneClean}?body=Hi Alexander, I'd like to request a quote for pressure cleaning.`} 
            className="flex items-center justify-center w-14 h-14 bg-brand-green text-brand-dark rounded-full shadow-2xl animate-pulse"
            aria-label="Text Us"
          >
            <MessageSquare size={28} />
          </a>
          <a 
            href={`tel:${BUSINESS_INFO.phoneClean}`} 
            className="flex items-center justify-center w-14 h-14 bg-brand-blue text-white rounded-full shadow-2xl"
            aria-label="Call Us"
          >
            <Phone size={28} />
          </a>
        </div>
      </div>
    </Router>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default App;
