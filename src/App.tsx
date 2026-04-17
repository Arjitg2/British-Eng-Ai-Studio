/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Phone, MessageCircle, MapPin, Menu, X, ChevronRight, Star, Clock, CheckCircle2 } from "lucide-react";
import React, { useState } from "react";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Contact from "./pages/Contact";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Courses", path: "/courses" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-3">
              <img 
                src="https://res.cloudinary.com/dxvsqh2jw/image/upload/v1776424485/coaching_logo_nibis5.png" 
                alt="BEI Logo" 
                className="h-12 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg leading-tight text-brand-blue">British English</span>
                <span className="text-xs font-semibold text-brand-gold tracking-widest uppercase">Institute</span>
              </div>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-semibold text-sm tracking-wide ${
                  isActive(link.path) ? "text-brand-gold" : "text-gray-700 hover:text-brand-blue transition"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:09993055045"
              className="bg-brand-blue hover:bg-brand-blue-light text-white px-6 py-2.5 rounded-full font-semibold text-sm transition shadow-lg shadow-brand-blue/20 flex items-center gap-2"
            >
              <Phone size={16} />
              099930 55045
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-blue hover:text-brand-gold focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-gold p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-4 rounded-md text-base font-medium ${
                  isActive(link.path)
                    ? "bg-gray-50 text-brand-gold"
                    : "text-gray-900 hover:bg-gray-50 hover:text-brand-blue"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="px-3 py-4">
              <a
                href="tel:09993055045"
                className="w-full flex justify-center items-center gap-2 bg-brand-gold text-white px-4 py-3 rounded-md font-bold transition"
              >
                <Phone size={18} />
                Call Now
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-blue text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="https://res.cloudinary.com/dxvsqh2jw/image/upload/v1776424485/coaching_logo_nibis5.png" 
                alt="BEI Logo" 
                className="h-12 w-auto object-contain brightness-0 invert"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl leading-tight text-white">British English</span>
                <span className="text-xs font-semibold text-brand-gold tracking-widest uppercase">Institute</span>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-sm leading-relaxed">
              Bhopal's most trusted institute for Spoken English and Personality Development. Transforming hesitation into confidence.
            </p>
            <div className="flex gap-4">
              <a href="https://wa.me/919993055045" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-brand-blue transition">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-display font-semibold text-lg mb-6 text-white border-b border-white/20 pb-2 inline-block">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-300 hover:text-brand-gold transition flex items-center gap-2"><ChevronRight size={14} /> Home</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-brand-gold transition flex items-center gap-2"><ChevronRight size={14} /> About Us</Link></li>
              <li><Link to="/courses" className="text-gray-300 hover:text-brand-gold transition flex items-center gap-2"><ChevronRight size={14} /> Courses</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-brand-gold transition flex items-center gap-2"><ChevronRight size={14} /> Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-display font-semibold text-lg mb-6 text-white border-b border-white/20 pb-2 inline-block">Contact Info</h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex gap-3">
                <MapPin className="text-brand-gold shrink-0 mt-1" size={18} />
                <span>Infront of Canara Bank, Kolar Main Road, Bhopal</span>
              </li>
              <li className="flex gap-3 text-brand-gold font-bold text-lg">
                <Phone className="shrink-0 mt-1" size={18} />
                <a href="tel:09993055045" className="hover:text-white transition">099930 55045</a>
              </li>
              <li className="flex gap-3">
                <Clock className="text-brand-gold shrink-0 mt-1" size={18} />
                <span>8 AM – 8 PM (Sunday Closed)</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} British English Institute. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppWidget = () => (
  <a
    href="https://wa.me/919993055045?text=Hi,%20I%20want%20to%20book%20a%20FREE%20demo%20class!"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#20bd5a] transition-transform hover:scale-110 flex items-center justify-center animate-bounce group"
  >
    <MessageCircle size={32} />
    <span className="absolute -top-10 right-0 bg-white text-gray-900 text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
      Chat with us!
    </span>
  </a>
);

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppWidget />
      </div>
    </BrowserRouter>
  );
}
