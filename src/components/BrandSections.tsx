import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BedDouble,
  BookOpen,
  CalendarCheck,
  Calculator,
  Clock,
  FlaskConical,
  HeartPulse,
  MapPin,
  MessageSquare,
  Navigation,
  PawPrint,
  Phone,
  ShieldCheck,
  Stethoscope,
  Syringe,
  Truck,
  Wallet,
  ClipboardCheck,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import consultationRoom from '../assets/gallery/consultation-room.jpg';

/**
 * Branded Faizi Pets sections (competitor-benchmarked: why-choose, how a
 * visit works, emergency band, service area, pet-care tips, visit cards).
 * Every claim here comes from src/data/clinicData.ts — no invented stats,
 * ratings, prices or branches. All links are internal routes or the
 * clinic's own phone / WhatsApp / Google Maps listing.
 */

const focusRing =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] focus-visible:ring-offset-2';
const focusRingLight =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2C59]';

const whatsappHref = (text: string) =>
  `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest ${
        light
          ? 'border border-amber-300/40 bg-amber-400/10 text-amber-300'
          : 'border border-sky-200 bg-sky-100 text-sky-700'
      }`}
    >
      <PawPrint className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {children}
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2
        className={`mt-4 break-words text-3xl font-black tracking-tight font-outfit sm:text-4xl ${
          light ? 'text-white' : 'text-slate-900'
        }`}
      >
        {title} <span className={light ? 'text-amber-400' : 'text-[#92140C]'}>{highlight}</span>
      </h2>
      {description && (
        <p className={`mt-3 text-base leading-relaxed sm:text-lg ${light ? 'text-sky-100' : 'text-slate-600'}`}>
          {description}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Why choose Faizi Pets                                               */
/* ------------------------------------------------------------------ */

const WHY_CARDS = [
  {
    icon: Clock,
    title: 'Open 24/7, day and night',
    text: 'Faizi Pets Health Clinic is open 24 hours a day, 7 days a week — for routine visits and late-night pet emergencies alike.',
    to: '/contact',
    linkLabel: 'Visit & contact details',
  },
  {
    icon: FlaskConical,
    title: 'PhD microbiology-led diagnostics',
    text: 'Laboratory diagnostics and soft tissue surgery led by Dr. Kalimullah Khan (DVM UAF, M.Phil UVAS, PhD Microbiology QAU, 16 years of experience), with Dr. Zabaat Faizi (DVM, MPhil Animal Nutrition).',
    to: '/services/treatment-consultation',
    linkLabel: 'Treatment & consultation',
  },
  {
    icon: Syringe,
    title: 'Cold-chain vaccination',
    text: 'Core and rabies vaccines for dogs and cats are stored under strict 2°C–8°C temperature control to protect their efficacy.',
    to: '/services/vaccination',
    linkLabel: 'Vaccination & immunization',
  },
  {
    icon: Truck,
    title: 'Home & farm visits',
    text: 'Consultation, treatment and vaccination at your home or farm — ideal for pets that stress during travel and for farm animals.',
    to: '/services/home-farm-visits',
    linkLabel: 'Home & farm visits',
  },
  {
    icon: BedDouble,
    title: 'Boarding with veterinary oversight',
    text: 'Climate-controlled pet boarding with daily exercise and round-the-clock veterinary supervision while you are away.',
    to: '/services/boarding',
    linkLabel: 'Pet boarding & care',
  },
  {
    icon: MapPin,
    title: 'In Bahria Town Phase 8',
    text: 'On Commercial Dr, Bahria Safari Valley, Phase 8 Bahria Town, Rawalpindi — opposite Dominion Mall and easy to reach.',
    to: '/contact',
    linkLabel: 'Find the clinic',
  },
];

export function WhyChooseFaizi({ compact = false }: { compact?: boolean }) {
  if (compact) {
    // Slim trust strip for inner pages that already end with a booking CTA.
    return (
      <section aria-label="Why pet owners choose Faizi Pets Health Clinic" className="min-w-0">
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="break-words text-xl font-black text-slate-900 font-outfit sm:text-2xl">
            Why pet owners choose <span className="text-[#92140C]">Faizi Pets</span>
          </h2>
          <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CARDS.slice(0, 4).map((card) => (
              <li key={card.title} className="flex min-w-0 items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-[#92140C]">
                  <card.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block break-words text-sm font-extrabold text-slate-900">{card.title}</span>
                  <Link
                    to={card.to}
                    className={`mt-0.5 inline-flex min-h-11 items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#0F2C59] hover:text-[#92140C] sm:min-h-0 sm:py-1 ${focusRing}`}
                  >
                    {card.linkLabel} <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section id="why-faizi-pets" aria-labelledby="why-faizi-heading" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="why-faizi-heading">
          <SectionHeading
            eyebrow="Why Faizi Pets"
            title="Why pet owners choose"
            highlight="Faizi Pets Health Clinic"
            description="A 24/7 veterinary clinic in Bahria Town Rawalpindi for dogs, cats, birds, rabbits and exotic pets — with farm-animal consultation when required."
          />
        </div>
        <figure className="mx-auto mt-10 max-w-2xl overflow-hidden rounded-3xl border border-slate-100 shadow-sm">
          <img src="/images/doctor/doctor2.jpg" alt="Veterinary doctor at Faizi Pets Health Clinic, 24/7 vet in Bahria Town Rawalpindi" width={1024} height={819} loading="lazy" className="h-56 w-full object-cover object-top sm:h-72" />
        </figure>
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CARDS.map((card) => (
            <article
              key={card.title}
              className="flex min-w-0 flex-col rounded-3xl border border-slate-100 bg-[#F8FAFC] p-6 shadow-sm transition hover:shadow-xl sm:p-7"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F2C59] text-amber-300">
                <card.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 break-words text-lg font-black text-slate-900 font-outfit">{card.title}</h3>
              <p className="mt-2 flex-1 break-words text-sm leading-relaxed text-slate-600">{card.text}</p>
              <Link
                to={card.to}
                className={`mt-4 inline-flex min-h-11 items-center gap-1.5 self-start text-xs font-extrabold uppercase tracking-wider text-[#92140C] hover:text-[#7a100a] ${focusRing}`}
              >
                {card.linkLabel} <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* How a visit works                                                   */
/* ------------------------------------------------------------------ */

const VISIT_STEPS = [
  {
    icon: CalendarCheck,
    title: 'Book your visit',
    text: 'Book online, call, or message us on WhatsApp. The clinic is open 24/7, so you can reach us whenever your pet needs care.',
  },
  {
    icon: Stethoscope,
    title: 'Consultation & diagnosis',
    text: 'Your pet is examined and, where needed, diagnostic testing helps identify the underlying cause before treatment begins.',
  },
  {
    icon: HeartPulse,
    title: 'Treatment plan',
    text: 'We explain the findings and agree a clear treatment plan with you — from medication and vaccination to grooming or boarding.',
  },
  {
    icon: MessageSquare,
    title: 'Follow-up on WhatsApp',
    text: 'Stay in touch after the visit. Message us on WhatsApp with questions about recovery, boosters or your next appointment.',
  },
];

export function HowVisitWorks() {
  return (
    <section id="how-a-visit-works" aria-labelledby="how-visit-heading" className="bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="how-visit-heading">
          <SectionHeading
            eyebrow="How a visit works"
            title="Your pet's visit,"
            highlight="step by step"
            description="From booking to follow-up, here is what to expect when you bring your pet to Faizi Pets in Bahria Town Phase 8, Rawalpindi."
          />
        </div>
        <ol className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VISIT_STEPS.map((step, index) => (
            <li
              key={step.title}
              className="relative min-w-0 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute right-5 top-5 text-4xl font-black text-slate-100 font-outfit"
              >
                {index + 1}
              </span>
              <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#92140C]">
                <step.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="relative mt-4 break-words text-lg font-black text-slate-900 font-outfit">
                <span className="sr-only">Step {index + 1}: </span>
                {step.title}
              </h3>
              <p className="relative mt-2 break-words text-sm leading-relaxed text-slate-600">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            to="/book-appointment"
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#92140C] px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#7a100a] active:scale-95 ${focusRing}`}
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" /> Book an Appointment
          </Link>
          <a
            href={whatsappHref('Hello Faizi Pets Health Clinic, I would like to book a visit for my pet.')}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-emerald-500 active:scale-95 ${focusRing}`}
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" /> WhatsApp the Clinic
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Emergency band                                                      */
/* ------------------------------------------------------------------ */

const URGENT_SIGNS = [
  'Difficulty breathing',
  'Collapse or unresponsiveness',
  'Bleeding that will not stop',
  'Repeated vomiting or diarrhoea',
  'Suspected poisoning or injury',
  'Sudden severe pain or distress',
];

export function EmergencyBand() {
  return (
    <section aria-labelledby="emergency-heading" className="bg-white px-4 py-10 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#92140C] px-6 py-10 text-white shadow-2xl sm:px-10">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-amber-200">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              24/7 emergency vet in Rawalpindi
            </span>
            <h2 id="emergency-heading" className="mt-4 break-words text-3xl font-black tracking-tight font-outfit sm:text-4xl">
              Pet emergency? We are open now.
            </h2>
            <p className="mt-3 break-words text-base leading-relaxed text-red-50">
              Faizi Pets Health Clinic in Bahria Town Phase 8 is open 24 hours a day, 7 days a week. If your pet
              shows any of these signs, please contact a veterinarian urgently — this list is general guidance, not
              a diagnosis. If you are unsure, call us and describe what you are seeing.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-extrabold text-[#92140C] shadow-lg transition hover:bg-red-50 active:scale-95 ${focusRing}`}
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" /> Call {CLINIC_INFO.phone}
              </a>
              <a
                href={whatsappHref('Hello Faizi Pets Health Clinic, my pet needs urgent help.')}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-emerald-500 active:scale-95 ${focusRing}`}
              >
                <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" /> WhatsApp Us
              </a>
            </div>
          </div>
          <div className="min-w-0 rounded-3xl border border-white/20 bg-white/10 p-6 sm:p-7">
            <h3 className="break-words text-sm font-extrabold uppercase tracking-widest text-amber-200">
              Signs that need urgent veterinary attention
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {URGENT_SIGNS.map((sign) => (
                <li key={sign} className="flex min-w-0 items-start gap-2 text-sm font-semibold text-white">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                  <span className="break-words">{sign}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Service area                                                        */
/* ------------------------------------------------------------------ */

const SERVICE_AREAS = [
  'Bahria Town Phase 8',
  'Bahria Safari Valley',
  'Other Bahria Town phases',
  'Rawalpindi',
  'Islamabad',
];

export function ServiceArea() {
  return (
    <section id="service-area" aria-labelledby="service-area-heading" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="min-w-0">
            <Eyebrow>Service area</Eyebrow>
            <h2
              id="service-area-heading"
              className="mt-4 break-words text-3xl font-black tracking-tight text-slate-900 font-outfit sm:text-4xl"
            >
              Serving pet owners across <span className="text-[#92140C]">Bahria Town &amp; Rawalpindi</span>
            </h2>
            <p className="mt-3 break-words text-base leading-relaxed text-slate-600 sm:text-lg">
              Our clinic is in Bahria Safari Valley, Phase 8 Bahria Town, Rawalpindi, opposite Dominion Mall. Pet
              owners from across Bahria Town, Rawalpindi and Islamabad are welcome at the clinic — and if travelling
              is difficult, ask about our{' '}
              <Link to="/services/home-farm-visits" className={`font-bold text-[#92140C] hover:underline ${focusRing}`}>
                home &amp; farm visits
              </Link>{' '}
              for on-location consultation, treatment and vaccination.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0F2C59] px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#123a73] active:scale-95 ${focusRing}`}
              >
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" /> Clinic Location &amp; Directions
              </Link>
              <Link
                to="/services/home-farm-visits"
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-extrabold text-slate-800 shadow-sm transition hover:border-red-200 hover:text-[#92140C] active:scale-95 ${focusRing}`}
              >
                <Truck className="h-4 w-4 shrink-0" aria-hidden="true" /> Request a Home Visit
              </Link>
            </div>
          </div>
          <div className="min-w-0 rounded-3xl border border-slate-100 bg-[#F8FAFC] p-6 shadow-sm sm:p-8">
            <h3 className="break-words text-sm font-extrabold uppercase tracking-widest text-slate-400">
              Areas we welcome pet owners from
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {SERVICE_AREAS.map((area) => (
                <li
                  key={area}
                  className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700"
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#92140C]" aria-hidden="true" />
                  <span className="break-words">{area}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 break-words text-sm leading-relaxed text-slate-600">
              Looking for a vet clinic near you in Bahria Town? Call or WhatsApp{' '}
              <a href={`tel:${CLINIC_INFO.phoneRaw}`} className={`font-bold text-[#92140C] hover:underline ${focusRing}`}>
                {CLINIC_INFO.phone}
              </a>{' '}
              — we are open 24/7.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Pet care tips / blog promo + vaccine calculator                     */
/* ------------------------------------------------------------------ */

// Slugs match the seeded blog categories (prisma/seed.ts).
const BLOG_CATEGORIES = [
  { name: 'Pet Health', slug: 'pet-health', text: 'General pet health and wellness guidance.' },
  { name: 'Vaccination', slug: 'vaccination', text: 'Vaccination schedules and immunization updates.' },
  { name: 'Nutrition', slug: 'nutrition', text: 'Pet food, diets and feeding guidance.' },
  { name: 'Grooming', slug: 'grooming', text: 'Grooming, hygiene and coat care tips.' },
  { name: 'Clinic News', slug: 'clinic-news', text: 'News and announcements from Faizi Pets.' },
];

export function PetCareTips() {
  return (
    <section id="pet-care-tips" aria-labelledby="pet-care-heading" className="bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="pet-care-heading">
          <SectionHeading
            eyebrow="Pet care tips"
            title="Guides from the"
            highlight="Faizi Pets blog"
            description="Practical pet health guidance from our veterinary team in Bahria Town Phase 8, Rawalpindi."
          />
        </div>
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/blog/category/${cat.slug}`}
              className={`group flex min-w-0 flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${focusRing}`}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-[#0F2C59]">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="mt-4 break-words text-lg font-black text-slate-900 font-outfit group-hover:text-[#92140C]">
                {cat.name}
              </span>
              <span className="mt-1 flex-1 break-words text-sm leading-relaxed text-slate-600">{cat.text}</span>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#92140C]">
                Read articles <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </span>
            </Link>
          ))}
          <div className="flex min-w-0 flex-col rounded-3xl bg-[#0F2C59] p-6 text-white shadow-xl">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-amber-300">
              <Calculator className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 break-words text-lg font-black font-outfit">Vaccine schedule calculator</h3>
            <p className="mt-1 flex-1 break-words text-sm leading-relaxed text-sky-100">
              Check when your puppy, kitten or adult pet is due for vaccination and deworming with our free
              on-page calculator.
            </p>
            <a
              href="#vaccine-calculator"
              className={`mt-4 inline-flex min-h-11 items-center gap-1.5 self-start text-xs font-extrabold uppercase tracking-wider text-amber-300 hover:text-amber-200 ${focusRingLight}`}
            >
              Try the calculator <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/blog"
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#92140C] px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#7a100a] active:scale-95 ${focusRing}`}
          >
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" /> Browse All Pet Care Articles
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Visit us cards                                                      */
/* ------------------------------------------------------------------ */

export function VisitCards() {
  const cards = [
    {
      icon: MapPin,
      label: 'Clinic address',
      value: CLINIC_INFO.fullAddress,
      action: (
        <a
          href={CLINIC_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-11 items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#92140C] hover:text-[#7a100a] ${focusRing}`}
        >
          <Navigation className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> Get directions
        </a>
      ),
    },
    {
      icon: Clock,
      label: 'Opening hours',
      value: 'Open 24 hours a day, 7 days a week — including for pet emergencies.',
      action: (
        <Link
          to="/book-appointment"
          className={`inline-flex min-h-11 items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#92140C] hover:text-[#7a100a] ${focusRing}`}
        >
          <CalendarCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> Book a visit
        </Link>
      ),
    },
    {
      icon: Phone,
      label: 'Call the clinic',
      value: `${CLINIC_INFO.phoneFormatted} — phone and WhatsApp on the same number.`,
      action: (
        <a
          href={`tel:${CLINIC_INFO.phoneRaw}`}
          className={`inline-flex min-h-11 items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#92140C] hover:text-[#7a100a] ${focusRing}`}
        >
          <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> Call {CLINIC_INFO.phone}
        </a>
      ),
    },
    {
      icon: MessageSquare,
      label: 'WhatsApp us',
      value: 'Message the clinic on WhatsApp to book, ask about services, or follow up after a visit.',
      action: (
        <a
          href={whatsappHref('Hello Faizi Pets Health Clinic, I have a question about my pet.')}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-11 items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-700 hover:text-emerald-600 ${focusRing}`}
        >
          <MessageSquare className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> Start WhatsApp chat
        </a>
      ),
    },
  ];

  return (
    <section id="visit-us" aria-labelledby="visit-us-heading" className="bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="visit-us-heading">
          <SectionHeading
            eyebrow="Visit us"
            title="Visit Faizi Pets in"
            highlight="Bahria Town Phase 8"
            description="Everything you need to reach the clinic — address, hours, phone and WhatsApp."
          />
        </div>
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <article
              key={card.label}
              className="flex min-w-0 flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-[#92140C]">
                <card.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 break-words text-xs font-extrabold uppercase tracking-widest text-slate-400">
                {card.label}
              </h3>
              <p className="mt-1.5 flex-1 break-words text-sm font-semibold leading-relaxed text-slate-800">
                {card.value}
              </p>
              <div className="mt-3">{card.action}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Compact branded CTA band for inner pages                            */
/* ------------------------------------------------------------------ */

export function BrandCtaBand({ service }: { service?: string }) {
  const bookTo = service
    ? `/book-appointment?service=${encodeURIComponent(service)}`
    : '/book-appointment';
  return (
    <section
      aria-label="Faizi Pets Health Clinic — book, call or WhatsApp"
      className="relative min-w-0 overflow-hidden rounded-3xl bg-[#0F2C59] px-6 py-10 text-white shadow-2xl sm:px-10"
    >
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#92140C]/40 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="min-w-0 max-w-xl">
          <p className="break-words text-xs font-extrabold uppercase tracking-widest text-amber-300">
            Faizi Pets Health Clinic — open 24/7 in Bahria Town Phase 8, Rawalpindi
          </p>
          <h2 className="mt-2 break-words text-2xl font-black font-outfit sm:text-3xl">
            Need a vet near you, day or night?
          </h2>
          <p className="mt-2 break-words text-sm leading-relaxed text-sky-100">
            Care for dogs, cats, birds, rabbits and exotic pets, led by Dr. Kalimullah Khan and Dr. Zabaat Faizi.
            Book an appointment, call, or message us on WhatsApp.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to={bookTo}
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#92140C] px-5 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#7a100a] active:scale-95 ${focusRingLight}`}
          >
            <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" /> Book Appointment
          </Link>
          <a
            href={whatsappHref('Hello Faizi Pets Health Clinic, I need assistance with my pet.')}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-emerald-500 active:scale-95 ${focusRingLight}`}
          >
            <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" /> WhatsApp Us
          </a>
          <a
            href={`tel:${CLINIC_INFO.phoneRaw}`}
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl border border-sky-300/40 bg-white/10 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-white/20 active:scale-95 ${focusRingLight}`}
          >
            <Phone className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" /> {CLINIC_INFO.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Laboratory diagnostics & soft tissue surgery                        */
/* (services stated on the clinic's existing website — no invented    */
/* procedures beyond laboratory diagnostics / soft tissue surgery)   */
/* ------------------------------------------------------------------ */

export function DiagnosticsAndSurgery() {
  const cards = [
    {
      icon: FlaskConical,
      title: 'Laboratory diagnostics',
      text: 'Laboratory diagnostics and on-site microbiology testing help identify the pathogens and underlying conditions behind your pet\u2019s illness, so treatment targets the real cause — not just the symptoms.',
    },
    {
      icon: HeartPulse,
      title: 'Soft tissue surgery',
      text: 'Soft tissue surgeries are performed at the clinic, including spaying surgery, with post-surgery care, medication and follow-up guidance for a safe recovery at home.',
    },
  ];
  return (
    <section id="diagnostics-and-surgery" aria-labelledby="diagnostics-surgery-heading" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="diagnostics-surgery-heading">
          <SectionHeading
            eyebrow="Diagnostics & surgery"
            title="Laboratory diagnostics &"
            highlight="soft tissue surgery"
            description="Accurate diagnosis first, then the right treatment — the Faizi Pets approach to veterinary medicine and surgery in Bahria Town, Rawalpindi."
          />
        </div>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {cards.map((card) => (
            <article key={card.title} className="flex min-w-0 flex-col rounded-3xl border border-slate-100 bg-[#F8FAFC] p-6 shadow-sm transition hover:shadow-xl sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F2C59] text-amber-300">
                <card.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 break-words text-xl font-black text-slate-900 font-outfit">{card.title}</h3>
              <p className="mt-2 flex-1 break-words text-sm leading-relaxed text-slate-600">{card.text}</p>
              <Link to="/services/treatment-consultation" className={`mt-4 inline-flex min-h-11 items-center gap-1.5 self-start text-xs font-extrabold uppercase tracking-wider text-[#92140C] hover:text-[#7a100a] ${focusRing}`}>
                Treatment & consultation <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Pricing transparency                                                */
/* The clinic's existing website lists no numeric prices, so none     */
/* are invented here: honest/reasonable pricing, exact quote after    */
/* examination and diagnosis, estimate by call/WhatsApp.              */
/* ------------------------------------------------------------------ */

export function PricingTransparency({ compact = false }: { compact?: boolean }) {
  const points = [
    {
      icon: Wallet,
      title: 'Honest, reasonable pricing',
      text: 'Pet owners consistently describe our charges as reasonable. We explain the cost of care clearly before treatment begins — no surprises afterwards.',
    },
    {
      icon: ClipboardCheck,
      title: 'Exact quote after examination',
      text: 'Every pet is different, so the exact cost depends on the examination and diagnosis. Once we know what your pet needs, we confirm the quote with you first.',
    },
    {
      icon: MessageSquare,
      title: 'Ask for an estimate anytime',
      text: `Call or WhatsApp ${CLINIC_INFO.phone} and tell us about your pet — we will guide you on the likely cost of the visit, treatment, grooming or boarding.`,
    },
  ];

  const pricedServices = [
    { name: 'Consultation & treatment', note: 'Exact quote after examination and diagnosis', to: '/services/treatment-consultation' },
    { name: 'Laboratory diagnostics', note: 'Quoted with your pet\u2019s treatment plan', to: '/services/treatment-consultation' },
    { name: 'Soft tissue surgery', note: 'Quoted after examination, before surgery', to: '/services/treatment-consultation' },
    { name: 'Vaccination & immunization', note: 'Ask for the current vaccine quote on call', to: '/services/vaccination' },
    { name: 'Deworming & parasite control', note: 'Weight-based quote on call or WhatsApp', to: '/services/deworming' },
    { name: 'Grooming & hygiene', note: 'Quoted by pet size, coat and service', to: '/services/grooming' },
    { name: 'Pet boarding (per night)', note: 'Charged per night — ask for the nightly rate', to: '/services/boarding' },
    { name: 'Home & farm visits', note: 'Quoted by location and care needed', to: '/services/home-farm-visits' },
  ];

  if (compact) {
    return (
      <section aria-label="Faizi Pets pricing — honest, reasonable charges" className="min-w-0">
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="break-words text-xl font-black text-slate-900 font-outfit sm:text-2xl">
            Honest, reasonable <span className="text-[#92140C]">pricing</span>
          </h2>
          <p className="mt-2 break-words text-sm leading-relaxed text-slate-600">
            The exact cost is confirmed after examination and diagnosis, before treatment begins. For an estimate,
            call or WhatsApp{' '}
            <a href={`tel:${CLINIC_INFO.phoneRaw}`} className={`font-extrabold text-[#0F2C59] hover:text-[#92140C] ${focusRing}`}>
              {CLINIC_INFO.phone}
            </a>
            . Consultation, laboratory diagnostics, soft tissue surgery, vaccination, deworming, grooming and pet
            boarding (charged per night) are all quoted honestly before care begins.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="pricing-heading">
          <SectionHeading
            eyebrow="Pricing"
            title="Honest, reasonable"
            highlight="pricing at Faizi Pets"
            description="No hidden charges and no guesswork: we examine your pet, explain what is needed, and confirm the cost with you before treatment starts."
          />
        </div>
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {points.map((point) => (
            <article key={point.title} className="flex min-w-0 flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:shadow-xl sm:p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F2C59] text-amber-300">
                <point.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 break-words text-lg font-black text-slate-900 font-outfit">{point.title}</h3>
              <p className="mt-2 flex-1 break-words text-sm leading-relaxed text-slate-600">{point.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
          <h3 className="break-words text-xl font-black text-slate-900 font-outfit">
            Services priced by <span className="text-[#92140C]">honest quote</span>
          </h3>
          <p className="mt-2 break-words text-sm leading-relaxed text-slate-600">
            Every service below is quoted exactly after examination — or on call/WhatsApp before your visit. Boarding
            is charged per night; ask us for the current nightly rate for your pet.
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {pricedServices.map((service) => (
              <li key={service.name} className="min-w-0 rounded-2xl bg-[#F8FAFC] p-4">
                <Link to={service.to} className={`block break-words text-sm font-extrabold text-slate-900 hover:text-[#92140C] ${focusRing}`}>
                  {service.name}
                </Link>
                <span className="mt-1 block break-words text-xs leading-relaxed text-slate-600">{service.note}</span>
                <span className="mt-2 block text-xs font-extrabold uppercase tracking-wider text-[#92140C]">
                  Price on call / WhatsApp
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`tel:${CLINIC_INFO.phoneRaw}`} className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#92140C] px-5 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#7a100a] active:scale-95 ${focusRing}`}>
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" /> Call {CLINIC_INFO.phone} for an estimate
          </a>
          <a href={whatsappHref('Hello Faizi Pets Health Clinic, could you please give me an estimate for my pet?')} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-emerald-500 active:scale-95 ${focusRing}`}>
            <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" /> WhatsApp for an estimate
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Microbiology expertise: drug resistance, parasitic resistance,     */
/* deworming (educational, fact-safe — existing clinic facts only)    */
/* ------------------------------------------------------------------ */

const MICRO_CARDS = [
  {
    icon: FlaskConical,
    title: 'PhD Microbiology Leadership',
    text: 'Faizi Pets Health Clinic is led by Dr. Kalimullah Khan — DVM, M.Phil Physiology (UVAS Lahore) and PhD in Microbiology (Quaid-i-Azam University) — with over 16 years of clinical and academic experience.',
  },
  {
    icon: ClipboardCheck,
    title: 'Pathogen Identification First',
    text: 'Our diagnostic approach focuses on identifying the underlying pathogen behind your pet\u2019s illness, so treatment is targeted at the real cause instead of guesswork.',
  },
  {
    icon: ShieldCheck,
    title: 'Drug Resistance Awareness',
    text: 'Antimicrobial (drug) resistance grows when medicines are used without a confirmed diagnosis. Targeted treatment after examination and diagnostics helps protect your pet — and keeps medicines effective. General guidance only; your pet\u2019s plan is set after examination.',
  },
  {
    icon: HeartPulse,
    title: 'Parasitic Resistance & Deworming',
    text: 'Parasites can also develop resistance when deworming is irregular or under-dosed. We use weight-calibrated deworming and flea, tick and ear-mite control for dogs and cats, with schedule guidance for your pet.',
  },
];

export function MicrobiologyExpertise() {
  return (
    <section id="microbiology" className="bg-[#0F2C59] py-16 sm:py-20" aria-labelledby="microbiology-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          light
          eyebrow="Microbiology & Diagnostics"
          title="Microbiology Expertise at"
          highlight="Faizi Pets"
          description="PhD microbiology-led diagnostics, drug-resistance-aware treatment, and proper deworming — the science behind every Faizi Pets Health Clinic treatment plan in Bahria Town, Rawalpindi."
        />
        <figure className="mx-auto mt-10 max-w-2xl overflow-hidden rounded-3xl border border-sky-800">
          <img src={consultationRoom} alt="Consultation room at Faizi Pets Health Clinic, Bahria Town Rawalpindi — microbiology-led diagnosis and deworming guidance" width={657} height={493} loading="lazy" className="h-56 w-full object-cover sm:h-72" />
        </figure>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MICRO_CARDS.map((card) => (
            <article key={card.title} className="min-w-0 rounded-3xl border border-sky-800 bg-[#123465] p-6">
              <card.icon className="h-8 w-8 text-amber-400" aria-hidden="true" />
              <h3 className="mt-4 break-words text-lg font-black text-white font-outfit">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-sky-100">{card.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/services/deworming"
            className={`inline-flex min-h-11 items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-black text-slate-900 transition-all hover:bg-amber-300 ${focusRingLight}`}
          >
            Deworming & Parasite Control <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={whatsappHref('Hello Faizi Pets Health Clinic, I have a question about deworming / diagnostics for my pet.')}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-black text-white transition-all hover:bg-emerald-500 ${focusRingLight}`}
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" /> Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
