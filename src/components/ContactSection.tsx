import React from 'react';
import { ClinicMap } from './ClinicMap';
import { CLINIC_INFO } from '../data/clinicData';
import { SocialButtons, WhatsAppIcon } from './SocialButtons';
import { MapPin, Phone, Clock, Navigation, Mail, ExternalLink, ShieldCheck } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-[#F8FAFC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold bg-brand-50 text-brand-800 uppercase tracking-widest border border-brand-200">
            <MapPin className="w-3.5 h-3.5" />
            Find Us in Rawalpindi
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 font-outfit tracking-tight">
            Contact & <span className="text-[#92140C]">Location</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            We are located at PLOT012-F1-A01, Service Road 2, Main Rafi Commercial, Phase 8 Bahria Town, Rawalpindi. Open 24 hours a day for routine visits and emergencies.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Address Card */}
            <div className="brand-card bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-[#92140C] flex items-center justify-center font-bold">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg font-outfit">Hospital Address</h3>
                <p className="text-slate-600 text-sm mt-1">
                  {CLINIC_INFO.fullAddress}
                </p>
              </div>
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-xs font-bold text-[#92140C] hover:underline"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions on Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Phone & WhatsApp Card */}
            <div className="brand-card bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-[#0F2C59] flex items-center justify-center font-bold">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg font-outfit">24/7 Helpline & WhatsApp</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  <a
                    href={`tel:${CLINIC_INFO.phoneRaw}`}
                    className="inline-flex min-h-11 items-center px-4 py-2.5 rounded-xl bg-[#0F2C59] text-white font-bold text-xs hover:bg-slate-900 transition-all flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call {CLINIC_INFO.phone}</span>
                  </a>
                  <a
                    href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center px-4 py-2.5 rounded-xl bg-[#25D366] text-[#0b2145] font-bold text-xs hover:brightness-95 transition-all flex items-center gap-1.5"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>WhatsApp Chat</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Social Card */}
            <div className="brand-card bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
              <h3 className="font-bold text-slate-900 text-lg font-outfit">Follow Faizi Pets Health Clinic</h3>
              <p className="text-slate-600 text-sm">Pet care updates, clinic news and quick WhatsApp chat.</p>
              <SocialButtons />
            </div>

            {/* Hours Card */}
            <div className="brand-card bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg font-outfit">Operating Hours</h3>
                <div className="mt-2 text-xs space-y-1">
                  <div className="flex justify-between font-bold text-amber-800">
                    <span>Monday - Sunday (All Days)</span>
                    <span>24 Hours Open</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Emergency & Trauma</span>
                    <span>Always Open</span>
                  </div>
                  <div className="flex justify-between gap-3 text-slate-500">
                    <span>Phone & WhatsApp</span>
                    <span>{CLINIC_INFO.phone}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps Embed */}
          <div className="brand-card lg:col-span-7 bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-xl space-y-4">
            <div className="flex items-center justify-between px-2">
              <span className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <Navigation className="w-4 h-4 text-[#92140C]" />
                <span>Google Maps Location</span>
              </span>
              <span className="text-[10px] bg-amber-100 text-amber-900 font-extrabold px-2.5 py-0.5 rounded-full">
                Bahria Safari Valley Phase 8
              </span>
            </div>

            {/* Responsive Map Container */}
            <ClinicMap className="h-80 sm:h-96" />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 px-2">
              <p className="text-xs text-slate-500 font-medium">
                📍 PLOT012-F1-A01, Service Road 2, Main Rafi Commercial, Phase 8 Bahria Town, Rawalpindi 46300.
              </p>
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center px-4 py-2.5 rounded-xl bg-[#92140C] text-white font-bold text-xs hover:bg-[#7a100a] transition-all flex items-center gap-1.5 shadow-xs"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>OPEN IN GOOGLE MAPS APP</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
