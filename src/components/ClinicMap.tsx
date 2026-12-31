import React, { useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

/**
 * Google Map pinned to the clinic's Place ID, zoomed in, lazy-loaded.
 * A branded fallback (address + Get Directions) sits behind the iframe so
 * the box is never empty while the map loads or if Google is unreachable.
 */
export const ClinicMap: React.FC<{ className?: string }> = ({ className = 'h-80 sm:h-[26rem]' }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#0F2C59] ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 pb-20 text-center text-white" aria-hidden="true">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#92140C] shadow-lg">
            <MapPin className="h-7 w-7" />
          </span>
          <p className="text-base font-black font-outfit">{CLINIC_INFO.name}</p>
          <p className="max-w-sm text-sm leading-relaxed text-slate-200">
            PLOT012-F1-A01, Service Road 2, Main Rafi Commercial, Phase 8 Bahria Town, Rawalpindi, 46300
          </p>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-300">Loading map…</p>
        </div>
      )}
      <iframe
        title="Faizi Pets Health Clinic location map, Bahria Town Phase 8 Rawalpindi"
        src={CLINIC_INFO.googleMapsEmbedUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        onLoad={() => setLoaded(true)}
        className={`relative ${loaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}
      />
      <a
        href={CLINIC_INFO.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-3 left-3 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#92140C] px-4 py-2.5 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#7a100a] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] focus-visible:ring-offset-2"
      >
        <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" /> Get Directions
      </a>
    </div>
  );
};
