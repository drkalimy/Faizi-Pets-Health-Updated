import React, { useEffect, useRef, useState } from 'react';
import { ClinicMap } from '../components/ClinicMap';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  FlaskConical,
  MapPin,
  Phone,
  Quote,
  Star,
  Wallet,
  Syringe,
  Truck,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { CLINIC_INFO, CLINIC_SERVICES, DOCTORS_INFO, TESTIMONIALS } from '../data/clinicData';
import { usePageMeta } from '../lib/seo';
import { WhatsAppIcon } from '../components/SocialButtons';

/**
 * Short homepage — exactly six sections, in order:
 * 1 Hero · 2 Services (photo cards) · 3 Doctors · 4 Why choose us ·
 * 5 Google reviews slider · 6 Visit us.
 * Microbiology, pricing, how-a-visit-works, blog, gallery and FAQ live on
 * their own pages (About / Book Appointment / Blog / Gallery) and are
 * linked from the menu and footer, so no content or SEO is lost.
 */

/** Service card photos (800x600 WebP, free stock via Pexels) keyed by service id. */
const SERVICE_PHOTOS: Record<string, { src: string; alt: string }> = {
  'home-farm-visits': { src: '/images/webp/home-visit.webp', alt: 'Veterinarian tending a cow and calf during a farm visit' },
  'treatment-consultation': { src: '/images/webp/gmb-consultation-doctor-cat.webp', alt: 'Veterinary consultation and treatment for a cat at Faizi Pets Health Clinic, Bahria Town Rawalpindi' },
  vaccination: { src: '/images/webp/vaccination.webp', alt: 'Veterinarian vaccinating a cat at the clinic' },
  deworming: { src: '/images/webp/deworming.webp', alt: 'Veterinarian giving oral deworming medicine to a cat' },
  grooming: { src: '/images/webp/grooming.webp', alt: 'Professional groomer trimming a small dog in a pet salon' },
  boarding: { src: '/images/webp/gmb-boarding-cages.webp', alt: 'Pet boarding cages with veterinary supervision at Faizi Pets Health Clinic, Rawalpindi' },
  'food-accessories': { src: '/images/webp/gmb-pharmacy-counter.webp', alt: 'Veterinary pharmacy counter with pet medicines at Faizi Pets Health Clinic near Islamabad' },
};

const SERVICE_LINES: Record<string, string> = {
  'home-farm-visits': 'Vet care at your home or farm',
  'treatment-consultation': 'Diagnosis, lab tests & treatment',
  vaccination: 'Cold-chain vaccines, 2–8°C',
  deworming: 'Worms, fleas, ticks & ear mites',
  grooming: 'Baths, haircuts & nail trimming',
  boarding: 'Safe overnight pet stays',
  'food-accessories': 'Medicines, food & supplies',
};

const WHY_POINTS = [
  { icon: Clock, title: 'Open 24/7', text: 'Day and night, every day', image: '/images/webp/clinic-location.webp', alt: 'Faizi Pets Health Clinic in Bahria Town Phase 8, open day and night' },
  { icon: FlaskConical, title: 'In-house lab diagnostics', text: 'Diagnosis before treatment', image: '/images/webp/lab-diagnostics.webp', alt: 'Laboratory diagnostics with pet samples at Faizi Pets Health Clinic' },
  { icon: Syringe, title: 'Cold-chain vaccines', text: 'Kept at 2–8°C, always', image: '/images/webp/cold-chain.webp', alt: 'Cold-chain vaccine fridge keeping pet vaccines at 2 to 8 degrees' },
  { icon: Truck, title: 'Home & farm visits', text: 'Care at your doorstep', image: '/images/webp/farm-visit.webp', alt: 'Veterinarian examining a goat during a farm visit' },
];

