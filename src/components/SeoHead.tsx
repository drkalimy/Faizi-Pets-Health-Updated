import React, { useEffect } from 'react';
import { CLINIC_INFO, CLINIC_SERVICES } from '../data/clinicData';
import { ServiceItem } from '../types';

interface SeoHeadProps {
  activeService?: ServiceItem | null;
}

export const SeoHead: React.FC<SeoHeadProps> = ({ activeService }) => {
  useEffect(() => {
    // 1. Dynamic Title, Description, Keywords, Canonical URL
    const title = activeService
      ? (activeService.seoTitle || `${activeService.title} | ${CLINIC_INFO.name}`)
      : '24/7 Vet in Bahria Town Rawalpindi | Faizi Pets Health Clinic';

    const description = activeService
      ? (activeService.seoDescription || activeService.fullDesc)
      : "Faizi Pets Health Clinic is a 24/7 vet clinic in Bahria Safari Valley, Phase 8 Bahria Town, Rawalpindi — emergency care, cold-chain vaccination, grooming, boarding and home & farm visits. Call 0339-7111786.";

    const defaultKeywords = [
      "vet in bahria town rawalpindi",
      "24/7 emergency vet rawalpindi",
      "pet clinic near me bahria town",
      "vet clinic rawalpindi",
      "pet hospital bahria town",
      "dr faizi pets health clinic",
      "kalimullah khan vet",
      "dog vaccination rawalpindi",
      "cat grooming bahria town",
      "pet boarding rawalpindi",
      "home visit vet rawalpindi",
      "veterinary microbiologist"
    ];

    const keywords = activeService?.keywords && activeService.keywords.length > 0
      ? `${activeService.keywords.join(', ')}, ${CLINIC_INFO.name}, vet rawalpindi, bahria town pet clinic`
      : defaultKeywords.join(', ');

    const canonicalUrl = activeService
      ? `https://www.faizipets.com/services/${activeService.id}`
      : "https://www.faizipets.com/";

    // Update document title
    document.title = title;

    // Helper to safely set or create <meta> elements
    const setMetaTag = (selector: string, attributeName: string, attributeValue: string, content: string) => {
      let element = document.head.querySelector(selector) as HTMLMetaElement | null;
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attributeName, attributeValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Helper to set <link rel="canonical">
    let canonicalLink = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // Set standard meta tags
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);

    // OpenGraph meta tags
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', activeService ? 'service' : 'business.business');

    // Twitter card tags
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    // FAQ schema lives only on /about where FAQ is visible (server-injected).
    // 3. Dynamic Breadcrumb Schema
    const breadcrumbItems = [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.faizipets.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": "https://www.faizipets.com/#services"
      }
    ];

    if (activeService) {
      breadcrumbItems.push({
        "@type": "ListItem",
        "position": 3,
        "name": activeService.title,
        "item": canonicalUrl
      });
    } else {
      breadcrumbItems.push(
        {
          "@type": "ListItem",
          "position": 3,
          "name": "About Doctor",
          "item": "https://www.faizipets.com/about"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Appointment Booking",
          "item": "https://www.faizipets.com/book-appointment"
        }
      );
    }

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": breadcrumbItems
    };

    // 4. Overall Service OfferCatalog Schema
    const catalogSchema = {
      "@context": "https://schema.org",
      "@type": "VeterinaryCare",
        "knowsAbout": ["Veterinary microbiology", "Antimicrobial drug resistance", "Parasitic resistance", "Pet deworming", "Cold-chain vaccination"],
      "@id": "https://www.faizipets.com/#clinic",
      "name": CLINIC_INFO.name,
      "url": "https://www.faizipets.com/",
      "telephone": CLINIC_INFO.phoneRaw,
      "email": CLINIC_INFO.email,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "PLOT012-F1-A01, Service Road 2, Main Rafi Commercial, Phase 8 Bahria Town",
        "addressLocality": "Rawalpindi",
        "addressRegion": "Punjab",
        "postalCode": CLINIC_INFO.postalCode,
        "addressCountry": "PK"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59"
      },
      "geo": { "@type": "GeoCoordinates", "latitude": 33.5037419, "longitude": 73.094624 },
      "aggregateRating": { "@type": "AggregateRating", "ratingValue": "5.0", "reviewCount": 48 },
      "hasMap": CLINIC_INFO.googleMapsUrl,
      "areaServed": [
        { "@type": "Place", "name": "Bahria Town Rawalpindi" },
        { "@type": "City", "name": "Rawalpindi" },
        { "@type": "City", "name": "Islamabad" }
      ],
      "sameAs": [
        CLINIC_INFO.socialLinks.facebook,
        CLINIC_INFO.socialLinks.instagram,
        CLINIC_INFO.socialLinks.whatsapp
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Veterinary Healthcare & Pet Care Services",
        "itemListElement": CLINIC_SERVICES.map(srv => ({
          "@type": "OfferCatalog",
          "name": srv.title,
          "itemListElement": srv.features.map(f => ({
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": f,
              "description": `${f} under ${srv.title} at ${CLINIC_INFO.name}`
            }
          }))
        }))
      }
    };

    // Helper to manage JSON-LD scripts
    const updateJsonLd = (id: string, schemaObj: object) => {
      let script = document.getElementById(id) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        script.id = id;
        document.head.appendChild(script);
      }
      script.text = JSON.stringify(schemaObj);
    };

    document.getElementById('faq-schema')?.remove();
    updateJsonLd('breadcrumb-schema', breadcrumbSchema);
    updateJsonLd('catalog-schema', catalogSchema);

    // 5. Active Specific Service Schema JSON-LD
    if (activeService) {
      const activeServiceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `https://www.faizipets.com/services/${activeService.id}`,
        "name": activeService.title,
        "serviceType": activeService.subtitle,
        "category": activeService.category || "Veterinary Service",
        "description": activeService.fullDesc,
        "provider": {
          "@type": "VeterinaryCare",
        "knowsAbout": ["Veterinary microbiology", "Antimicrobial drug resistance", "Parasitic resistance", "Pet deworming", "Cold-chain vaccination"],
          "name": CLINIC_INFO.name,
          "telephone": CLINIC_INFO.phoneRaw,
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            "opens": "00:00",
            "closes": "23:59"
          },
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "PLOT012-F1-A01, Service Road 2, Main Rafi Commercial, Phase 8 Bahria Town",
            "addressLocality": "Rawalpindi",
            "addressRegion": "Punjab",
            "postalCode": "46300",
            "addressCountry": "PK"
          }
        },
        "areaServed": [
          {
            "@type": "City",
            "name": "Rawalpindi"
          },
          {
            "@type": "City",
            "name": "Islamabad"
          },
          {
            "@type": "AdministrativeArea",
            "name": "Bahria Town Phase 8"
          }
        ],
        "termsOfService": activeService.recommendedFrequency,
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": `${activeService.title} Features`,
          "itemListElement": activeService.features.map(feat => ({
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": feat
            }
          }))
        }
      };
      updateJsonLd('active-service-schema', activeServiceSchema);
    } else {
      const activeScript = document.getElementById('active-service-schema');
      if (activeScript) {
        document.head.removeChild(activeScript);
      }
    }

  }, [activeService]);

  return null;
};

