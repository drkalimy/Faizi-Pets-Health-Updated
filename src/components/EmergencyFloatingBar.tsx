import React from 'react';
import { Link } from 'react-router-dom';
import { CLINIC_INFO } from '../data/clinicData';
import { Phone, MessageSquare, Calendar, Navigation } from 'lucide-react';

interface FloatingBarProps {
  onOpenBooking?: () => void;
}

export const EmergencyFloatingBar: React.FC<FloatingBarProps> = () => {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-slate-950/90 backdrop-blur-md text-white border-t border-slate-800 px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] sm:px-3 sm:pt-3 sm:pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-2xl">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
        
        {/* Call CTA */}
        <a
          href={`tel:${CLINIC_INFO.phoneRaw}`}
          className="flex-[1.25] min-h-11 py-2.5 px-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all active:scale-95 border border-slate-700"
        >
          <Phone className="w-4 h-4 text-amber-400" />
          <span className="hidden xs:inline">CALL</span>
          <span className="whitespace-nowrap text-[11px] sm:text-sm tracking-tight">0339-7111786</span>
        </a>

        {/* WhatsApp CTA */}
        <a
          href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=Hello%20Dr.%20Faizi%20Pets%20Health%20Clinic,%20I%20need%20assistance.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-h-11 py-2.5 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all active:scale-95 shadow-sm"
        >
          <MessageSquare className="w-4 h-4" />
          <span className="whitespace-nowrap">WHATSAPP</span>
        </a>

        {/* Book Appointment CTA */}
        <Link
          to="/book-appointment"
          className="flex-1 min-h-11 py-2.5 px-2 rounded-xl bg-[#92140C] hover:bg-[#7a100a] text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all active:scale-95 shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Calendar className="w-4 h-4" />
          <span className="whitespace-nowrap">BOOK VISIT</span>
        </Link>

        {/* Get Directions CTA */}
        <a
          href={CLINIC_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex min-h-11 py-2.5 px-3 rounded-xl bg-[#0F2C59] hover:bg-blue-900 text-white font-bold text-xs items-center justify-center gap-1.5 transition-all active:scale-95 border border-blue-800"
        >
          <Navigation className="w-4 h-4 text-amber-300" />
          <span>DIRECTIONS</span>
        </a>

      </div>
    </div>
  );
};
