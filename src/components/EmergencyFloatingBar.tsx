import React from 'react';
import { Link } from 'react-router-dom';
import { CLINIC_INFO } from '../data/clinicData';
import { Phone, Calendar, Navigation } from 'lucide-react';
import { WhatsAppIcon } from './SocialButtons';

/**
 * Sticky bottom action bar — always visible on every public page.
 * Call (phone icon, navy) · WhatsApp (brand glyph, WhatsApp green) ·
 * Book Visit (calendar icon, deep red). Every target is at least
 * 48px tall; the footer carries matching bottom padding so the bar
 * never covers footer content, and the back-to-top button sits
 * above it and hides when the footer is on screen (see App.tsx).
 */
export const EmergencyFloatingBar: React.FC<{ onOpenBooking?: () => void }> = () => {
  const base =
    'min-h-12 rounded-xl px-1.5 py-2.5 text-xs font-extrabold sm:px-2 sm:text-sm flex items-center justify-center gap-1.5 transition active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950';
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#071633]/95 px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] text-white shadow-2xl backdrop-blur-md sm:px-3 sm:pt-3 sm:pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-2">
        <a
          href={`tel:${CLINIC_INFO.phoneRaw}`}
          aria-label={`Call Faizi Pets Health Clinic at ${CLINIC_INFO.phone}`}
          className={`${base} flex-[1.25] border border-white/20 bg-[#0F2C59] text-white hover:bg-[#123a73]`}
        >
          <Phone className="h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
          <span className="whitespace-nowrap tracking-tight">
            <span className="hidden min-[420px]:inline">CALL </span>
            {CLINIC_INFO.phone}
          </span>
        </a>
        <a
          href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=Hello%20Faizi%20Pets%20Health%20Clinic,%20I%20need%20assistance.`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Faizi Pets Health Clinic on WhatsApp (opens in new tab)"
          className={`${base} flex-1 bg-[#25D366] text-[#0b2145] shadow-sm hover:brightness-95`}
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span className="whitespace-nowrap">WHATSAPP</span>
        </a>
        <Link
          to="/book-appointment"
          aria-label="Book an appointment at Faizi Pets Health Clinic"
          className={`${base} flex-1 bg-[#92140C] text-white shadow-md hover:bg-[#7a100a]`}
        >
          <Calendar className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">BOOK VISIT</span>
        </Link>
        <a
          href={CLINIC_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Get directions to Faizi Pets Health Clinic (opens in new tab)"
          className={`${base} hidden border border-white/20 bg-[#0F2C59] px-3 text-white hover:bg-[#123a73] md:flex`}
        >
          <Navigation className="h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
          <span>DIRECTIONS</span>
        </a>
      </div>
    </div>
  );
};
