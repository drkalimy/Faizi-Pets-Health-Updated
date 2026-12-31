import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Bug,
  Calendar,
  CheckCircle2,
  Clock,
  Home,
  Phone,
  Scissors,
  ShoppingBag,
  Stethoscope,
  Syringe,
  Truck,
} from 'lucide-react';
import { CLINIC_INFO, CLINIC_SERVICES } from '../data/clinicData';
import { injectJsonLd, usePageMeta } from '../lib/seo';
import { AppointmentCta, Breadcrumb, focusRing } from './shared';
import NotFoundPage from './NotFoundPage';
import { DiagnosticsAndSurgery, PricingTransparency, WhyChooseFaizi } from '../components/BrandSections';
import { VaccineCalculator } from '../components/VaccineCalculator';
import { WhatsAppIcon } from '../components/SocialButtons';

const ICONS: Record<string, React.ReactNode> = {
  Stethoscope: <Stethoscope className="h-8 w-8 text-[#92140C]" />,
  Syringe: <Syringe className="h-8 w-8 text-[#0F2C59]" />,
  Bug: <Bug className="h-8 w-8 text-amber-600" />,
  Scissors: <Scissors className="h-8 w-8 text-[#92140C]" />,
  Home: <Home className="h-8 w-8 text-[#0F2C59]" />,
  Truck: <Truck className="h-8 w-8 text-brand-800" />,
  ShoppingBag: <ShoppingBag className="h-8 w-8 text-[#92140C]" />,
};

