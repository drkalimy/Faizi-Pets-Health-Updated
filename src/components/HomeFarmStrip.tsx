import React from 'react';
import { Home, Truck, MapPin, Phone } from 'lucide-react';

/**
 * Home & Farm Visits feature strip.
 * Promotes the doctor's mobile veterinary services without reading like a paid ad.
 */
interface HomeFarmStripProps {
  onOpenBooking?: () => void;
}

export const HomeFarmStrip: React.FC<HomeFarmStripProps> = ({ onOpenBooking }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0F2C59] via-[#1E3A8A] to-[#0F2C59] border border-sky-900/40 shadow-xl">
        {/* Subtle decorative accents */}
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-sky-500/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute -bottom-20 -left-10 w-72 h-72 bg-red-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 px-6 sm:px-10 py-7 sm:py-8 grid lg:grid-cols-12 gap-6 items-center">
          {/* Icon + Headline */}
          <div className="lg:col-span-5 flex items-start gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
              <Home className="w-6 h-6 sm:w-7 sm:h-7 text-amber-400" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-white font-outfit tracking-tight leading-tight">
                Home & Farm Visits Available
              </h3>
              <p className="text-blue-100 text-sm mt-1.5 leading-relaxed">
                Expert veterinary care delivered to your doorstep — no clinic travel required for your pets or livestock.
              </p>
            </div>
          </div>

          {/* Services offered */}
          <div className="lg:col-span-4">
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {[
                'Home Consultations',
                'Farm Consultations',
                'Treatment & Care',
                'Vaccination Rounds',
                'Emergency Response',
                'Livestock Health Checks',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm font-semibold text-blue-50">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0"></span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action */}
          <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col gap-3 lg:justify-center">
            <button
              onClick={() => {
                if (onOpenBooking) {
                  onOpenBooking();
                } else {
                  const elem = document.getElementById('booking-form') || document.getElementById('booking');
                  if (elem) elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#92140C] hover:bg-[#7a100a] text-white font-bold text-xs transition-all shadow-md active:scale-95 cursor-pointer"
            >
              <MapPin className="w-4 h-4" />
              <span>REQUEST A HOME VISIT</span>
            </button>
            <a
              href="tel:+923397111786"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/15 transition-all"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>CALL 0339-7111786</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
