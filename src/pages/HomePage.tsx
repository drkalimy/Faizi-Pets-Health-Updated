import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { HomeFarmStrip } from '../components/HomeFarmStrip';
import { ServicesSection } from '../components/ServicesSection';
import { DoctorSection } from '../components/DoctorSection';
import { VaccineCalculator } from '../components/VaccineCalculator';
import { GallerySection } from '../components/GallerySection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { FaqSection } from '../components/FaqSection';
import { AppointmentSection } from '../components/AppointmentSection';
import { ContactSection } from '../components/ContactSection';
import { SeoHead } from '../components/SeoHead';
import {
  DiagnosticsAndSurgery,
  EmergencyBand,
  HowVisitWorks,
  MicrobiologyExpertise,
  PetCareTips,
  PricingTransparency,
  ServiceArea,
  VisitCards,
  WhyChooseFaizi,
} from '../components/BrandSections';
import { CLINIC_INFO } from '../data/clinicData';
import { ServiceItem } from '../types';
import { usePageMeta } from '../lib/seo';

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

  // Landing on /?service=... preselects the booking form and scrolls to it.
  useEffect(() => {
    if (preselectedService) {
      const el = document.getElementById('booking-form') || document.getElementById('booking');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [preselectedService]);

  const openBooking = () => navigate('/book-appointment');
  const openBookingWithService = (serviceTitle: string) =>
    navigate(`/book-appointment?service=${encodeURIComponent(serviceTitle)}`);

  return (
    <>
      <SeoHead activeService={activeServiceForSeo} />
      <Hero onOpenBooking={openBooking} />
      <WhyChooseFaizi />
      <div className="py-10 sm:py-12">
        <HomeFarmStrip onOpenBooking={openBooking} />
      </div>
      <ServicesSection
        activeService={activeServiceForSeo}
        onActiveServiceChange={setActiveServiceForSeo}
        onSelectServiceForBooking={openBookingWithService}
      />
      <DiagnosticsAndSurgery />
      <MicrobiologyExpertise />
      <HowVisitWorks />
      <DoctorSection onOpenBooking={openBooking} />
      <EmergencyBand />
      <VaccineCalculator />
      <GallerySection />
      <TestimonialsSection />
      <PetCareTips />
      <ServiceArea />
      <VisitCards />
      <PricingTransparency />
      <FaqSection />
      <AppointmentSection preselectedService={preselectedService} />
      <ContactSection />
    </>
  );
}
