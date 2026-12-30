import React from 'react';
import { CLINIC_INFO, DOCTOR_INFO } from '../data/clinicData';
import { Calendar, Phone, MessageSquare, ShieldCheck, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section id="home" className="relative pt-4 pb-10 lg:pt-8 lg:pb-14 overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-[#F1F5F9] to-[#F8FAFC]">
      {/* Decorative subtle background accents */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-sky-100/40 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* Left Column: Headline & Action Buttons */}
          <div className="lg:col-span-7 space-y-5 text-left">
            
            {/* Top Pill Tags */}
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold bg-sky-100 text-sky-800 uppercase tracking-wider border border-sky-200">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-700" />
                Microbiology-led pet clinic
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300 uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                OPEN 24/7 ALL DAYS
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight font-outfit leading-[1.12]">
              Veterinary Medicine <span className="text-[#92140C] font-serif font-normal italic">&amp; Surgery.</span>
              <span className="block text-[#0F2C59]">Diagnostic Accuracy &amp; Care.</span>
            </h1>

            {/* Description */}
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed max-w-2xl font-sans">
              We are <strong className="text-slate-900">{CLINIC_INFO.displayName}</strong> in Bahria Town Phase 8, Rawalpindi — open day and night for consultations, surgery, vaccination, deworming, grooming and boarding. Care is led by veterinary microbiologist <strong className="text-slate-900">{DOCTOR_INFO.name}</strong> ({DOCTOR_INFO.degrees.map(d => d.abbr).join(', ')}), so treatment starts with a proper diagnosis, not a guess.
            </p>

            {/* Feature Bullets */}
            <div className="grid sm:grid-cols-2 gap-2.5 py-1 text-sm text-slate-800 font-medium">
              <div className="flex items-center gap-2 bg-white/70 backdrop-blur-xs p-2.5 rounded-xl border border-slate-200/80 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Vaccines kept cold, 2°C–8°C</span>
              </div>
              <div className="flex items-center gap-2 bg-white/70 backdrop-blur-xs p-2.5 rounded-xl border border-slate-200/80 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Clean, fresh-air clinic</span>
              </div>
              <div className="flex items-center gap-2 bg-white/70 backdrop-blur-xs p-2.5 rounded-xl border border-slate-200/80 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Open 24/7 for emergencies</span>
              </div>
              <div className="flex items-center gap-2 bg-white/70 backdrop-blur-xs p-2.5 rounded-xl border border-slate-200/80 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Grass play lawn for boarders</span>
              </div>
            </div>

            {/* Call To Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onOpenBooking}
                className="min-h-11 px-6 py-3.5 rounded-xl bg-[#92140C] hover:bg-[#7a100a] text-white font-extrabold text-sm shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2.5 active:scale-95 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book an appointment</span>
              </button>

              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=Hello%20Faizi%20Pets%20Health%20Clinic,%20I%20would%20like%20to%20book%20an%20appointment%20or%20inquire%20about%20services.`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 active:scale-95"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp us</span>
              </a>

              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="min-h-11 px-5 py-3.5 rounded-xl border-2 border-[#0F2C59] text-[#0F2C59] hover:bg-[#0F2C59] hover:text-white font-bold text-sm transition-all duration-200 flex items-center gap-2 bg-white shadow-2xs"
              >
                <Phone className="w-4 h-4" />
                <span>Call the clinic</span>
              </a>
            </div>

            {/* Address Banner */}
            <div className="pt-1 flex items-center gap-2 text-xs text-slate-600 font-semibold">
              <MapPin className="w-4 h-4 text-[#92140C] shrink-0" />
              <span>{CLINIC_INFO.address}</span>
            </div>

          </div>

          {/* Right Column: Doctor Feature Card & Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Doctor Main Presentation Card */}
              <div className="relative bg-white rounded-3xl p-5 shadow-2xl border border-slate-200/90 overflow-hidden">
                {/* Top Badge Overlay */}
                <div className="absolute top-4 right-4 bg-amber-500 text-slate-950 font-black text-[10px] tracking-wider uppercase px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  OPEN 24/7
                </div>

                {/* Doctor Image Showcase */}
                <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 mb-4 group">
                  <img
                    src="/images/webp/doctor-hero.webp"
                    alt="Dr. Kalimullah Khan, PhD Microbiology, at Faizi Pets Health Clinic — 24/7 veterinary clinic in Bahria Town Phase 8, Rawalpindi"
                    width={800}
                    height={600}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-72 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Floating Doctor Name Overlay */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/90 via-slate-900/60 to-transparent p-4 text-white">
                    <p className="text-xs font-semibold text-amber-300 tracking-wider uppercase">Led by {DOCTOR_INFO.name}</p>
                    <h3 className="text-xl font-black font-outfit text-white">{CLINIC_INFO.name}</h3>
                    <p className="text-xs text-slate-200 font-medium">Bahria Town Phase 8, Rawalpindi — open day &amp; night</p>
                  </div>
                </div>

                {/* Academic Credentials Badges */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500 border-b border-slate-100 pb-2">
                    <span>Qualifications</span>
                    <span className="text-[#92140C] font-bold">16 years of experience</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-red-50/80 p-2.5 rounded-xl border border-red-100">
                      <span className="block font-black text-[#92140C] text-sm font-outfit">DVM</span>
                      <span className="text-[10px] text-slate-600 font-medium">UAF</span>
                    </div>
                    <div className="bg-blue-50/80 p-2.5 rounded-xl border border-blue-100">
                      <span className="block font-black text-[#0F2C59] text-sm font-outfit">M.Phil</span>
                      <span className="text-[10px] text-slate-600 font-medium">Physiology (UVAS)</span>
                    </div>
                    <div className="bg-emerald-50/80 p-2.5 rounded-xl border border-emerald-100">
                      <span className="block font-black text-emerald-800 text-sm font-outfit">PhD</span>
                      <span className="text-[10px] text-slate-600 font-medium">Microbiology</span>
                    </div>
                  </div>

                  {/* Doctor Quote */}
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 italic">
                    "{DOCTOR_INFO.consultationPhilosophy}"
                  </div>
                </div>

                {/* Floating 24/7 Status Badge on Card Corner */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-700">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></div>
                    <span>Clinic status: <strong className="text-emerald-700">Open now — 24/7</strong></span>
                  </div>
                  <a href="#doctor" className="inline-flex min-h-11 items-center text-[#92140C] hover:underline text-xs font-bold">Meet our doctors →</a>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
