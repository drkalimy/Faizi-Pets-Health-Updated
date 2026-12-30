import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../data/galleryData';
import { GalleryImage } from '../types';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, X, ZoomIn, FolderOpen } from 'lucide-react';

export const GallerySection: React.FC<{ teaser?: boolean }> = ({ teaser = false }) => {
  const visibleImages = teaser ? GALLERY_IMAGES.slice(0, 4) : GALLERY_IMAGES;
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null);

  return (
    <section id="gallery" className={`relative scroll-mt-24 overflow-x-clip bg-white ${teaser ? 'py-14 sm:py-16' : 'py-20'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold bg-sky-100 text-sky-700 uppercase tracking-widest border border-sky-200">
            <Camera className="w-3.5 h-3.5" />
            Inside the clinic
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 font-outfit tracking-tight">
            Inside <span className="text-[#92140C]">Dr. Faizi Pets Health Clinic</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            A quick look around — consultation rooms, the lab, and the pets who pass through our doors.
          </p>
        </div>

        {/* Empty state when no images have been added yet */}
        {GALLERY_IMAGES.length === 0 ? (
          <div className="max-w-lg mx-auto text-center py-16 px-6 rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50/50">
            <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mx-auto mb-4">
              <FolderOpen className="w-7 h-7 text-slate-400" />
            </div>
            <h3 className="text-lg font-black text-slate-900 font-outfit">No gallery photos yet</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Add images to the <code className="px-1.5 py-0.5 rounded bg-slate-100 text-[#92140C] font-bold">src/assets/gallery/</code> folder and they will appear here automatically.
            </p>
          </div>
        ) : (
          /* Images Grid — responsive 2 / 3 / 4 columns */
          <div className={teaser ? "scrollbar-none -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4" : "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"}>
            {visibleImages.map((img) => (
              <button
                type="button"
                key={img.id}
                onClick={() => setActiveImage(img)}
                aria-label={`Expand photo: ${img.title}`}
                className={`group relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 text-left shadow-sm transition-all duration-300 hover:shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] ${teaser ? 'w-[78%] max-w-xs shrink-0 snap-start sm:w-auto sm:max-w-none sm:shrink' : ''}`}
              >
                {/* Fixed aspect ratio prevents layout shift while images load */}
                <div className="aspect-4/3 overflow-hidden">
                  <img
                    src={img.url}
                    alt={`${img.title} at Faizi Pets Health Clinic, Bahria Town Phase 8 Rawalpindi`}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5 flex flex-col justify-end text-white">
                  <h3 className="text-base font-bold font-outfit leading-tight mb-1">{img.title}</h3>

                  <span className="flex items-center gap-1 text-xs font-bold text-red-300">
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Tap to expand photo</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {teaser && GALLERY_IMAGES.length > 0 && (
          <div className="mt-8 text-center">
            <Link
              to="/gallery"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0F2C59] px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#123a73] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] focus-visible:ring-offset-2"
            >
              See all clinic photos <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        )}

        {/* Lightbox Modal */}
        {activeImage && (
          <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative border border-slate-200">

              <button
                onClick={() => setActiveImage(null)}
                className="absolute top-4 right-4 z-10 inline-flex min-h-11 min-w-11 items-center justify-center p-2 rounded-full bg-slate-900/60 text-white hover:bg-slate-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label="Close photo"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="max-h-[70vh] bg-slate-900 flex items-center justify-center overflow-hidden">
                <img
                  src={activeImage.url}
                  alt={`${activeImage.title} at Faizi Pets Health Clinic, Bahria Town Phase 8 Rawalpindi`}
                  width={1200}
                  height={900}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[70vh] object-contain"
                />
              </div>

              <div className="p-6 bg-white space-y-2">
                <div className="flex items-center justify-between">
                  {activeImage.category && (
                    <span className="text-xs font-bold text-[#92140C] uppercase tracking-wider">{activeImage.category}</span>
                  )}
                  <span className="text-xs text-slate-400 font-medium">Dr. Faizi Pets Official Media</span>
                </div>
                <h3 className="text-xl font-black text-slate-900 font-outfit">{activeImage.title}</h3>
                {activeImage.caption && (
                  <p className="text-sm text-slate-600">{activeImage.caption}</p>
                )}
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
