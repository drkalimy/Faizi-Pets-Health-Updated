import React from 'react';
import { CLINIC_INFO } from '../data/clinicData';

/**
 * Proper brand-icon social buttons (inline SVG, no external assets).
 * Facebook / Instagram / WhatsApp with brand colours, visible labels,
 * 44px+ tap targets, hover + focus states. Used in footer + contact.
 */

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="currentColor" aria-hidden="true">
    <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5Z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

export const WhatsAppIcon = ({ className = 'h-5 w-5 shrink-0' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z" />
  </svg>
);

const base =
  'inline-flex min-h-11 min-w-11 justify-center items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all motion-safe:hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2';

export function SocialButtons({ dark = false, iconsOnly = false }: { dark?: boolean; iconsOnly?: boolean }) {
  const offset = dark ? 'focus-visible:ring-offset-[#0F2C59]' : 'focus-visible:ring-offset-white';
  return (
    <div className="flex flex-wrap items-center gap-2.5" aria-label="Faizi Pets Health Clinic on social media">
      <a
        href={CLINIC_INFO.socialLinks.facebook}
        target="_blank"
        rel="noopener noreferrer"
        title="Faizi Pets Health Clinic on Facebook"
        aria-label="Faizi Pets Health Clinic on Facebook (opens in new tab)"
        className={`${base} ${offset} bg-[#1877F2] hover:bg-[#1464cc]`}
      >
        <FacebookIcon />{!iconsOnly && ' Facebook'}
      </a>
      <a
        href={CLINIC_INFO.socialLinks.instagram}
        target="_blank"
        rel="noopener noreferrer"
        title="Faizi Pets Health Clinic on Instagram"
        aria-label="Faizi Pets Health Clinic on Instagram (opens in new tab)"
        className={`${base} ${offset} bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5] hover:opacity-90`}
      >
        <InstagramIcon />{!iconsOnly && ' Instagram'}
      </a>
      <a
        href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent('Hello Faizi Pets Health Clinic, I need assistance with my pet.')}`}
        target="_blank"
        rel="noopener noreferrer"
        title="Chat with Faizi Pets Health Clinic on WhatsApp"
        aria-label="Chat with Faizi Pets Health Clinic on WhatsApp (opens in new tab)"
        className={`${base} ${offset} bg-[#25D366] hover:bg-[#1eb856]`}
      >
        <WhatsAppIcon />{!iconsOnly && ' WhatsApp'}
      </a>
    </div>
  );
}