export default function ServicePage() {
  const { slug } = useParams();
  const service = CLINIC_SERVICES.find((s) => s.id === slug);

  usePageMeta({
    title: service?.seoTitle || (service ? `${service.title} | ${CLINIC_INFO.name}` : 'Service not found'),
    description: service
      ? `${service.seoDescription || service.shortDesc} Open 24/7 in Bahria Town Phase 8, Rawalpindi — call ${CLINIC_INFO.phone}.`
      : undefined,
    path: service ? `/services/${service.id}` : undefined,
  });

  useEffect(() => {
    if (!service) return;
    return injectJsonLd('service-jsonld', {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: service.seoDescription || service.shortDesc,
      serviceType: service.category || service.subtitle,
      provider: {
        '@type': 'VeterinaryCare',
        name: CLINIC_INFO.name,
        telephone: CLINIC_INFO.phoneRaw,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'PLOT012-F1-A01, Service Road 2, Main Rafi Commercial, Phase 8 Bahria Town',
          addressLocality: 'Rawalpindi',
          addressRegion: 'Punjab',
          postalCode: CLINIC_INFO.postalCode,
          addressCountry: 'PK',
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
        },
        sameAs: [
          CLINIC_INFO.socialLinks.facebook,
          CLINIC_INFO.socialLinks.instagram,
          CLINIC_INFO.socialLinks.whatsapp,
        ],
      },
      areaServed: [
        { '@type': 'Place', name: 'Bahria Town Rawalpindi' },
        { '@type': 'City', name: 'Rawalpindi' },
        { '@type': 'City', name: 'Islamabad' },
      ],
      url: `${window.location.origin}/services/${service.id}`,
    });
  }, [service]);

  if (!service) return <NotFoundPage />;

  const related = CLINIC_SERVICES.filter((s) => s.id !== service.id).slice(0, 3);
  const whatsappText = encodeURIComponent(
    `Hello Faizi Pets Health Clinic, I have a question about ${service.title}.`,
  );

  return (
    <div className="bg-[#F8FAFC]">
      {/* Hero */}
      <section className="paw-pattern relative overflow-hidden bg-gradient-to-b from-[#0F2C59] via-[#123a73] to-[#0F2C59] text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-[#92140C]/30 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="[&_a]:text-slate-300 [&_a:hover]:text-white [&_span]:text-slate-300 [&_[aria-current]]:text-white">
            <Breadcrumb items={[{ label: 'Services', to: '/#services' }, { label: service.title }]} />
          </div>
          <div className="mt-8 flex flex-wrap items-start gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white shadow-xl">
              {ICONS[service.iconName] || ICONS.ShoppingBag}
            </div>
            <div className="min-w-0 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-amber-300/40 bg-amber-400/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-amber-300">
                  {service.subtitle}
                </span>
                {service.badge && (
                  <span className="rounded-full border border-red-300/40 bg-[#92140C]/60 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-red-100">
                    {service.badge}
                  </span>
                )}
              </div>
              <h1 className="mt-3 text-4xl font-black tracking-tight font-outfit sm:text-5xl">{service.title}</h1>
              <p className="mt-3 text-base leading-relaxed text-slate-200 sm:text-lg">{service.shortDesc}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={`/book-appointment?service=${encodeURIComponent(service.title)}`}
              className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#92140C] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#7a100a] active:scale-95 ${focusRing}`}
            >
              <Calendar className="h-4 w-4" /> Book {service.title}
            </Link>
            <a
              href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-extrabold text-[#0b2145] shadow-lg transition hover:brightness-95 active:scale-95 ${focusRing}`}
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp Inquiry
            </a>
            <a
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className={`inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-white/20 active:scale-95 ${focusRing}`}
            >
              <Phone className="h-4 w-4 text-amber-300" /> {CLINIC_INFO.phone}
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Main content */}
          <div className="space-y-8 lg:col-span-8">
            <section aria-labelledby="service-about" className="brand-card rounded-3xl border border-slate-100 bg-white p-7 shadow-sm sm:p-9">
              <h2 id="service-about" className="text-2xl font-black text-slate-900 font-outfit sm:text-3xl">
                About this <span className="text-[#92140C]">service</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-700">{service.fullDesc}</p>
              {service.prepInstructions && (
                <p className="mt-4 rounded-2xl border border-brand-100 bg-brand-50 p-4 text-sm leading-relaxed text-slate-700">
                  <strong className="text-[#0F2C59]">Before your visit: </strong>
                  {service.prepInstructions}
                </p>
              )}
            </section>

            <section aria-labelledby="service-includes" className="brand-card rounded-3xl border border-slate-100 bg-white p-7 shadow-sm sm:p-9">
              <h2 id="service-includes" className="text-2xl font-black text-slate-900 font-outfit sm:text-3xl">
                What&apos;s <span className="text-[#92140C]">included</span>
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-4 text-sm font-medium text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#92140C]" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-amber-200/80 bg-amber-50 p-4 text-sm font-semibold text-amber-900">
                <Clock className="h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
                <p>
                  <span className="font-extrabold">Recommended frequency: </span>
                  {service.recommendedFrequency}
                </p>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="brand-card brand-card-dark paw-pattern rounded-3xl bg-[#0F2C59] p-7 text-white shadow-2xl">
              <p className="text-xs font-extrabold uppercase tracking-widest text-amber-300">Open 24 hours / 7 days</p>
              <h2 className="mt-2 text-xl font-black font-outfit">Book this service</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {CLINIC_INFO.name}, {CLINIC_INFO.address}.
              </p>
              <Link
                to={`/book-appointment?service=${encodeURIComponent(service.title)}`}
                className={`mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#92140C] px-5 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#7a100a] active:scale-95 ${focusRing}`}
              >
                <Calendar className="h-4 w-4" /> BOOK APPOINTMENT
              </Link>
              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className={`mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-white/20 ${focusRing}`}
              >
                <Phone className="h-4 w-4 text-amber-300" /> CALL {CLINIC_INFO.phone}
              </a>
            </div>

            <nav aria-label="Other services" className="brand-card rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
              <h2 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">All services</h2>
              <ul className="mt-3 space-y-1">
                {CLINIC_SERVICES.map((s) => (
                  <li key={s.id}>
                    <Link
                      to={`/services/${s.id}`}
                      aria-current={s.id === service.id ? 'page' : undefined}
                      className={`flex min-h-11 items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${focusRing} ${
                        s.id === service.id
                          ? 'bg-red-50 text-[#92140C]'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-[#92140C]'
                      }`}
                    >
                      {s.title}
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>

        {service.id === 'vaccination' && (
          <div className="-mx-4 mt-14 sm:-mx-6 lg:-mx-8">
            <VaccineCalculator />
          </div>
        )}
        {service.id === 'treatment-consultation' && (
          <div className="-mx-4 mt-14 sm:-mx-6 lg:-mx-8">
            <DiagnosticsAndSurgery />
          </div>
        )}

        <div className="mt-14 space-y-6">
          <WhyChooseFaizi compact />
          <PricingTransparency compact />
        </div>

        {/* Related services */}
        <section aria-labelledby="related-services" className="mt-16">
          <h2 id="related-services" className="text-3xl font-black text-slate-900 font-outfit">
            Related <span className="text-[#92140C]">services</span>
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((s) => (
              <article key={s.id} className="brand-card group flex flex-col rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition hover:shadow-2xl">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-[#F8F6F0]">
                  {ICONS[s.iconName] || ICONS.ShoppingBag}
                </div>
                <h3 className="mt-4 text-xl font-black text-slate-900 font-outfit group-hover:text-[#92140C] transition-colors">
                  <Link to={`/services/${s.id}`} className={`rounded-sm ${focusRing}`}>
                    {s.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{s.shortDesc}</p>
                <Link
                  to={`/services/${s.id}`}
                  className={`mt-4 inline-flex min-h-11 items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#0F2C59] hover:text-[#92140C] rounded-sm ${focusRing}`}
                >
                  Learn details <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-14">
          <AppointmentCta service={service.title} />
        </div>
      </div>
    </div>
  );
}
