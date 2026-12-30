import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../data/galleryData';
import { GalleryImage } from '../types';
import { Camera, X, ZoomIn, FolderOpen } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null);

  return (
    <section id="gallery" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold bg-sky-100 text-sky-700 uppercase tracking-widest border border-sky-200">
            <Camera className="w-3.5 h-3.5" />
            Clinic Photos & Facilities
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 font-outfit tracking-tight">
            Inside <span className="text-[#92140C]">Dr. Faizi Pets Health Clinic</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Take a virtual tour of our sanitized consultation suites, diagnostic laboratory, surgery theater, grooming spa, and open natural lawn.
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
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {GALLERY_IMAGES.map((img) => (
              <div
                key={img.id}
                onClick={() => setActiveImage(img)}
                className="group relative bg-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl border border-slate-200 transition-all duration-300 cursor-pointer"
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

                  <div className="flex items-center gap-1 text-xs font-bold text-red-300">
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Click to Expand Photo</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Lightbox Modal */}
        {activeImage && (
          <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative border border-slate-200">

              <button
                onClick={() => setActiveImage(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-900/60 text-white hover:bg-slate-900 transition-colors"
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
