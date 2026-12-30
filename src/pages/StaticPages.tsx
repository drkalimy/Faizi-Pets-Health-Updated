import React from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { AppointmentSection } from '../components/AppointmentSection';
import { ContactSection } from '../components/ContactSection';
import { DoctorSection } from '../components/DoctorSection';
import { GallerySection } from '../components/GallerySection';
import { CLINIC_INFO, CLINIC_SERVICES } from '../data/clinicData';
import { usePageMeta } from '../lib/seo';
import { AppointmentCta, PageHero, focusRing } from './shared';

export function AboutPage() {
  const navigate = useNavigate();
  usePageMeta({
    title: `About Us & Our Doctors | ${CLINIC_INFO.name}`,
    description: `${CLINIC_INFO.subTagline} Meet the veterinary team at ${CLINIC_INFO.name} in Bahria Town Phase 8, Rawalpindi.`,
    path: '/about',
  });
  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        eyebrow="About Faizi Pets"
        title="Compassionate, science-based"
        highlight="veterinary care"
        description={CLINIC_INFO.subTagline}
        breadcrumb={[{ label: 'About' }]}
      />
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: <Clock className="h-5 w-5 text-emerald-600" />, label: 'Opening Hours', value: CLINIC_INFO.hours },
            { icon: <MapPin className="h-5 w-5 text-[#92140C]" />, label: 'Location', value: CLINIC_INFO.address },
            { icon: <Phone className="h-5 w-5 text-[#0F2C59]" />, label: 'Phone / WhatsApp', value: CLINIC_INFO.phoneFormatted },
            { icon: <Mail className="h-5 w-5 text-amber-600" />, label: 'Email', value: CLINIC_INFO.email },
          ].map((item) => (
            <div key={item.label} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F8F6F0]">{item.icon}</span>
              <p className="mt-3 text-[11px] font-extrabold uppercase tracking-widest text-slate-400">{item.label}</p>
              <p className="mt-1 text-sm font-bold leading-relaxed text-slate-800">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
      <DoctorSection onOpenBooking={() => navigate('/book-appointment')} />
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <section aria-labelledby="about-services" className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm sm:p-9">
          <h2 id="about-services" className="text-2xl font-black text-slate-900 font-outfit sm:text-3xl">
            Our <span className="text-[#92140C]">services</span>
          </h2>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {CLINIC_SERVICES.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.id}`}
                className={`rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-sm font-bold text-slate-700 transition hover:border-red-200 hover:bg-red-50 hover:text-[#92140C] ${focusRing}`}
              >
                {service.title}
              </Link>
            ))}
          </div>
        </section>
        <div className="mt-10">
          <AppointmentCta />
        </div>
      </div>
    </div>
  );
}

export function GalleryPage() {
  usePageMeta({
    title: `Clinic Gallery | ${CLINIC_INFO.name}`,
    description: `Take a photo tour of ${CLINIC_INFO.name} in Bahria Town Phase 8, Rawalpindi.`,
    path: '/gallery',
  });
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Clinic Photo Tour"
        title="Inside"
        highlight="Faizi Pets"
        description="A look inside our clinic, treatment areas and the pets in our care."
        breadcrumb={[{ label: 'Gallery' }]}
      />
      <GallerySection />
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <AppointmentCta />
      </div>
    </div>
  );
}

export function BookAppointmentPage() {
  const [searchParams] = useSearchParams();
  const service = searchParams.get('service') || undefined;
  usePageMeta({
    title: `Book an Appointment | ${CLINIC_INFO.name}`,
    description: `Book a veterinary appointment at ${CLINIC_INFO.name}, Bahria Town Phase 8 Rawalpindi. Open 24/7 — confirm instantly on WhatsApp.`,
    path: '/book-appointment',
  });
  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        eyebrow="Book a Visit"
        title="Book an"
        highlight="appointment"
        description="Tell us about your pet and preferred time. We will save your request and give you a one-tap WhatsApp confirmation with our 24/7 reception desk."
        breadcrumb={[{ label: 'Book Appointment' }]}
      />
      <AppointmentSection preselectedService={service} />
    </div>
  );
}

export function ContactPage() {
  usePageMeta({
    title: `Contact & Location | ${CLINIC_INFO.name}`,
    description: `Contact ${CLINIC_INFO.name} at ${CLINIC_INFO.address}. Call or WhatsApp ${CLINIC_INFO.phoneFormatted} — open 24/7.`,
    path: '/contact',
  });
  return (
    <div className="bg-[#F8FAFC]">
      <PageHero
        eyebrow="Contact & Location"
        title="Visit"
        highlight="Faizi Pets"
        description={CLINIC_INFO.fullAddress}
        breadcrumb={[{ label: 'Contact' }]}
      />
      <ContactSection />
    </div>
  );
}
