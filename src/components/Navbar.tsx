import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaiziLogo } from './FaiziLogo';
import { CLINIC_INFO, CLINIC_SERVICES } from '../data/clinicData';
import { Phone, Calendar, Menu, X, MapPin, MessageSquare, ChevronRight, ChevronDown } from 'lucide-react';

interface NavbarProps {
  onOpenBooking?: () => void;
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `hover:text-[#92140C] transition-colors relative py-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[#92140C] after:transition-all ${
    isActive ? 'text-[#92140C] after:w-full' : 'after:w-0 hover:after:w-full'
  }`;

export const Navbar: React.FC<NavbarProps> = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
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
    setMobileServicesOpen(false);
  }, [location.pathname, location.hash]);

  const navLinks = [
    { name: 'Home', to: '/' },
    { name: 'Blog', to: '/blog' },
    { name: 'About', to: '/about' },
    { name: 'Gallery', to: '/gallery' },
    { name: 'Contact', to: '/contact' },
  ];

  const servicesActive = location.pathname.startsWith('/services');

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Banner - Emergency Info & Location */}
      <div className="bg-[#0F2C59] text-white py-2 px-3 sm:px-4 border-b border-blue-900/40 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-center md:justify-between gap-2.5 md:gap-3">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              24/7 OPEN EMERGENCY HOSPITAL
            </span>

            <span className="inline-flex items-center gap-1.5 text-slate-100 text-xs sm:text-sm font-medium">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Faizi Pets Health Clinic • Phase 8, Rawalpindi</span>
            </span>

            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open Faizi Pets Health Clinic on Google Maps"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-sky-500/20 hover:bg-sky-500/30 text-sky-200 hover:text-white border border-sky-400/30 hover:border-sky-400/60 transition-all duration-200 active:scale-95 shrink-0 shadow-2xs group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MapPin className="w-3.5 h-3.5 text-sky-300 group-hover:scale-110 transition-transform" />
              <span>Find Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav
        aria-label="Main navigation"
        className={`w-full transition-all duration-300 bg-white/95 backdrop-blur-md border-b ${
          isScrolled ? 'shadow-sm border-slate-100 py-2.5' : 'border-slate-100 py-3.5'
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
                className={`flex items-center gap-1 hover:text-[#92140C] transition-colors relative py-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] cursor-pointer ${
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
                      className="block bg-slate-50 px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-[#0F2C59] hover:bg-red-50 hover:text-[#92140C] focus:outline-none focus-visible:bg-red-50"
                    >
                      All Veterinary Services
                    </Link>
                    <ul className="py-1.5">
                      {CLINIC_SERVICES.map((service) => (
                        <li key={service.id}>
                          <Link
                            to={`/services/${service.id}`}
                            className="flex items-center justify-between gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-red-50 hover:text-[#92140C] focus:outline-none focus-visible:bg-red-50"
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
              className="px-3.5 py-2 rounded-xl text-slate-700 hover:text-[#92140C] border border-slate-200 hover:border-[#92140C]/30 bg-white hover:bg-red-50/50 text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]"
            >
              <Phone className="w-3.5 h-3.5 text-[#92140C]" />
              <span>CALL HOSPITAL</span>
            </a>

            <Link
              to="/book-appointment"
              className="px-4 py-2.5 rounded-xl bg-[#92140C] hover:bg-[#7a100a] text-white text-xs font-bold transition-all shadow-md hover:shadow-lg flex items-center gap-2 group active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] focus-visible:ring-offset-2"
            >
              <Calendar className="w-4 h-4" />
              <span>BOOK APPOINTMENT</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <Link
              to="/book-appointment"
              className="md:hidden inline-flex min-h-11 items-center px-3 py-2 rounded-lg bg-[#92140C] text-white text-xs font-bold flex items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>BOOK</span>
            </Link>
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

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm transition-opacity">
          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-white shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <FaiziLogo variant="compact" />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-slate-500 hover:text-slate-800 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]"
                  aria-label="Close navigation menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col gap-1 font-medium text-slate-800">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-lg hover:bg-red-50 hover:text-[#92140C] transition-colors flex items-center justify-between text-base ${isActive ? 'bg-red-50 text-[#92140C]' : ''}`
                  }
                >
                  <span>Home</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </NavLink>

                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  className="px-3 py-2.5 rounded-lg hover:bg-red-50 hover:text-[#92140C] transition-colors flex items-center justify-between text-base text-left cursor-pointer"
                >
                  <span>Services</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileServicesOpen && (
                  <div className="ml-3 flex flex-col gap-0.5 border-l-2 border-red-100 pl-3">
                    <Link to="/#services" className="px-2 py-2 rounded-lg text-sm font-bold text-[#0F2C59] hover:bg-red-50 hover:text-[#92140C]">
                      All Services
                    </Link>
                    {CLINIC_SERVICES.map((service) => (
                      <Link
                        key={service.id}
                        to={`/services/${service.id}`}
                        className="px-2 py-2 rounded-lg text-sm text-slate-700 hover:bg-red-50 hover:text-[#92140C]"
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                )}

                {navLinks.slice(1).map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.to}
                    className={({ isActive }) =>
                      `px-3 py-2.5 rounded-lg hover:bg-red-50 hover:text-[#92140C] transition-colors flex items-center justify-between text-base ${isActive ? 'bg-red-50 text-[#92140C]' : ''}`
                    }
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 space-y-3">
              <Link
                to="/book-appointment"
                className="w-full py-3 rounded-xl bg-[#92140C] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]"
              >
                <Calendar className="w-4 h-4" />
                <span>BOOK APPOINTMENT</span>
              </Link>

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
