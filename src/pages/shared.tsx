import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ChevronRight, Home, Loader2, PawPrint, Phone, RefreshCw, AlertCircle } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { WhatsAppIcon } from '../components/SocialButtons';
import type { BlogPost } from '../lib/api';
import { formatDate } from '../lib/utils';

export const focusRing =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] focus-visible:ring-offset-2';

export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500">
      <Link to="/" className={`inline-flex min-h-11 items-center gap-1 rounded-sm px-1 hover:text-[#92140C] ${focusRing}`}>
        <Home className="w-3.5 h-3.5" /> Home
      </Link>
      {items.map((item, idx) => (
        <span key={idx} className="inline-flex items-center gap-1.5">
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
          {item.to ? (
            <Link to={item.to} className={`inline-flex min-h-11 items-center rounded-sm px-1 hover:text-[#92140C] ${focusRing}`}>
              {item.label}
            </Link>
          ) : (
            <span aria-current="page" className="text-[#0F2C59]">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  breadcrumb?: { label: string; to?: string }[];
}) {
  return (
    <section className="paw-pattern relative overflow-hidden bg-gradient-to-b from-[#0F2C59] via-[#123a73] to-[#0F2C59] text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-[#92140C]/30 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        {breadcrumb && (
          <div className="[&_a]:text-slate-300 [&_a:hover]:text-white [&_span]:text-slate-300 [&_[aria-current]]:text-white mb-6">
            <Breadcrumb items={breadcrumb} />
          </div>
        )}
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-amber-300">
          {eyebrow}
        </span>
        <h1 className="mt-5 max-w-3xl text-4xl font-black tracking-tight font-outfit sm:text-5xl">
          {title} {highlight && <span className="text-amber-400">{highlight}</span>}
        </h1>
        {description && <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">{description}</p>}
      </div>
    </section>
  );
}

export function LoadingState({ label = 'Loading…' }: { label?: string }) {
  return (
    <div role="status" className="flex flex-col items-center justify-center gap-3 py-20 text-slate-500">
      <Loader2 className="h-9 w-9 animate-spin text-[#92140C]" aria-hidden="true" />
      <p className="text-sm font-semibold">{label}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="brand-card mx-auto max-w-xl rounded-3xl border border-red-200 bg-red-50 px-6 py-10 text-center">
      <AlertCircle className="mx-auto h-10 w-10 text-[#92140C]" aria-hidden="true" />
      <h2 className="mt-3 text-lg font-extrabold text-slate-900 font-outfit">Something went wrong</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className={`mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#92140C] px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-[#7a100a] ${focusRing}`}
        >
          <RefreshCw className="h-4 w-4" /> Try again
        </button>
      )}
    </div>
  );
}

export function PostCard({ post }: { post: BlogPost }) {
  return (
    <article className="brand-card group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-2xl">
      <Link to={`/blog/${post.slug}`} className={`block ${focusRing}`} aria-label={post.title}>
        {post.featuredImage ? (
          <img
            src={post.featuredImage}
            alt={post.featuredImageAlt || `${post.title} — Faizi Pets Health Clinic blog, Bahria Town Rawalpindi`}
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            className="aspect-[16/9] w-full max-w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="paw-pattern flex aspect-[16/9] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0F2C59] via-[#123a73] to-[#92140C] px-6 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-white/10 text-amber-300 shadow-lg">
              <PawPrint className="h-8 w-8" aria-hidden="true" />
            </span>
            <span className="text-sm font-extrabold uppercase tracking-widest text-white">
              {post.category?.name || 'Faizi Pets Blog'}
            </span>
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
          {post.category && (
            <Link
              to={`/blog/category/${post.category.slug}`}
              className={`inline-flex min-h-11 items-center rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-[#92140C] hover:bg-red-100 ${focusRing}`}
            >
              {post.category.name}
            </Link>
          )}
          {post.publishedAt && (
            <time dateTime={post.publishedAt} className="text-slate-400">
              {formatDate(post.publishedAt)}
            </time>
          )}
        </div>
        <h3 className="mt-3 text-xl font-black leading-snug text-slate-900 font-outfit group-hover:text-[#92140C] transition-colors">
          <Link to={`/blog/${post.slug}`} className={`rounded-sm ${focusRing}`}>
            {post.title}
          </Link>
        </h3>
        {post.excerpt && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>}
        <Link
          to={`/blog/${post.slug}`}
          className={`mt-auto inline-flex min-h-11 items-center gap-1 pt-5 text-xs font-extrabold uppercase tracking-wider text-[#0F2C59] hover:text-[#92140C] rounded-sm ${focusRing}`}
        >
          Read article <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}

export function AppointmentCta({ service }: { service?: string }) {
  const bookTo = service
    ? `/book-appointment?service=${encodeURIComponent(service)}`
    : '/book-appointment';
  return (
    <section className="paw-pattern relative overflow-hidden rounded-3xl bg-[#0F2C59] px-6 py-10 text-white shadow-2xl sm:px-10">
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#92140C]/40 blur-3xl" aria-hidden="true" />
      <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-xl">
          <p className="text-xs font-extrabold uppercase tracking-widest text-amber-300">Open 24/7 — Bahria Town Phase 8, Rawalpindi</p>
          <h2 className="mt-2 text-2xl font-black font-outfit sm:text-3xl">Need care for your pet?</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-200">
            Book an appointment with {CLINIC_INFO.name} or message us on WhatsApp — our team is available day and night.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to={bookTo}
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#92140C] px-5 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#7a100a] active:scale-95 ${focusRing}`}
          >
            <Calendar className="h-4 w-4" /> Book Appointment
          </Link>
          <a
            href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent('Hello Faizi Pets Health Clinic, I need assistance with my pet.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-extrabold text-[#0b2145] shadow-lg transition hover:brightness-95 active:scale-95 ${focusRing}`}
          >
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us
          </a>
          <a
            href={`tel:${CLINIC_INFO.phoneRaw}`}
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-white/20 active:scale-95 ${focusRing}`}
          >
            <Phone className="h-4 w-4 text-amber-300" /> {CLINIC_INFO.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
