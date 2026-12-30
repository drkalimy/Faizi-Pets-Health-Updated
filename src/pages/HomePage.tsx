import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { ServicesSection } from '../components/ServicesSection';
import { DoctorSection } from '../components/DoctorSection';
import { GallerySection } from '../components/GallerySection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { FaqSection } from '../components/FaqSection';
import { SeoHead } from '../components/SeoHead';
import {
  BrandCtaBand,
  HowVisitWorks,
  MicrobiologyExpertise,
  PetCareTips,
  PricingTeaser,
  TrustStrip,
  VisitAndServiceArea,
  WhyChooseFaizi,
} from '../components/BrandSections';
import { ServiceItem } from '../types';
import { usePageMeta } from '../lib/seo';

/**
 * Homepage flow (kept short and scannable — detail lives behind buttons
 * and on the inner pages):
 * Hero → trust strip → Services → Why choose → Microbiology → Doctors →
 * How a visit works → Pricing teaser → Reviews → Gallery teaser →
 * Blog tips teaser (incl. vaccine calculator card) → FAQ (4) →
 * Visit/contact + service area → final CTA.
 *
 * Moved off the homepage: HomeFarmStrip (covered by the service card),
 * DiagnosticsAndSurgery (treatment service page), VaccineCalculator
 * (vaccination service page), AppointmentSection form (/book-appointment),
 * ContactSection (merged visit section here, full page at /contact).
 */
export default function HomePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || undefined;
  const [activeServiceForSeo, setActiveServiceForSeo] = useState<ServiceItem | null>(null);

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

  const openBooking = () => navigate('/book-appointment');
  const openBookingWithService = (serviceTitle: string) =>
    navigate(`/book-appointment?service=${encodeURIComponent(serviceTitle)}`);

  return (
    <>
      <SeoHead activeService={activeServiceForSeo} />
      <Hero onOpenBooking={openBooking} />
      <TrustStrip />
      <ServicesSection
        activeService={activeServiceForSeo}
        onActiveServiceChange={setActiveServiceForSeo}
        onSelectServiceForBooking={openBookingWithService}
      />
      <WhyChooseFaizi />
      <MicrobiologyExpertise />
      <DoctorSection onOpenBooking={openBooking} />
      <HowVisitWorks compact />
      <PricingTeaser />
      <TestimonialsSection />
      <GallerySection teaser />
      <PetCareTips compact />
      <FaqSection limit={4} />
      <VisitAndServiceArea />
      <section aria-label="Book a visit at Faizi Pets Health Clinic" className="overflow-x-clip bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <BrandCtaBand />
        </div>
      </section>
    </>
  );
}
