import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaiziLogo } from './FaiziLogo';
import { CLINIC_INFO, CLINIC_SERVICES } from '../data/clinicData';
import { Phone, Calendar, Menu, X, MapPin, ChevronRight, ChevronDown, Clock } from 'lucide-react';
import { SocialButtons, WhatsAppIcon } from './SocialButtons';

interface NavbarProps {
  onOpenBooking?: () => void;
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex min-h-11 items-center hover:text-[#92140C] transition-colors relative py-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[#92140C] after:transition-all ${
    isActive ? 'text-[#92140C] after:w-full' : 'after:w-0 hover:after:w-full'
  }`;

export const Navbar: React.FC<NavbarProps> = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus whenever the route changes.
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  }, [location.pathname, location.hash]);

  const navLinks = [
    { name: 'Home', to: '/' },
    { name: 'Blog', to: '/blog' },
    { name: 'About', to: '/about' },
    { name: 'Gallery', to: '/gallery' },
    { name: 'Pricing', to: '/pricing' },
    { name: 'Emergency', to: '/emergency' },
    { name: 'Contact', to: '/contact' },
  ];

  const servicesActive = location.pathname.startsWith('/services');

  return (
    <header className="w-full">
      {/* Top Banner - Emergency Info & Location */}
      <div className="bg-[#0F2C59] text-white py-1.5 px-3 sm:px-4 border-b border-white/10 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-center md:justify-between gap-2.5 md:gap-3">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-amber-400/15 text-amber-300 border border-amber-300/40 shrink-0">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              24/7 OPEN EMERGENCY HOSPITAL
            </span>

            <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-100 text-xs sm:text-sm font-medium">
              <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>Faizi Pets Health Clinic • Phase 8, Rawalpindi</span>
            </span>

            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open Faizi Pets Health Clinic on Google Maps"
              className="inline-flex min-h-11 items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white border border-white/25 hover:border-white/50 transition-all duration-200 active:scale-95 shrink-0 shadow-2xs group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-300 group-hover:scale-105 transition-transform" />
              <span>Find Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav
        aria-label="Main navigation"
        className={`sticky top-0 z-50 w-full transition-all duration-300 bg-white/95 backdrop-blur-md border-b ${
          isScrolled ? 'shadow-sm border-slate-100 py-1.5' : 'border-slate-100 py-2'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link to="/" aria-label="Faizi Pets Health Clinic — home" className="group rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]">
            <FaiziLogo variant="horizontal" />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((v) => !v)}
                className={`flex min-h-11 items-center gap-1 hover:text-[#92140C] transition-colors relative py-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] cursor-pointer ${
                  servicesActive ? 'text-[#92140C]' : ''
                }`}
              >
                Services
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {servicesOpen && (
                <div className="absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-3">
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
                    <Link
                      to="/#services"
                      className="flex min-h-11 items-center bg-slate-50 px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-[#0F2C59] hover:bg-red-50 hover:text-[#92140C] focus:outline-none focus-visible:bg-red-50"
                    >
                      All Veterinary Services
                    </Link>
                    <ul className="py-1.5">
                      {CLINIC_SERVICES.map((service) => (
                        <li key={service.id}>
                          <Link
                            to={`/services/${service.id}`}
                            className="flex min-h-11 items-center justify-between gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-red-50 hover:text-[#92140C] focus:outline-none focus-visible:bg-red-50"
                          >
                            <span>{service.title}</span>
                            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-300" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {navLinks.slice(1).map((link) => (
              <NavLink key={link.name} to={link.to} className={navLinkClass}>
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className="inline-flex min-h-11 items-center px-3.5 py-2 rounded-xl text-slate-700 hover:text-[#92140C] border border-slate-200 hover:border-[#92140C]/30 bg-white hover:bg-red-50/50 text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]"
            >
              <Phone className="w-3.5 h-3.5 text-[#92140C]" />
              <span>CALL HOSPITAL</span>
            </a>
            <Link
              to="/book-appointment"
              className="inline-flex min-h-11 items-center px-3.5 py-2 rounded-xl bg-[#92140C] hover:bg-red-800 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>BOOK APPOINTMENT</span>
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <a
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              aria-label={`Call ${CLINIC_INFO.name} at ${CLINIC_INFO.phone}`}
              className="md:hidden inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg bg-[#92140C] text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-lg text-slate-700 hover:text-[#92140C] hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu — grouped: Main / Core Services / Contact */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm transition-opacity">
          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-white shadow-2xl p-6 flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <FaiziLogo variant="compact" />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 min-w-11 items-center justify-center text-slate-500 hover:text-slate-800 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]"
                aria-label="Close navigation menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav aria-label="Menu" className="mt-2 flex-1">
              <h3 className="px-3 pt-4 text-[11px] font-black uppercase tracking-widest text-slate-400">Main</h3>
              <div className="mt-1 flex flex-col gap-0.5 font-medium text-slate-800">
                {[
                  { name: 'Home', to: '/' },
                  { name: 'About & Our Doctors', to: '/about' },
                  { name: 'Gallery', to: '/gallery' },
                  { name: 'Pet Care Blog', to: '/blog' },
                  { name: 'Pricing', to: '/pricing' },
                  { name: '24/7 Emergency', to: '/emergency' },
                  { name: 'Our Doctors', to: '/doctors' },
                  { name: 'Microbiology & Diagnostics', to: '/microbiology' },
                  { name: 'FAQs', to: '/faq' },
                  { name: 'Book Appointment', to: '/book-appointment' },
                  { name: 'Contact & Location', to: '/contact' },
                ].map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `flex min-h-11 items-center justify-between rounded-lg px-3 py-2 text-base transition-colors hover:bg-red-50 hover:text-[#92140C] ${isActive ? 'bg-red-50 text-[#92140C]' : ''}`
                    }
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </NavLink>
                ))}
              </div>

              <h3 className="px-3 pt-5 text-[11px] font-black uppercase tracking-widest text-slate-400">Core Services</h3>
              <div className="mt-1 flex flex-col gap-0.5 font-medium text-slate-800">
                {CLINIC_SERVICES.map((service) => (
                  <Link
                    key={service.id}
                    to={`/services/${service.id}`}
                    className="flex min-h-11 items-center justify-between rounded-lg px-3 py-2 text-base transition-colors hover:bg-red-50 hover:text-[#92140C]"
                  >
                    <span>{service.title}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </Link>
                ))}
                <a
                  href={`tel:${CLINIC_INFO.phoneRaw}`}
                  className="flex min-h-11 items-center justify-between rounded-lg px-3 py-2 text-base font-bold text-[#92140C] transition-colors hover:bg-red-50"
                >
                  <span>24/7 Emergency Care</span>
                  <Phone className="w-4 h-4" />
                </a>
              </div>

              <h3 className="px-3 pt-5 text-[11px] font-black uppercase tracking-widest text-slate-400">Contact</h3>
              <div className="mt-1 space-y-1 px-3 text-sm text-slate-700">
                <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="flex min-h-11 items-center gap-2 font-bold text-slate-900">
                  <Phone className="h-4 w-4 shrink-0 text-[#92140C]" /> {CLINIC_INFO.phone}
                </a>
                <a
                  href={CLINIC_INFO.socialLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-2 font-bold text-amber-800"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" /> WhatsApp us
                </a>
                <p className="flex items-start gap-2 py-1 leading-relaxed">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#92140C]" />
                  <span>{CLINIC_INFO.address}</span>
                </p>
                <p className="flex items-center gap-2 py-1 font-bold text-amber-800">
                  <Clock className="h-4 w-4 shrink-0" /> Open 24/7
                </p>
              </div>
            </nav>

            <div className="border-t border-slate-200 pt-4">
              <SocialButtons />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
