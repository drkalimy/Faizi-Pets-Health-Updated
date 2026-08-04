import React, { useState, useEffect } from 'react';
import { FaiziLogo } from './FaiziLogo';
import { CLINIC_INFO } from '../data/clinicData';
import { Phone, Calendar, Menu, X, Clock, MapPin, MessageSquare, ChevronRight } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Doctor', href: '#doctor' },
    { name: 'Contact', href: '#contact' },
    { name: 'FAQs', href: '#faq' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Banner - Emergency Info & Location */}
      <div className="bg-[#0F2C59] text-white py-2 px-3 sm:px-4 border-b border-blue-900/40 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-center md:justify-between gap-2.5 md:gap-3">
          {/* Emergency Status, Address, and Google Maps Button */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              24/7 OPEN EMERGENCY HOSPITAL
            </span>

            <span className="inline-flex items-center gap-1.5 text-slate-100 text-xs sm:text-sm font-medium">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Faizi Pets Health Clinic • Phase 8, Rawalpindi</span>
            </span>

            {/* Google Maps "Find Us" Button */}
            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open Faizi Pets Health Clinic on Google Maps"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-sky-500/20 hover:bg-sky-500/30 text-sky-200 hover:text-white border border-sky-400/30 hover:border-sky-400/60 transition-all duration-200 active:scale-95 shrink-0 shadow-2xs group cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-sky-300 group-hover:scale-110 transition-transform" />
              <span>Find Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav
        className={`w-full transition-all duration-300 bg-white/95 backdrop-blur-md border-b ${
          isScrolled ? 'shadow-sm border-slate-100 py-2.5' : 'border-slate-100 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="group">
            <FaiziLogo variant="horizontal" />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#92140C] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#92140C] hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className="px-3.5 py-2 rounded-xl text-slate-700 hover:text-[#92140C] border border-slate-200 hover:border-[#92140C]/30 bg-white hover:bg-red-50/50 text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs"
            >
              <Phone className="w-3.5 h-3.5 text-[#92140C]" />
              <span>CALL HOSPITAL</span>
            </a>

            <button
              onClick={onOpenBooking}
              className="px-4 py-2.5 rounded-xl bg-[#92140C] hover:bg-[#7a100a] text-white text-xs font-bold transition-all shadow-md hover:shadow-lg flex items-center gap-2 group active:scale-95"
            >
              <Calendar className="w-4 h-4" />
              <span>BOOK APPOINTMENT</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={onOpenBooking}
              className="md:hidden px-3 py-1.5 rounded-lg bg-[#92140C] text-white text-xs font-bold flex items-center gap-1"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>BOOK</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-[#92140C] hover:bg-slate-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm transition-opacity">
          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-white shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <FaiziLogo variant="compact" />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-slate-500 hover:text-slate-800 rounded-lg"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col gap-3 font-medium text-slate-800">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2.5 rounded-lg hover:bg-red-50 hover:text-[#92140C] transition-colors flex items-center justify-between text-base"
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3 rounded-xl bg-[#92140C] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md"
              >
                <Calendar className="w-4 h-4" />
                <span>BOOK APPOINTMENT</span>
              </button>

              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="w-full py-3 rounded-xl border border-slate-300 text-slate-800 font-bold text-sm flex items-center justify-center gap-2 bg-white"
              >
                <Phone className="w-4 h-4 text-[#92140C]" />
                <span>CALL 0339-7111786</span>
              </a>

              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span>FIND US ON GOOGLE MAPS</span>
              </a>

              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=Hello%20Dr.%20Faizi%20Pets%20Health%20Clinic,%20I%20need%20assistance.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WHATSAPP DIRECT CHAT</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
