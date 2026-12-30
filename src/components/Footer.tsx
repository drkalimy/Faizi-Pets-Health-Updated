import React from 'react';
import { Link } from 'react-router-dom';
import { FaiziLogo } from './FaiziLogo';
import { CLINIC_INFO, CLINIC_SERVICES } from '../data/clinicData';
import { MapPin, Phone, MessageSquare, Clock, Heart, ShieldCheck, ExternalLink } from 'lucide-react';

interface FooterProps {
  onOpenBooking?: () => void;
}

export const Footer: React.FC<FooterProps> = () => {
  return (
    <footer className="bg-[#0F2C59] text-white pt-16 pb-24 lg:pb-12 border-t-4 border-[#92140C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" aria-label="Faizi Pets Health Clinic — home" className="inline-block bg-white p-2.5 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
              <FaiziLogo variant="horizontal" />
            </Link>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-sm">
              Faizi Pets Health Clinic is a premier 24/7 veterinary hospital in Bahria Safari Valley, Phase 8 Bahria Town, Rawalpindi. Microbiologically-driven diagnostics, cold-chain vaccines, soft tissue surgery, grooming, and luxury boarding led by Dr. Kalimullah Khan.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={CLINIC_INFO.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 w-11 rounded-full bg-blue-900/80 border border-blue-700 hover:bg-white hover:text-[#0F2C59] transition-all flex items-center justify-center text-xs font-bold"
                aria-label="Facebook"
              >
                FB
              </a>
              <a
                href={CLINIC_INFO.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 w-11 rounded-full bg-blue-900/80 border border-blue-700 hover:bg-white hover:text-[#0F2C59] transition-all flex items-center justify-center text-xs font-bold"
                aria-label="Instagram"
              >
                IG
              </a>
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 w-11 rounded-full bg-emerald-600/90 border border-emerald-500 hover:bg-emerald-500 transition-all flex items-center justify-center text-white text-xs font-bold"
                aria-label="WhatsApp"
              >
                WA
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400 font-outfit">Quick Navigation</h4>
            <ul className="space-y-2 text-xs text-slate-300 font-medium">
              <li><Link to="/" className="hover:text-amber-300 transition-colors">Home Page</Link></li>
              <li><Link to="/#services" className="hover:text-amber-300 transition-colors">Veterinary Services</Link></li>
              <li><Link to="/about" className="hover:text-amber-300 transition-colors">About & Our Doctors</Link></li>
              <li><Link to="/blog" className="hover:text-amber-300 transition-colors">Pet Care Blog</Link></li>
              <li><Link to="/gallery" className="hover:text-amber-300 transition-colors">Clinic Photo Tour</Link></li>
              <li><Link to="/book-appointment" className="hover:text-amber-300 transition-colors">Book an Appointment</Link></li>
              <li><Link to="/contact" className="hover:text-amber-300 transition-colors">Contact & Location</Link></li>
              <li><Link to="/#faq" className="hover:text-amber-300 transition-colors">FAQs & Support</Link></li>
            </ul>
          </div>

          {/* Veterinary Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400 font-outfit">Core Services</h4>
            <ul className="space-y-2 text-xs text-slate-300 font-medium">
              {CLINIC_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link to={`/services/${service.id}`} className="hover:text-amber-300 transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400 font-outfit">Hospital Location</h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{CLINIC_INFO.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="hover:underline font-bold text-white">{CLINIC_INFO.phoneFormatted}</a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-bold text-emerald-300">24/7 Always Open</span>
              </div>
              <Link
                to="/book-appointment"
                className="mt-2 px-4 py-2 rounded-xl bg-[#92140C] text-white font-bold text-xs hover:bg-red-800 transition-all w-full cursor-pointer flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                BOOK APPOINTMENT NOW
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-blue-900/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-medium">
          <p>© {new Date().getFullYear()} Faizi Pets Health Clinic. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            <span>Healing Hands For Pets</span>
            <span>•</span>
            <span>{CLINIC_INFO.address}</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
