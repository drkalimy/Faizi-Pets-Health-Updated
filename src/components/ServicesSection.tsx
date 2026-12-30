import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CLINIC_SERVICES, CLINIC_INFO } from '../data/clinicData';
import { ServiceItem } from '../types';
import { Stethoscope, Syringe, Bug, Scissors, Home, ShoppingBag, Truck, ArrowRight, CheckCircle2, Clock, X, MessageSquare, Calendar, Share2, Check, ChevronLeft, ChevronRight, Tag } from 'lucide-react';

/** Homepage card photos (WebP, 800x600) keyed by service id. */
const SERVICE_IMAGES: Record<string, { src: string; alt: string }> = {
  'home-farm-visits': { src: '/images/webp/home-visit.webp', alt: 'Veterinarian on a home and farm visit for pets and farm animals near Bahria Town Rawalpindi' },
  'treatment-consultation': { src: '/images/webp/consultation.webp', alt: 'Veterinary consultation and treatment for a pet at Faizi Pets Health Clinic, Bahria Town Rawalpindi' },
  vaccination: { src: '/images/webp/vaccination.webp', alt: 'Dog and cat vaccination with cold-chain stored vaccines at Faizi Pets Health Clinic Rawalpindi' },
  deworming: { src: '/images/webp/deworming.webp', alt: 'Deworming and flea and tick parasite control for dogs and cats in Bahria Town Rawalpindi' },
  grooming: { src: '/images/webp/grooming.webp', alt: 'Pet grooming, bathing and coat care for dogs and cats at Faizi Pets Health Clinic' },
  boarding: { src: '/images/webp/boarding.webp', alt: 'Pet boarding and overnight care with veterinary supervision in Bahria Town Phase 8 Rawalpindi' },
  'food-accessories': { src: '/images/webp/pharmacy.webp', alt: 'Veterinary pharmacy, prescription diets and pet food at Faizi Pets Health Clinic Rawalpindi' },
};

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
  activeService: ServiceItem | null;
  onActiveServiceChange: (service: ServiceItem | null) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForBooking,
  activeService,
  onActiveServiceChange,
}) => {
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Stethoscope':
        return <Stethoscope className="w-7 h-7 text-[#92140C]" />;
      case 'Syringe':
        return <Syringe className="w-7 h-7 text-[#0F2C59]" />;
      case 'Bug':
        return <Bug className="w-7 h-7 text-amber-600" />;
      case 'Scissors':
        return <Scissors className="w-7 h-7 text-emerald-600" />;
      case 'Home':
        return <Home className="w-7 h-7 text-indigo-600" />;
      case 'Truck':
        return <Truck className="w-7 h-7 text-sky-700" />;
      case 'ShoppingBag':
      default:
        return <ShoppingBag className="w-7 h-7 text-[#92140C]" />;
    }
  };

  const handleOpenService = (service: ServiceItem) => {
    onActiveServiceChange(service);
    window.history.replaceState(null, '', `#service/${service.id}`);
  };

  const handleCloseModal = () => {
    onActiveServiceChange(null);
    window.history.replaceState(null, '', '#services');
  };

  const handleCopyLink = (serviceId: string) => {
    const url = `${window.location.origin}/services/${serviceId}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  // Find index for next/prev service in modal
  const currentIndex = activeService ? CLINIC_SERVICES.findIndex(s => s.id === activeService.id) : -1;
  const prevService = currentIndex > 0 ? CLINIC_SERVICES[currentIndex - 1] : CLINIC_SERVICES[CLINIC_SERVICES.length - 1];
  const nextService = currentIndex >= 0 && currentIndex < CLINIC_SERVICES.length - 1 ? CLINIC_SERVICES[currentIndex + 1] : CLINIC_SERVICES[0];

  return (
    <section id="services" className="scroll-mt-24 py-16 sm:py-20 bg-[#F8FAFC] relative overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold bg-sky-100 text-sky-700 uppercase tracking-widest border border-sky-200">
            What we do
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 font-outfit tracking-tight">
            Our Veterinary <span className="text-[#92140C]">Services</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Most pets who walk through our door need one of these seven things. Pick yours to see what it involves, or just call — we will point you the right way.
          </p>
        </div>

        {/* Services Grid */}
        <div className="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 lg:gap-6">
          {CLINIC_SERVICES.map((service) => (
            <div
              key={service.id}
              className="group relative flex w-[85%] max-w-sm shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:border-sky-200 hover:shadow-2xl sm:w-auto sm:max-w-none sm:shrink"
            >
              <div>
                {/* Card photo */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={SERVICE_IMAGES[service.id]?.src}
                    alt={SERVICE_IMAGES[service.id]?.alt || `${service.title} at Faizi Pets Health Clinic, Bahria Town Rawalpindi`}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {service.badge && (
                    <span className="absolute left-4 top-4 rounded-full border border-red-200 bg-white/95 px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-[#92140C] shadow-sm">
                      {service.badge}
                    </span>
                  )}
                </div>
                <div className="p-6 sm:p-7">
                {/* Header Badge & Icon */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#F8F6F0] border border-slate-200 flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xs">
                    {getServiceIcon(service.iconName)}
                  </div>
                </div>

                {/* Service Title */}
                <h3 className="text-2xl font-black text-slate-900 font-outfit mb-2 group-hover:text-[#92140C] transition-colors">
                  <Link to={`/services/${service.id}`} className="rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]">
                    {service.title}
                  </Link>
                </h3>
                <p className="text-xs font-bold text-[#0F2C59] uppercase tracking-wider mb-4">
                  {service.subtitle}
                </p>

                {/* Short Description */}
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  {service.shortDesc}
                </p>

                {/* Features List Preview */}
                <ul className="space-y-2 text-xs text-slate-700 font-medium">
                  {service.features.slice(0, 3).map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mx-6 flex items-center justify-between gap-3 border-t border-slate-100 py-4 sm:mx-7">
                <Link
                  to={`/services/${service.id}`}
                  aria-label={`Learn more about ${service.title}`}
                  className="inline-flex min-h-11 items-center gap-1 rounded-sm text-xs font-bold text-[#0F2C59] transition-colors hover:text-[#92140C] group/btn cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]"
                >
                  <span>Learn Details</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to={`/book-appointment?service=${encodeURIComponent(service.title)}`}
                  aria-label={`Book ${service.title}`}
                  className="inline-flex min-h-11 items-center px-3.5 py-2 rounded-xl bg-[#92140C] hover:bg-[#7a100a] text-white font-bold text-xs transition-all shadow-xs hover:shadow-md flex items-center gap-1.5 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] focus-visible:ring-offset-2"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book This</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Service Details with Dynamic SEO & Navigation */}
        {activeService && (
          <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-200 my-8 animate-in fade-in zoom-in-95 duration-200">
              
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-6 right-6 inline-flex min-h-11 min-w-11 items-center justify-center p-2.5 rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors z-10 cursor-pointer"
                aria-label="Close detail modal"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Modal Content */}
              <div className="space-y-6">
                
                {/* Top Header & Service Indicator */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 pr-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <Tag className="w-3 h-3 text-emerald-600" />
                    <span>{activeService.category || 'Veterinary Service'}</span>
                  </span>

                  {/* Share Link Button */}
                  <button
                    onClick={() => handleCopyLink(activeService.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#0F2C59] bg-slate-100 hover:bg-slate-200 min-h-11 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                    title="Copy direct share link for this service"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Link Copied!</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Share Service Link</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center shrink-0">
                    {getServiceIcon(activeService.iconName)}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#0F2C59] uppercase tracking-wider">{activeService.subtitle}</span>
                    <h3 className="text-2xl font-black text-slate-900 font-outfit">{activeService.title}</h3>
                  </div>
                </div>

                <p className="text-slate-700 text-sm leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                  {activeService.fullDesc}
                </p>

                {/* Key Features Breakdown */}
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Service Capabilities & Medical Inclusions</h4>
                  <div className="grid sm:grid-cols-2 gap-2 text-xs font-medium text-slate-700">
                    {activeService.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 bg-white p-2.5 rounded-xl border border-slate-200 shadow-2xs">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SEO Keywords / Topics Badge list */}
                {activeService.keywords && activeService.keywords.length > 0 && (
                  <div className="pt-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block mb-1.5">Target Healthcare Index</span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeService.keywords.map((kw, i) => (
                        <span key={i} className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-md border border-slate-200/60">
                          #{kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recommended Schedule */}
                <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200/80 flex items-center gap-3 text-xs text-amber-900 font-semibold">
                  <Clock className="w-5 h-5 text-amber-700 shrink-0" />
                  <div>
                    <span className="block font-bold">Recommended Frequency & Schedule:</span>
                    <span className="font-medium text-amber-800">{activeService.recommendedFrequency}</span>
                  </div>
                </div>

                {/* Service Switcher Navigation */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs font-bold text-slate-600">
                  <button
                    onClick={() => handleOpenService(prevService)}
                    className="flex items-center gap-1 text-slate-600 hover:text-[#92140C] transition-colors min-h-11 py-1 px-2 rounded-lg hover:bg-slate-50 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span className="hidden sm:inline">Prev: {prevService.title}</span>
                    <span className="sm:hidden">Prev Service</span>
                  </button>

                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                    {currentIndex + 1} of {CLINIC_SERVICES.length}
                  </span>

                  <button
                    onClick={() => handleOpenService(nextService)}
                    className="flex items-center gap-1 text-slate-600 hover:text-[#92140C] transition-colors min-h-11 py-1 px-2 rounded-lg hover:bg-slate-50 cursor-pointer"
                  >
                    <span className="hidden sm:inline">Next: {nextService.title}</span>
                    <span className="sm:hidden">Next Service</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Action Buttons in Modal */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={() => {
                      const title = activeService.title;
                      handleCloseModal();
                      onSelectServiceForBooking(title);
                    }}
                    className="flex-1 py-3.5 px-4 rounded-xl bg-[#92140C] text-white font-bold text-sm hover:bg-[#7a100a] transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer active:scale-98"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>BOOK {activeService.title.toUpperCase()}</span>
                  </button>

                  <a
                    href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=Hello%20Dr.%20Faizi%20Pets%20Health%20Clinic,%20I%20have%20a%20question%20about%20${encodeURIComponent(activeService.title)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-xs active:scale-98"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WHATSAPP INQUIRY</span>
                  </a>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

