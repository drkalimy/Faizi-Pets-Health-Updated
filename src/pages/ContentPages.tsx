import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle, ArrowRight, Award, ClipboardCheck, Clock, FlaskConical,
  Calendar, Car, GraduationCap, HeartPulse, MapPin, Phone, ShieldCheck,
} from 'lucide-react';
import { CLINIC_INFO, DOCTORS_INFO, FAQS } from '../data/clinicData';
import { usePageMeta, injectJsonLd } from '../lib/seo';
import { FaqSection } from '../components/FaqSection';
import { MicrobiologyExpertise } from '../components/BrandSections';
import { AppointmentCta, PageHero, focusRing } from './shared';
import { WhatsAppIcon } from '../components/SocialButtons';

const wa = (text: string) =>
  `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;

function CallWhatsApp({ context }: { context: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a href={`tel:${CLINIC_INFO.phoneRaw}`} className={`inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#92140C] px-6 py-3 text-base font-extrabold text-white shadow-lg transition hover:bg-[#7a100a] active:scale-95 ${focusRing}`}>
        <Phone className="h-5 w-5" aria-hidden="true" /> Call {CLINIC_INFO.phone}
      </a>
      <a href={wa(context)} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-base font-extrabold text-[#0b2145] shadow-lg transition hover:brightness-95 active:scale-95 ${focusRing}`}>
        <WhatsAppIcon className="h-5 w-5" /> WhatsApp us
      </a>
    </div>
  );
}

const EMERGENCY_SIGNS = [
  'Difficulty breathing, wheezing or blue/pale gums',
  'Collapse, weakness or inability to stand',
  'Seizures or repeated trembling',
  'Heavy or uncontrolled bleeding',
  'Repeated vomiting or diarrhoea, especially with blood',
  'Swollen, hard or painful belly, or unproductive retching',
  'Unable to pass urine, or straining with no result',
  'Suspected poisoning (medicines, chemicals, chocolate, plants)',
  'Serious injury, fall, bite wounds or suspected fracture',
  'A mother in labour who is straining with no puppy or kitten arriving',
];

