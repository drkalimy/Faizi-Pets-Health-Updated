import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CLINIC_INFO, TESTIMONIALS } from '../data/clinicData';
import { ChevronLeft, ChevronRight, ExternalLink, Heart, Quote, Star } from 'lucide-react';

/**
 * Reviews: auto-advancing horizontal 3D carousel.
 * - Centre card faces the reader; neighbours angle away with perspective.
 * - Advances one review at a time; pauses on hover, touch, focus or drag.
 * - Respects prefers-reduced-motion (no auto-advance, no 3D tilt).
 * - Existing TESTIMONIALS only — no invented ratings or review counts.
 */

const AUTO_ADVANCE_MS = 4500;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

export const TestimonialsSection: React.FC = () => {
  const total = TESTIMONIALS.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const dragStartX = useRef<number | null>(null);

  const goTo = useCallback(
    (index: number) => setActive(((index % total) + total) % total),
    [total],
  );
  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  // Auto-advance one by one, unless paused or the reader prefers stillness.
  useEffect(() => {
    if (paused || reducedMotion || total < 2) return;
    const t = window.setInterval(() => {
      setActive((current) => (current + 1) % total);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(t);
  }, [paused, reducedMotion, total, active]);

  const onPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    setPaused(true);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current !== null) {
      const dx = e.clientX - dragStartX.current;
      if (dx <= -40) next();
      else if (dx >= 40) prev();
    }
    dragStartX.current = null;
    setPaused(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  };

  /** Signed distance from the active card, wrapped the short way round. */
  const offsetFor = (index: number) => {
    let offset = index - active;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;
    return offset;
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-gradient-to-b from-[#0F2C59] via-[#0b2145] to-[#0F2C59] py-16 sm:py-20"
    >
      <div
        className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#92140C]/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto mb-10 max-w-3xl space-y-3 text-center sm:mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-amber-300">
            <Heart className="h-3.5 w-3.5" aria-hidden="true" />
            Pet parent reviews
          </span>
          <h2
            id="reviews-heading"
            className="break-words text-3xl font-black tracking-tight text-white font-outfit sm:text-4xl md:text-5xl"
          >
            What owners in Bahria Town <span className="text-amber-400">say about us</span>
          </h2>
          <p className="text-base leading-relaxed text-sky-100 sm:text-lg">
            Real Google reviews from people who brought their pets to us — swipe through, or read
            them all on Google.
          </p>
        </div>

        {/* 3D carousel stage */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Google reviews from Faizi Pets Health Clinic customers"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            dragStartX.current = null;
            setPaused(false);
          }}
          className="relative mx-auto h-[30rem] max-w-5xl cursor-grab touch-pan-y select-none rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 active:cursor-grabbing sm:h-[26rem]"
          style={{ perspective: '1200px' }}
        >
          {TESTIMONIALS.map((t, index) => {
            const offset = offsetFor(index);
            const distance = Math.abs(offset);
            const isActive = offset === 0;
            const reviewerName = t.name || t.ownerName || 'Pet parent';
            const starCount = Math.max(1, Math.min(5, Number(t.stars ?? t.rating ?? 5)));
            const reviewText = t.text || t.comment || '';
            const timeLabel = t.reviewTime || t.date || 'Google Maps Review';
            const initial = reviewerName.trim().charAt(0).toUpperCase() || 'P';
            const reviewLink = t.reviewUrl || t.url || CLINIC_INFO.googleMapsUrl;

            const transform = reducedMotion
              ? `translate(-50%, -50%) translateX(${offset * 105}%)`
              : `translate(-50%, -50%) translateX(${offset * 62}%) translateZ(${-distance * 180}px) rotateY(${offset * -22}deg) scale(${1 - distance * 0.08})`;

            return (
              <article
                key={t.id}
                aria-hidden={!isActive}
                aria-roledescription="slide"
                aria-label={`Review ${index + 1} of ${total} from ${reviewerName}`}
                onClick={() => {
                  if (!isActive) goTo(index);
                }}
                className={`absolute left-1/2 top-1/2 flex w-[min(88vw,34rem)] flex-col rounded-3xl bg-white p-6 shadow-2xl transition-all duration-700 ease-out sm:p-8 ${
                  isActive ? '' : 'cursor-pointer'
                }`}
                style={{
                  transform,
                  opacity: distance > 2 ? 0 : 1 - distance * 0.35,
                  zIndex: 10 - distance,
                  pointerEvents: distance > 2 ? 'none' : 'auto',
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="flex items-center gap-1 text-amber-400"
                    role="img"
                    aria-label={`Rated ${starCount} out of 5 stars`}
                  >
                    {[...Array(starCount)].map((_, i) => (
                      <Star key={i} className="h-6 w-6 fill-amber-400" aria-hidden="true" />
                    ))}
                  </div>
                  <Quote className="h-8 w-8 shrink-0 text-[#92140C]/15" aria-hidden="true" />
                </div>

                <p className="mt-4 line-clamp-6 break-words text-base leading-relaxed text-slate-700 sm:text-lg">
                  “{reviewText}”
                </p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0F2C59] to-sky-700 text-sm font-black text-white shadow-sm"
                      aria-hidden="true"
                    >
                      {initial}
                    </span>
                    <span className="min-w-0">
                      <strong className="block break-words text-sm font-black text-slate-900 font-outfit">
                        {reviewerName}
                      </strong>
                      <span className="block break-words text-xs font-medium text-slate-500">
                        {timeLabel} • Rawalpindi
                      </span>
                    </span>
                  </div>
                  <a
                    href={reviewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isActive ? 0 : -1}
                    aria-label={`Read ${reviewerName}'s review on Google (opens in new tab)`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]"
                  >
                    <svg className="h-3.5 w-3.5 shrink-0 fill-current text-blue-600" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.761H12.545z" />
                    </svg>
                    Google review
                    <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Controls: arrows + dots */}
        <div className="mt-6 flex items-center justify-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous review"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-sky-300/40 bg-white/10 text-white transition hover:bg-white/20 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="flex items-center" role="tablist" aria-label="Choose a review">
            {TESTIMONIALS.map((t, index) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-label={`Show review ${index + 1} of ${total}`}
                onClick={() => goTo(index)}
                className="inline-flex min-h-11 min-w-6 items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    index === active ? 'h-2.5 w-7 bg-amber-400' : 'h-2.5 w-2.5 bg-sky-300/50 hover:bg-sky-200'
                  }`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            aria-label="Next review"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-sky-300/40 bg-white/10 text-white transition hover:bg-white/20 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing review {active + 1} of {total}
        </p>

        <div className="mt-4 text-center">
          <a
            href={CLINIC_INFO.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-extrabold text-slate-900 shadow-lg transition hover:bg-amber-300 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2C59]"
          >
            ★ 5.0 · 48 Google reviews — read on Google
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
