import React from 'react';
import { TESTIMONIALS } from '../data/clinicData';
import { Star, Quote, CheckCircle2, Heart, ExternalLink } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#F8FAFC] relative" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold bg-sky-100 text-sky-700 uppercase tracking-widest border border-sky-200">
            <Heart className="w-3.5 h-3.5 text-sky-700" />
            Verified Google Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 font-outfit tracking-tight">
            Loved by Pet Families in <span className="text-[#92140C]">Bahria Town</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Read authentic Google Maps reviews from pet owners who trust Dr. Kalimullah Khan and the Faizi Pets team.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((t) => {
            const reviewerName = t.name || t.ownerName || "Verified Pet Parent";
            const starCount = Math.max(1, Math.min(5, Number(t.stars ?? t.rating ?? 5)));
            const reviewText = t.text || t.comment || "";
            const timeLabel = t.reviewTime || t.date || "Google Maps Review";
            const initial = reviewerName.trim().charAt(0).toUpperCase() || "P";
            const reviewLink = t.reviewUrl || t.url || "https://maps.app.goo.gl/wBYc7aeMDZKryTMz8";
            const avatarSrc = t.profileImage || t.petAvatar;

            return (
              <div
                key={t.id}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 relative flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Top Rating & Google Badge */}
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(starCount)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>

                    <a
                      href={reviewLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View review on Google Maps"
                      className="text-xs font-bold px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 rounded-full border border-slate-200/80 transition-all inline-flex items-center gap-1.5 shrink-0"
                    >
                      <svg className="w-3.5 h-3.5 text-blue-600 fill-current shrink-0" viewBox="0 0 24 24">
                        <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.761H12.545z"/>
                      </svg>
                      <span>Google Review</span>
                      <ExternalLink className="w-3 h-3 text-slate-400" />
                    </a>
                  </div>

                  {/* Comment Text */}
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic relative pt-1">
                    <Quote className="w-8 h-8 text-[#92140C]/10 absolute -top-3 -left-2 pointer-events-none" />
                    "{reviewText}"
                  </p>
                </div>

                {/* Owner / Reviewer Footer */}
                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-xs flex-wrap gap-3">
                  <div className="flex items-center gap-3">
                    {avatarSrc ? (
                      <img
                        src={avatarSrc}
                        alt={`${reviewerName}, Faizi Pets Health Clinic reviewer`}
                        width={40}
                        height={40}
                        loading="lazy"
                        decoding="async"
                        className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0F2C59] to-sky-700 text-white font-black text-sm flex items-center justify-center shrink-0 border border-slate-200 shadow-2xs">
                        {initial}
                      </div>
                    )}
                    <div>
                      <strong className="block text-slate-900 font-black text-sm font-outfit">{reviewerName}</strong>
                      <span className="text-slate-500 font-medium">{timeLabel} • Rawalpindi</span>
                    </div>
                  </div>

                  <span className="text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full font-bold border border-emerald-200 flex items-center gap-1 shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Overall Trust Badge Banner */}
        <div className="mt-12 bg-white rounded-2xl p-6 border border-slate-200/80 flex flex-wrap items-center justify-between gap-4 text-center sm:text-left shadow-2xs">
          <div className="flex items-center gap-4 mx-auto sm:mx-0">
            <div className="text-3xl font-black text-[#92140C] font-outfit">5.0 / 5.0</div>
            <div>
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs text-slate-600 font-medium">Based on 100+ Verified Google Reviews</span>
            </div>
          </div>

          <a
            href="https://maps.app.goo.gl/wBYc7aeMDZKryTMz8"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-[#0F2C59] hover:bg-slate-900 text-white font-bold text-xs transition-all mx-auto sm:mx-0 flex items-center gap-2 shadow-xs active:scale-95 cursor-pointer"
          >
            <span>VIEW ALL GOOGLE REVIEWS</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};