export function EmergencyPage() {
  usePageMeta({
    title: `24/7 Emergency Vet in Bahria Town Rawalpindi | ${CLINIC_INFO.name}`,
    description: `Pet emergency at night in Bahria Town, Rawalpindi? ${CLINIC_INFO.name} is open 24/7 in Phase 8 — call or WhatsApp ${CLINIC_INFO.phone} and come straight in.`,
    path: '/emergency',
    image: '/images/webp/gmb-exterior-night-sign.webp',
  });
  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        eyebrow="24/7 Emergency Care"
        title="Pet emergency?"
        highlight="We are open now."
        description="Day or night, Faizi Pets Health Clinic in Bahria Town Phase 8, Rawalpindi is open 24/7. Call first so the team knows you are coming, then bring your pet straight in."
        breadcrumb={[{ label: 'Emergency' }]}
      />
      <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <section className="grid items-center gap-8 lg:grid-cols-2" aria-labelledby="emergency-now">
          <div>
            <h2 id="emergency-now" className="text-3xl font-black text-slate-900 font-outfit sm:text-4xl">
              Call first, <span className="text-[#92140C]">then come in</span>
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              One tap connects you to the clinic. Tell us what is happening and roughly how long you will
              take to reach us — that helps the team be ready when you arrive. If you cannot call safely,
              send a WhatsApp message with a photo or short video of your pet.
            </p>
            <div className="mt-6"><CallWhatsApp context="Hello Faizi Pets Health Clinic, my pet needs emergency care. We are on our way." /></div>
            <p className="mt-5 flex items-start gap-2 text-sm font-semibold text-slate-700">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#92140C]" aria-hidden="true" />
              <span>{CLINIC_INFO.address} · <a className="text-[#0F2C59] underline" href={CLINIC_INFO.googleMapsUrl} target="_blank" rel="noopener noreferrer">Get Directions</a></span>
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm font-bold text-amber-800">
              <Clock className="h-4 w-4" aria-hidden="true" /> Open 24 hours, 7 days a week
            </p>
          </div>
          <figure className="overflow-hidden rounded-3xl shadow-2xl">
            <img src="/images/webp/gmb-exterior-night-sign.webp" alt="Faizi Pets Health Clinic sign lit at night in Bahria Town Rawalpindi, open 24/7 for pet emergencies" width={800} height={600} loading="eager" decoding="async" className="aspect-[4/3] w-full object-cover" />
          </figure>
        </section>

        <section aria-labelledby="emergency-signs" className="brand-card rounded-3xl border border-red-100 bg-white p-7 shadow-sm sm:p-9">
          <h2 id="emergency-signs" className="flex items-center gap-2 text-2xl font-black text-slate-900 font-outfit sm:text-3xl">
            <AlertTriangle className="h-7 w-7 shrink-0 text-[#92140C]" aria-hidden="true" />
            Signs your pet needs care <span className="text-[#92140C]">now</span>
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">
            These are general warning signs, not a diagnosis. If you see any of them, do not wait until
            morning — call {CLINIC_INFO.phone} straight away.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {EMERGENCY_SIGNS.map((sign) => (
              <li key={sign} className="flex items-start gap-2.5 rounded-2xl bg-[#FDFBF7] px-4 py-3 text-sm font-semibold leading-relaxed text-slate-800">
                <HeartPulse className="mt-0.5 h-4 w-4 shrink-0 text-[#92140C]" aria-hidden="true" /> {sign}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="emergency-journey" className="grid gap-5 md:grid-cols-3">
          {[
            { icon: Phone, title: '1. Call or WhatsApp', text: `Ring ${CLINIC_INFO.phone} and describe the signs. We will tell you honestly whether to come in now.` },
            { icon: Car, title: '2. Travel safely', text: 'Keep your pet warm, still and secure in a carrier or on a blanket. Do not give human medicines unless a vet tells you to.' },
            { icon: ClipboardCheck, title: '3. Examination first', text: 'On arrival we examine your pet, explain what we find and confirm the cost with you before treatment starts.' },
          ].map((step) => (
            <article key={step.title} className="brand-card rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#92140C] text-amber-300 shadow-md">
                <step.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-black text-slate-900 font-outfit">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
            </article>
          ))}
        </section>
        <AppointmentCta />
      </div>
    </div>
  );
}

export function MicrobiologyPage() {
  usePageMeta({
    title: `Veterinary Microbiology & Diagnostics in Rawalpindi | ${CLINIC_INFO.name}`,
    description: `PhD Microbiology-led diagnostics at ${CLINIC_INFO.name}, Bahria Town Phase 8, Rawalpindi: pathogen identification, drug-resistance awareness, parasitic resistance and weight-calibrated deworming.`,
    path: '/microbiology',
    image: '/images/webp/gmb-treatment-counter.webp',
  });
  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        eyebrow="Microbiology & Diagnostics"
        title="Find the cause,"
        highlight="then treat it"
        description="Faizi Pets Health Clinic is led by Dr. Kalimullah Khan — DVM, M.Phil Physiology (UVAS Lahore) and PhD in Microbiology (Quaid-i-Azam University) — with over 16 years of clinical and academic experience."
        breadcrumb={[{ label: 'Microbiology' }]}
      />
      <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <section className="grid items-center gap-8 lg:grid-cols-2" aria-labelledby="micro-why">
          <figure className="overflow-hidden rounded-3xl shadow-2xl">
            <img src="/images/webp/gmb-treatment-counter.webp" alt="Treatment and diagnostics counter at Faizi Pets Health Clinic, Bahria Town Rawalpindi" width={800} height={600} loading="eager" decoding="async" className="aspect-[4/3] w-full object-cover" />
          </figure>
          <div>
            <h2 id="micro-why" className="text-3xl font-black text-slate-900 font-outfit sm:text-4xl">
              Why microbiology <span className="text-[#92140C]">matters for your pet</span>
            </h2>
            <div className="mt-4 space-y-3 leading-relaxed text-slate-600">
              <p>Many pet illnesses look alike from the outside. Laboratory diagnostics and on-site microbiology testing help identify the pathogen or underlying condition behind the symptoms, so treatment targets the real cause instead of guesswork.</p>
              <p>That matters for two growing problems. Antimicrobial (drug) resistance builds up when medicines are used without a confirmed diagnosis, and parasites can develop resistance when deworming is irregular or under-dosed. Diagnosis first, then targeted, correctly dosed treatment, helps protect your pet and keeps medicines effective.</p>
              <p>General guidance only — your pet&apos;s own plan is always set after examination at the clinic.</p>
            </div>
            <div className="mt-6"><CallWhatsApp context="Hello Faizi Pets Health Clinic, I have a question about diagnostics / deworming for my pet." /></div>
          </div>
        </section>

        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-label="Microbiology focus areas">
          {[
            { icon: FlaskConical, title: 'Pathogen identification', text: 'Testing aimed at finding what is actually making your pet ill, before medicines are chosen.' },
            { icon: ShieldCheck, title: 'Drug resistance awareness', text: 'Targeted treatment after diagnosis helps slow antimicrobial resistance and avoids unnecessary medicines.' },
            { icon: HeartPulse, title: 'Parasitic resistance', text: 'Weight-calibrated deworming and flea, tick and ear-mite control, dosed for your pet — not guessed.' },
            { icon: ClipboardCheck, title: 'Deworming schedules', text: 'A clear schedule for puppies, kittens and adult pets, recorded so doses are never missed or doubled.' },
          ].map((card) => (
            <article key={card.title} className="brand-card rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F2C59] text-amber-300 shadow-md">
                <card.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-black text-slate-900 font-outfit">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.text}</p>
            </article>
          ))}
        </section>
      </div>
      <MicrobiologyExpertise />
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <AppointmentCta />
      </div>
    </div>
  );
}

export function FaqPage() {
  usePageMeta({
    title: `Pet Care FAQs — 24/7 Vet in Bahria Town Rawalpindi | ${CLINIC_INFO.name}`,
    description: `Straight answers from ${CLINIC_INFO.name}: emergency hours, vaccination, deworming, boarding with daily WhatsApp photo updates, pricing and booking in Bahria Town Phase 8, Rawalpindi.`,
    path: '/faq',
    image: '/images/webp/faq-pets.webp',
  });
  useEffect(() => injectJsonLd('faq-page-schema', {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question', name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }), []);
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Frequently Asked Questions"
        title="Straight answers,"
        highlight="no guesswork"
        description="The questions owners in Bahria Town and Rawalpindi ask us most — emergencies, vaccines, boarding, prices and booking."
        breadcrumb={[{ label: 'FAQ' }]}
      />
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <figure className="mx-auto max-w-3xl overflow-hidden rounded-3xl shadow-2xl">
          <img src="/images/webp/faq-pets.webp" alt="Cat and dog sitting together in a bright veterinary clinic reception" width={800} height={600} loading="eager" decoding="async" className="aspect-[4/3] w-full object-cover sm:aspect-[16/9]" />
        </figure>
      </div>
      <FaqSection />
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <AppointmentCta />
      </div>
    </div>
  );
}

const PROFILE_IMAGES: Record<number, string> = {
  1: '/images/webp/doctor-kalim-profile.webp',
  2: '/images/webp/doctor-zabaat-profile.webp',
};

export function DoctorsPage() {
  usePageMeta({
    title: `Our Doctors — Vets in Bahria Town Rawalpindi | ${CLINIC_INFO.name}`,
    description: `Meet Dr. Kalimullah Khan (DVM, M.Phil Physiology, PhD in Microbiology) and Dr. Zabaat Faizi (DVM, MPhil Animal Nutrition) at ${CLINIC_INFO.name}, Bahria Town Phase 8, Rawalpindi — open 24/7.`,
    path: '/doctors',
    image: '/images/webp/doctor-kalim-profile.webp',
  });
  useEffect(() => injectJsonLd('doctors-schema', {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: DOCTORS_INFO.map((d, i) => ({
      '@type': 'ListItem', position: i + 1,
      item: {
        '@type': 'Person', name: d.name, jobTitle: d.title,
        worksFor: { '@type': 'VeterinaryCare', name: CLINIC_INFO.name, url: 'https://www.faizipets.com/' },
        alumniOf: d.degrees.map((deg) => ({ '@type': 'CollegeOrUniversity', name: deg.institution })),
        hasCredential: d.degrees.map((deg) => ({
          '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: deg.full,
        })),
        knowsAbout: d.specialties,
      },
    })),
  }), []);
  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        eyebrow="Meet the Vets"
        title="The doctors behind"
        highlight="Faizi Pets"
        description="Two doctors, one habit in common: find the cause first, then treat it. Here is who will be looking after your pet, day or night."
        breadcrumb={[{ label: 'Doctors' }]}
      />
      <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        {DOCTORS_INFO.map((doctor) => (
          <article key={doctor.id} className="brand-card grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <img
              src={PROFILE_IMAGES[doctor.id] || doctor.image}
              alt={`${doctor.name}, ${doctor.title}, at ${CLINIC_INFO.name} in Bahria Town Phase 8, Rawalpindi`}
              width={672} height={504} loading="lazy" decoding="async"
              className="aspect-[4/3] h-full w-full object-cover"
            />
            <div className="p-7 sm:p-9">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-brand-800">
                <Award className="h-3.5 w-3.5" aria-hidden="true" /> {doctor.title}
              </p>
              <h2 className="mt-4 text-3xl font-black text-slate-900 font-outfit">{doctor.name}</h2>
              <ul className="mt-4 space-y-2">
                {doctor.degrees.map((deg) => (
                  <li key={deg.abbr} className="flex items-start gap-2 text-sm font-semibold text-slate-800">
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#92140C]" aria-hidden="true" />
                    <span>{deg.full} — {deg.institution}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 leading-relaxed text-slate-600">{doctor.bio}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {doctor.specialties.map((s) => (
                  <span key={s} className="rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-slate-700">{s}</span>
                ))}
              </div>
              <p className="mt-5 border-l-4 border-amber-400 pl-4 text-sm italic leading-relaxed text-slate-600">
                “{doctor.consultationPhilosophy}”
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/book-appointment" className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#92140C] px-5 py-2.5 text-sm font-extrabold text-white shadow transition hover:bg-[#7a100a] active:scale-95 ${focusRing}`}>
                  <Calendar className="h-4 w-4" aria-hidden="true" /> Book a consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a href={wa(`Hello Faizi Pets Health Clinic, I would like to ask ${doctor.name} about my pet.`)} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-extrabold text-[#0b2145] shadow transition hover:brightness-95 active:scale-95 ${focusRing}`}>
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </div>
          </article>
        ))}
        <AppointmentCta />
      </div>
    </div>
  );
}