const focusRing =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] focus-visible:ring-offset-2';

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl font-black tracking-tight text-slate-900 font-outfit sm:text-2xl">
      <span aria-hidden="true" className="mb-2 block h-1 w-12 rounded-full bg-gradient-to-r from-[#0F2C59] via-[#92140C] to-amber-400" />
      {children}
    </h2>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || undefined;
  const [review, setReview] = useState(0);
  const reviewTouchX = useRef<number | null>(null);

  usePageMeta({
    title: '24/7 Vet in Bahria Town Rawalpindi | Faizi Pets Health Clinic',
    description:
      'Faizi Pets Health Clinic is a 24/7 vet clinic in Bahria Safari Valley, Phase 8 Bahria Town, Rawalpindi — emergency care, cold-chain vaccination, grooming, boarding and home & farm visits. Call 0339-7111786.',
    path: '/',
  });

  // Legacy /?service=... links preselect the booking form on its own page.
  useEffect(() => {
    if (preselectedService) {
      navigate(`/book-appointment?service=${encodeURIComponent(preselectedService)}`, {
        replace: true,
      });
    }
  }, [preselectedService, navigate]);

  const goReview = (i: number) =>
    setReview(((i % TESTIMONIALS.length) + TESTIMONIALS.length) % TESTIMONIALS.length);
  const active = TESTIMONIALS[review];

  return (
    <>
      <SeoHead activeService={null} />

      {/* 1 — Hero */}
      <section aria-label="Faizi Pets Health Clinic" className="paw-pattern bg-[#0F2C59] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-5 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-2 lg:px-8">
          <div className="min-w-0">
            <h1 className="break-words text-3xl font-black leading-tight tracking-tight font-outfit sm:text-5xl">
              Faizi Pets Health Clinic
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
              24/7 veterinary care in Bahria Town Phase 8, Rawalpindi — led by Dr. Kalimullah
              Khan (DVM, M.Phil, PhD).
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#92140C] px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-red-800 ${focusRing}`}
              >
                <Phone className="h-4 w-4" aria-hidden="true" /> Call {CLINIC_INFO.phone}
              </a>
              <a
                href={CLINIC_INFO.socialLinks.whatsapp}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-extrabold text-slate-900 transition hover:brightness-95 ${focusRing}`}
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
          <img
            src="/images/webp/gmb-hero-reception-staff.webp"
            alt="Reception and pet supplies shop inside Faizi Pets Health Clinic, Bahria Town Phase 8, Rawalpindi"
            width={1200}
            height={900}
            fetchPriority="high"
            decoding="async"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl"
          />
        </div>
      </section>

      {/* 2 — Services */}
      <section id="services" aria-labelledby="home-services" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <div id="home-services">
            <SectionHeading>Our services</SectionHeading>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {CLINIC_SERVICES.map((service) => (
              <li key={service.id} className="min-w-0">
                <Link
                  to={`/services/${service.id}`}
                  className={`flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:border-red-200 hover:shadow-lg ${focusRing}`}
                >
                  <img
                    src={SERVICE_PHOTOS[service.id]?.src}
                    alt={SERVICE_PHOTOS[service.id]?.alt || `${service.title} at Faizi Pets Health Clinic`}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <span className="flex flex-1 flex-col gap-1 p-3.5 sm:p-4">
                    <span className="break-words text-base font-black leading-snug text-slate-900 font-outfit sm:text-lg">
                      {service.title}
                    </span>
                    <span className="break-words text-xs leading-snug text-slate-500 sm:text-sm">
                      {SERVICE_LINES[service.id] ?? service.subtitle}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
            <li className="min-w-0">
              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                aria-label="Call Faizi Pets Health Clinic for 24/7 emergency care"
                className={`flex h-full flex-col overflow-hidden rounded-3xl border border-red-200 bg-white shadow-sm transition hover:border-red-300 hover:shadow-lg ${focusRing}`}
              >
                <img
                  src="/images/webp/emergency.webp"
                  alt="Dog receiving emergency IV treatment at the veterinary clinic"
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <span className="flex flex-1 flex-col gap-1 p-3.5 sm:p-4">
                  <span className="break-words text-base font-black leading-snug text-[#92140C] font-outfit sm:text-lg">
                    24/7 Emergency Care
                  </span>
                  <span className="break-words text-xs leading-snug text-slate-500 sm:text-sm">
                    Day and night, call anytime
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* 3 — Doctors */}
      <section aria-labelledby="home-doctors" className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <div id="home-doctors">
            <SectionHeading>Director of Faizi Pets</SectionHeading>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-3 lg:mx-auto lg:max-w-3xl">
            {DOCTORS_INFO.map((doctor) => (
              <li
                key={doctor.id}
                className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <img
                  src={doctor.image}
                  alt={`${doctor.name} at Faizi Pets Health Clinic, Bahria Town Rawalpindi`}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-3.5">
                  <h3 className="break-words text-sm font-extrabold leading-snug text-slate-900 sm:text-base">
                    {doctor.name}
                  </h3>
                  <p className="mt-1 break-words text-xs leading-relaxed text-slate-500">
                    {doctor.degrees.map((d) => d.abbr).join(' · ')}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4 — Why choose us */}
      <section aria-labelledby="home-why" className="paw-pattern bg-[#0F2C59] text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <h2
            id="home-why"
            className="text-xl font-black tracking-tight font-outfit sm:text-2xl"
          >
            Why choose Faizi Pets
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {WHY_POINTS.map((point) => (
              <li
                key={point.title}
                className="min-w-0 overflow-hidden rounded-2xl bg-white/10"
              >
                <img src={point.image} alt={point.alt} width={800} height={600} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" />
                <span className="flex items-start gap-2.5 p-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber-300">
                  <point.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block break-words text-sm font-extrabold leading-snug">
                    {point.title}
                  </span>
                  <span className="mt-0.5 block break-words text-xs leading-snug text-slate-300">
                    {point.text}
                  </span>
                </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 — Google reviews slider */}
      <section aria-labelledby="home-reviews" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <div className="flex items-center justify-between gap-3">
            <div id="home-reviews">
              <SectionHeading>Google reviews</SectionHeading>
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => goReview(review - 1)}
                aria-label="Previous review"
                className={`flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:bg-slate-50 ${focusRing}`}
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goReview(review + 1)}
                aria-label="Next review"
                className={`flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:bg-slate-50 ${focusRing}`}
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
          <figure
            className="brand-card mt-4 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-5 touch-pan-y"
            onTouchStart={(e) => {
              reviewTouchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (reviewTouchX.current === null) return;
              const dx = e.changedTouches[0].clientX - reviewTouchX.current;
              if (dx <= -40) goReview(review + 1);
              else if (dx >= 40) goReview(review - 1);
              reviewTouchX.current = null;
            }}
          >
            <Quote className="h-7 w-7 text-[#92140C]/25" aria-hidden="true" />
            <div className="mt-1 flex gap-0.5" aria-label={`${active.stars} star Google review`}>
              {Array.from({ length: active.stars ?? 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="mt-2 line-clamp-4 break-words text-sm leading-relaxed text-slate-700">
              “{active.text}”
            </blockquote>
            <figcaption className="mt-3 text-sm font-extrabold text-slate-900">
              {active.name}
              <span className="ml-2 text-xs font-semibold text-slate-400">Google review</span>
            </figcaption>
          </figure>
          <p className="mt-3 text-center text-sm">
            <a
              href={CLINIC_INFO.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-11 items-center font-extrabold text-[#0F2C59] underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-[#92140C] ${focusRing}`}
            >
              ★ 5.0 · 48 Google reviews — read on Google
            </a>
          </p>
          <div className="mt-3 flex justify-center gap-1.5" aria-label="Choose review">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => goReview(i)}
                aria-label={`Review ${i + 1} of ${TESTIMONIALS.length}`}
                aria-current={i === review}
                className={`flex h-11 min-w-11 items-center justify-center rounded-full ${focusRing}`}
              >
                <span aria-hidden="true" className={`block h-2.5 rounded-full transition-all ${i === review ? 'w-6 bg-[#92140C]' : 'w-2.5 bg-slate-300'}`} />
              </button>
            ))}
          </div>
        </div>
      </section>


      {/* Pricing — compact honest band (full detail on /pricing) */}
      <section aria-labelledby="home-pricing" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="brand-card flex flex-col items-start gap-3 rounded-3xl border border-amber-200 bg-amber-50 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0F2C59] text-amber-300 shadow-md">
                <Wallet className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 id="home-pricing" className="break-words text-lg font-black text-slate-900 font-outfit">
                Honest pricing, no surprises
              </h2>
              <p className="mt-1 break-words text-sm leading-relaxed text-slate-600">
                We explain the problem and the cost first, and start treatment only after your
                approval. Send your pet's photo or video on WhatsApp for a price estimate.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent('Hello Faizi Pets Health Clinic, please give me a price estimate. I am sending my pet photo/video.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-extrabold text-slate-900 transition hover:brightness-95 ${focusRing}`}
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp estimate
              </a>
              <Link
                to="/pricing"
                className={`inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-extrabold text-slate-800 transition hover:border-red-200 hover:text-[#92140C] ${focusRing}`}
              >
                Pricing details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6 — Visit us */}
      <section id="visit-us" aria-labelledby="home-visit" className="scroll-mt-24 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <div id="home-visit">
            <SectionHeading>Visit us</SectionHeading>
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div className="brand-card min-w-0 rounded-3xl border border-slate-200 bg-white p-5">
              <p className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#92140C]" aria-hidden="true" />
                <span className="min-w-0 break-words">{CLINIC_INFO.fullAddress}</span>
              </p>
              <p className="mt-3 flex items-center gap-2 text-sm font-bold text-amber-800">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" /> Open 24/7 — day and night
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`tel:${CLINIC_INFO.phoneRaw}`}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0F2C59] px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#143a73] ${focusRing}`}
                >
                  <Phone className="h-4 w-4" aria-hidden="true" /> {CLINIC_INFO.phone}
                </a>
                <a
                  href={CLINIC_INFO.socialLinks.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-extrabold text-slate-900 transition hover:brightness-95 ${focusRing}`}
                >
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </div>
            <ClinicMap className="h-64 lg:h-full lg:min-h-64" />
          </div>
        </div>
      </section>
    </>
  );
}
