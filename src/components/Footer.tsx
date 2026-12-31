import React from 'react';
import { Link } from 'react-router-dom';
import { FaiziLogo } from './FaiziLogo';
import { SocialButtons } from './SocialButtons';

/**
 * Very small footer (master brief): logo + name, one short line,
 * social icons in one row, copyright. All site links live in the
 * grouped hamburger menu instead of long footer link lists.
 */
export const Footer: React.FC<{ onOpenBooking?: () => void }> = () => {
  return (
    <footer id="site-footer" className="paw-pattern border-t-4 border-[#92140C] bg-[#0F2C59] pb-[calc(7rem+env(safe-area-inset-bottom))] pt-8 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4 text-center sm:px-6 lg:px-8">
        <Link
          to="/"
          aria-label="Faizi Pets Health Clinic — home"
          className="inline-block rounded-2xl bg-white p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <FaiziLogo variant="horizontal" />
        </Link>
        <p className="max-w-md text-sm leading-relaxed text-slate-300">
          24/7 veterinary care in Bahria Town Phase 8, Rawalpindi.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-bold text-slate-300">
          {[['Emergency', '/emergency'], ['Doctors', '/doctors'], ['Microbiology', '/microbiology'], ['FAQ', '/faq'], ['Pricing', '/pricing'], ['Blog', '/blog']].map(([label, to]) => (
            <Link key={to} to={to} className="inline-flex min-h-11 items-center rounded-lg px-2.5 transition hover:text-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">{label}</Link>
          ))}
        </nav>
        <SocialButtons dark iconsOnly />
        <p className="text-xs font-medium text-slate-400">
          © {new Date().getFullYear()} Faizi Pets Health Clinic. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
