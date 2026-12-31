import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Home, PawPrint } from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import { focusRing } from './shared';
import { BrandCtaBand } from '../components/BrandSections';

export default function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found | Faizi Pets Health Clinic',
    description: 'The page you are looking for could not be found at Faizi Pets Health Clinic.',
  });
  return (
    <div className="bg-[#F8FAFC] px-4 py-16 sm:py-24">
      <div className="brand-card mx-auto max-w-xl rounded-3xl border border-slate-100 bg-white px-6 py-14 text-center shadow-xl sm:px-10">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-red-50 text-[#92140C]">
          <PawPrint className="h-8 w-8" aria-hidden="true" />
        </span>
        <p className="mt-5 text-xs font-extrabold uppercase tracking-widest text-slate-400">Error 404</p>
        <h1 className="mt-2 text-3xl font-black text-slate-900 font-outfit sm:text-4xl">Page not found</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          The page you are looking for may have moved. Head back home, browse our services, or book an
          appointment — we are open 24/7.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className={`inline-flex items-center gap-2 rounded-xl bg-[#0F2C59] px-5 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-[#123a73] active:scale-95 ${focusRing}`}
          >
            <Home className="h-4 w-4" /> Go Home
          </Link>
          <Link
            to="/book-appointment"
            className={`inline-flex items-center gap-2 rounded-xl bg-[#92140C] px-5 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-[#7a100a] active:scale-95 ${focusRing}`}
          >
            <Calendar className="h-4 w-4" /> Book Appointment
          </Link>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-4xl">
        <BrandCtaBand />
      </div>
    </div>
  );
}
