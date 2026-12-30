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
  Mail,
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
import { SocialButtons } from './SocialButtons';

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
/* Slim trust strip (homepage, directly under the hero)                */
/* ------------------------------------------------------------------ */

const TRUST_ITEMS = [
  { icon: Clock, label: 'Open 24/7', detail: 'Day and night, every day' },
  { icon: FlaskConical, label: 'PhD microbiology-led', detail: 'Diagnosis before treatment' },
  { icon: Syringe, label: 'Cold-chain vaccines', detail: 'Kept at 2°C–8°C, always' },
  { icon: MapPin, label: 'Bahria Town Phase 8', detail: 'Opposite Dominion Mall' },
];

export function TrustStrip() {
  return (
    <section aria-label="Faizi Pets Health Clinic at a glance" className="bg-[#0F2C59]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="scrollbar-none -mx-4 flex snap-x gap-2 overflow-x-auto px-4 py-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => (
            <li key={item.label} className="flex min-w-[220px] shrink-0 snap-start items-center gap-3 rounded-2xl px-3 py-2 sm:min-w-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber-300">
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block break-words text-sm font-extrabold text-white">{item.label}</span>
                <span className="block break-words text-xs text-sky-200">{item.detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Why choose Faizi Pets                                               */
/* ------------------------------------------------------------------ */

const WHY_CARDS = [
  {
    icon: Clock,
    title: 'Open 24/7, day and night',
    image: '/images/webp/emergency.webp',
    imageAlt: '24/7 emergency veterinary care at Faizi Pets Health Clinic, Bahria Town Rawalpindi',
    text: 'Pets rarely pick a convenient time to get sick. Our doors stay open around the clock, so a 2 a.m. worry gets the same attention as a morning check-up.',
    to: '/contact',
    linkLabel: 'Visit & contact details',
  },
  {
    icon: FlaskConical,
    title: 'PhD microbiology-led diagnostics',
    image: '/images/webp/lab-diagnostics.webp',
    imageAlt: 'Microbiology-led laboratory diagnostics at Faizi Pets Health Clinic Rawalpindi',
    text: 'Laboratory diagnostics and soft tissue surgery led by Dr. Kalimullah Khan (DVM UAF, M.Phil UVAS, PhD Microbiology QAU, 16 years of experience), with Dr. Zabaat Faizi (DVM, MPhil Animal Nutrition).',
    to: '/services/treatment-consultation',
    linkLabel: 'Treatment & consultation',
  },
  {
    icon: Syringe,
    title: 'Cold-chain vaccination',
    image: '/images/webp/cold-chain.webp',
    imageAlt: 'Cold-chain stored dog and cat vaccines at Faizi Pets Health Clinic, Bahria Town',
    text: 'A vaccine that warms up on a shelf quietly stops working. Ours live in a monitored fridge at 2°C–8°C from delivery to injection, so the dose your pet gets still protects them.',
    to: '/services/vaccination',
    linkLabel: 'Vaccination & immunization',
  },
  {
    icon: Truck,
    title: 'Home & farm visits',
    image: '/images/webp/farm-visit.webp',
    imageAlt: 'Home and farm veterinary visits from Faizi Pets Health Clinic, Rawalpindi',
    text: 'Some pets panic in a carrier, and farm animals cannot come to us at all. We bring consultation, treatment and vaccination to your home or farm instead.',
    to: '/services/home-farm-visits',
    linkLabel: 'Home & farm visits',
  },
  {
    icon: BedDouble,
    title: 'Boarding with veterinary oversight',
    image: '/images/webp/cat-boarding.webp',
    imageAlt: 'Pet boarding with round-the-clock veterinary oversight in Bahria Town Phase 8',
    text: 'While you travel, your pet stays in a clean, climate-controlled room, gets out for daily exercise, and is watched over by our veterinary team — not just a caretaker.',
    to: '/services/boarding',
    linkLabel: 'Pet boarding & care',
  },
  {
    icon: MapPin,
    title: 'In Bahria Town Phase 8',
    image: '/images/webp/clinic-location.webp',
    imageAlt: 'Faizi Pets Health Clinic entrance in Bahria Town Phase 8, Rawalpindi — veterinary doctor at Faizi Pets Health Clinic in Bahria Town Phase 8, Rawalpindi',
    text: 'You will find us on Commercial Dr in Bahria Safari Valley, Phase 8 — right opposite Dominion Mall, with parking nearby and directions one tap away.',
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
            description="Dogs, cats, birds, rabbits and exotic pets all get seen here, and farm animals too when needed. A few honest reasons owners in Bahria Town keep coming back."
          />
        </div>
        <div className="scrollbar-none -mx-4 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {WHY_CARDS.map((card) => (
            <article
              key={card.title}
              className="group flex w-[85%] max-w-sm shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-slate-100 bg-[#F8FAFC] shadow-sm transition hover:shadow-xl sm:w-auto sm:max-w-none sm:shrink"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img src={card.image} alt={card.imageAlt} width={800} height={600} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0F2C59]/95 text-amber-300 shadow-lg">
                  <card.icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
              <h3 className="break-words text-lg font-black text-slate-900 font-outfit">{card.title}</h3>
              <p className="mt-2 flex-1 break-words text-sm leading-relaxed text-slate-600">{card.text}</p>
              <Link
                to={card.to}
                className={`mt-4 inline-flex min-h-11 items-center gap-1.5 self-start text-xs font-extrabold uppercase tracking-wider text-[#92140C] hover:text-[#7a100a] ${focusRing}`}
              >
                {card.linkLabel} <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
              </div>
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
    text: 'Book online, call, or send a WhatsApp. We are open 24/7, so book when it suits you — or just walk in.',
  },
  {
    icon: Stethoscope,
    title: 'Consultation & diagnosis',
    text: 'We examine your pet properly first. If tests are needed, they tell us what is actually going on before any medicine is prescribed.',
  },
  {
    icon: HeartPulse,
    title: 'Treatment plan',
    text: 'You hear what we found in plain words, what it will cost, and what happens next. Nothing starts until you are comfortable with the plan.',
  },
  {
    icon: MessageSquare,
    title: 'Follow-up on WhatsApp',
    text: 'Home again and something looks off? Message us on WhatsApp. Recovery questions, booster dates, next visit — we answer.',
  },
];

export function HowVisitWorks({ compact = false }: { compact?: boolean }) {
  return (
    <section id="how-a-visit-works" aria-labelledby="how-visit-heading" className={`scroll-mt-24 overflow-x-clip bg-white ${compact ? 'py-14 sm:py-16' : 'py-16 sm:py-20'}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="how-visit-heading">
          <SectionHeading
            eyebrow="How a visit works"
            title="Your pet's visit,"
            highlight="step by step"
            description="No surprises, no being rushed out the door. Here is how a visit usually goes, from the first message to the follow-up."
          />
        </div>
        <ol className="scrollbar-none -mx-4 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {VISIT_STEPS.map((step, index) => (
            <li
              key={step.title}
              className="relative w-[80%] max-w-xs shrink-0 snap-start rounded-3xl border border-slate-100 bg-[#F8FAFC] p-6 shadow-sm sm:w-auto sm:max-w-none sm:shrink sm:p-7"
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

export function PetCareTips({ compact = false }: { compact?: boolean }) {
  return (
    <section id="pet-care-tips" aria-labelledby="pet-care-heading" className={`scroll-mt-24 overflow-x-clip bg-[#F8FAFC] ${compact ? 'py-14 sm:py-16' : 'py-16 sm:py-20'}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="pet-care-heading">
          <SectionHeading
            eyebrow="Pet care tips"
            title="Guides from the"
            highlight="Faizi Pets blog"
            description="Short, practical reads from our vets — the stuff owners actually ask us about at the counter."
          />
        </div>
        <div className="scrollbar-none -mx-4 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {BLOG_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/blog/category/${cat.slug}`}
              className={`group flex w-[80%] max-w-xs shrink-0 snap-start flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:w-auto sm:max-w-none sm:shrink ${focusRing}`}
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
          <div className="flex w-[80%] max-w-xs shrink-0 snap-start flex-col rounded-3xl bg-[#0F2C59] p-6 text-white shadow-xl sm:w-auto sm:max-w-none sm:shrink">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-amber-300">
              <Calculator className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 break-words text-lg font-black font-outfit">Vaccine schedule calculator</h3>
            <p className="mt-1 flex-1 break-words text-sm leading-relaxed text-sky-100">
              Not sure what your puppy or kitten is due for? The calculator on our vaccination page works it out
              from their age.
            </p>
            <Link
              to="/services/vaccination#vaccine-calculator"
              className={`mt-4 inline-flex min-h-11 items-center gap-1.5 self-start text-xs font-extrabold uppercase tracking-wider text-amber-300 hover:text-amber-200 ${focusRingLight}`}
            >
              Try the calculator <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>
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
    <section id="microbiology" className="scroll-mt-24 overflow-x-clip bg-gradient-to-b from-[#0F2C59] to-[#0b2145] py-16 sm:py-20" aria-labelledby="microbiology-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          light
          eyebrow="Microbiology & Diagnostics"
          title="Microbiology Expertise at"
          highlight="Faizi Pets"
          description="Most clinics treat what they can see. We start by finding what is causing it — laboratory diagnostics, microbiology testing and, when needed, soft tissue surgery, all under one roof in Bahria Town."
        />
        <figure className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-3xl border border-sky-800 shadow-2xl">
          <img src="/images/webp/microbiology.webp" alt="Microbiology and laboratory diagnostics at Faizi Pets Health Clinic, Bahria Town Rawalpindi" width={800} height={600} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover sm:aspect-[16/9]" />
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
            to="/services/treatment-consultation"
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-sky-300/40 bg-white/10 px-5 py-2.5 text-sm font-black text-white transition-all hover:bg-white/20 ${focusRingLight}`}
          >
            Diagnostics, surgery &amp; treatment <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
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

/* ------------------------------------------------------------------ */
/* Pricing teaser (homepage): short version, full detail behind the   */
/* booking page / a call. No numeric prices are invented.             */
/* ------------------------------------------------------------------ */

export function PricingTeaser() {
  const points = [
    {
      icon: Wallet,
      title: 'You hear the cost first',
      text: 'We examine your pet, explain what is needed, and confirm the price before treatment starts. No surprise bill at the counter.',
    },
    {
      icon: ClipboardCheck,
      title: 'Quoted for your pet, not a chart',
      text: 'A kitten vaccination and a large dog surgery are very different jobs, so every quote follows the examination and diagnosis.',
    },
    {
      icon: MessageSquare,
      title: 'Ask before you come',
      text: `Call or WhatsApp ${CLINIC_INFO.phone} with a photo or a description and we will give you an honest estimate.`,
    },
  ];
  return (
    <section id="pricing" aria-labelledby="pricing-teaser-heading" className="scroll-mt-24 overflow-x-clip bg-[#F8FAFC] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="pricing-teaser-heading">
          <SectionHeading
            eyebrow="Pricing"
            title="Honest prices,"
            highlight="explained upfront"
            description="Owners tell us our charges are reasonable. We would rather you hear the number from us first than guess at it."
          />
        </div>
        <div className="scrollbar-none -mx-4 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
          {points.map((point) => (
            <article key={point.title} className="flex w-[80%] max-w-xs shrink-0 snap-start flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:shadow-xl sm:w-auto sm:max-w-none sm:shrink">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0F2C59] text-amber-300">
                <point.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 break-words text-base font-black text-slate-900 font-outfit">{point.title}</h3>
              <p className="mt-1.5 flex-1 break-words text-sm leading-relaxed text-slate-600">{point.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/book-appointment"
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#92140C] px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#7a100a] active:scale-95 ${focusRing}`}
          >
            <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" /> Book a visit
          </Link>
          <a
            href={whatsappHref('Hello Faizi Pets Health Clinic, could you please give me an estimate for my pet?')}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-emerald-500 active:scale-95 ${focusRing}`}
          >
            <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" /> WhatsApp for an estimate
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Visit + service area, merged (homepage). The separate VisitCards   */
/* and ServiceArea exports above remain for the inner pages.          */
/* ------------------------------------------------------------------ */

export function VisitAndServiceArea() {
  const rows = [
    {
      icon: MapPin,
      label: 'Clinic address',
      value: CLINIC_INFO.fullAddress,
    },
    {
      icon: Clock,
      label: 'Opening hours',
      value: 'Open 24 hours a day, 7 days a week — including late-night emergencies.',
    },
    {
      icon: Phone,
      label: 'Call or WhatsApp',
      value: `${CLINIC_INFO.phoneFormatted} — the same number works for both.`,
    },
    {
      icon: Mail,
      label: 'Email',
      value: CLINIC_INFO.email,
    },
  ];
  return (
    <section id="visit-us" aria-labelledby="visit-merged-heading" className="scroll-mt-24 overflow-x-clip bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="visit-merged-heading">
          <SectionHeading
            eyebrow="Visit us"
            title="Find us in"
            highlight="Bahria Town Phase 8"
            description="Opposite Dominion Mall on Commercial Dr. Walk in any time, or book ahead if you prefer a set time."
          />
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
          {/* Contact details + social */}
          <div className="min-w-0 space-y-4">
            {rows.map((row) => (
              <div key={row.label} className="flex min-w-0 items-start gap-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-[#92140C]">
                  <row.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-extrabold uppercase tracking-widest text-slate-400">{row.label}</span>
                  <span className="mt-1 block break-words text-sm font-semibold leading-relaxed text-slate-800">{row.value}</span>
                </span>
              </div>
            ))}
            <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
              <h3 className="break-words text-sm font-black text-slate-900 font-outfit">Follow the clinic</h3>
              <p className="mb-3 mt-1 break-words text-sm text-slate-600">Clinic updates, pet care posts and a quick way to message us.</p>
              <SocialButtons />
            </div>
            <div id="service-area" className="scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
              <h3 className="break-words text-xs font-extrabold uppercase tracking-widest text-slate-400">
                Areas our visitors come from
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {SERVICE_AREAS.map((area) => (
                  <li key={area} className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-sm font-bold text-slate-700">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#92140C]" aria-hidden="true" />
                    <span className="break-words">{area}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 break-words text-sm leading-relaxed text-slate-600">
                Travelling with your pet is hard work sometimes. If getting here is the problem, ask about our{' '}
                <Link to="/services/home-farm-visits" className={`font-bold text-[#92140C] hover:underline ${focusRing}`}>
                  home &amp; farm visits
                </Link>{' '}
                and we will come to you.
              </p>
            </div>
          </div>

          {/* Map */}
          <div className="min-w-0 rounded-3xl border border-slate-100 bg-white p-4 shadow-xl sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-900">
                <Navigation className="h-4 w-4 text-[#92140C]" aria-hidden="true" /> Google Maps location
              </span>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-800">
                Bahria Safari Valley, Phase 8
              </span>
            </div>
            <div className="h-80 w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:h-[26rem]">
              <iframe
                title="Faizi Pets Health Clinic location map, Bahria Town Phase 8 Rawalpindi"
                src={CLINIC_INFO.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flex flex-wrap gap-3 px-1 pt-4">
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#92140C] px-5 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#7a100a] active:scale-95 ${focusRing}`}
              >
                <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" /> Get directions
              </a>
              <Link
                to="/contact"
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-extrabold text-slate-800 shadow-sm transition hover:border-red-200 hover:text-[#92140C] active:scale-95 ${focusRing}`}
              >
                Full contact page <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
