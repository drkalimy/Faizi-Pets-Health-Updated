/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HomeFarmStrip } from './components/HomeFarmStrip';
import { ServicesSection } from './components/ServicesSection';
import { DoctorSection } from './components/DoctorSection';
import { VaccineCalculator } from './components/VaccineCalculator';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { AppointmentSection } from './components/AppointmentSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { EmergencyFloatingBar } from './components/EmergencyFloatingBar';
import { SeoHead } from './components/SeoHead';
import { CLINIC_SERVICES } from './data/clinicData';
import { ServiceItem } from './types';
import { ArrowUp } from 'lucide-react';

export default function App() {
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<string | undefined>(undefined);
  const [activeServiceForSeo, setActiveServiceForSeo] = useState<ServiceItem | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(currentProgress);
      }
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleHashCheck = () => {
      const hash = window.location.hash;
      if (hash && hash.includes('service')) {
        const cleanId = hash.replace('#service/', '').replace('#service-', '').replace('#services/', '');
        const found = CLINIC_SERVICES.find(s => s.id === cleanId || s.id.includes(cleanId));
        if (found) {
          setActiveServiceForSeo(found);
        }
      }
    };

    handleHashCheck();
    window.addEventListener('hashchange', handleHashCheck);
    return () => window.removeEventListener('hashchange', handleHashCheck);
  }, []);

  const handleOpenBookingWithService = (serviceTitle?: string) => {
    setSelectedServiceForBooking(serviceTitle);
    const bookingFormElem = document.getElementById('booking-form') || document.getElementById('booking');
    if (bookingFormElem) {
      bookingFormElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-sky-600 selection:text-white pb-16 relative">
      {/* Scroll Progress Bar at Top */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-slate-200/50 z-50 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#0F2C59] via-[#92140C] to-amber-500 transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Dynamic SEO JSON-LD Schemas & Meta-Tags */}
      <SeoHead activeService={activeServiceForSeo} />

      {/* Main Navigation Header */}
      <Navbar onOpenBooking={() => handleOpenBookingWithService()} />

      {/* Main Page Sections */}
      <main>
        <Hero onOpenBooking={() => handleOpenBookingWithService()} />

        {/* Home & Farm Visits Feature Strip */}
        <div className="py-10 sm:py-12">
          <HomeFarmStrip onOpenBooking={() => handleOpenBookingWithService()} />
        </div>

        <ServicesSection
          activeService={activeServiceForSeo}
          onActiveServiceChange={setActiveServiceForSeo}
          onSelectServiceForBooking={(service) => handleOpenBookingWithService(service)}
        />
        <DoctorSection onOpenBooking={() => handleOpenBookingWithService()} />
        <VaccineCalculator />
        <GallerySection />
        <TestimonialsSection />
        <FaqSection />
        <AppointmentSection
          preselectedService={selectedServiceForBooking}
          onClearPreselectedService={() => setSelectedServiceForBooking(undefined)}
        />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenBooking={() => handleOpenBookingWithService()} />

      {/* Scroll To Top Floating Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-4 sm:right-6 z-40 p-3 rounded-2xl bg-slate-900/90 text-white shadow-xl hover:bg-[#92140C] backdrop-blur-md transition-all duration-300 border border-slate-700/50 hover:scale-110 cursor-pointer"
          aria-label="Scroll back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Sticky Bottom Emergency CTA Bar */}
      <EmergencyFloatingBar onOpenBooking={() => handleOpenBookingWithService()} />
    </div>
  );
}
