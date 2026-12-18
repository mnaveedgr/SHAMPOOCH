import { ChevronLeft, ChevronRight, Expand, Instagram, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { GALLERY_PHOTOS, SITE_INFO } from '../data/shampoochData';
import { RevealSection } from './RevealSection';

export function GallerySection() {
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visiblePhotos = showAll ? GALLERY_PHOTOS : GALLERY_PHOTOS.slice(0, 12);

  const nextFeatured = useCallback(() => {
    setFeaturedIdx((prev) => (prev + 1) % GALLERY_PHOTOS.length);
  }, []);

  const prevFeatured = useCallback(() => {
    setFeaturedIdx((prev) => (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
  }, []);

  const nextLightbox = useCallback(() => {
    setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length));
  }, []);

  const prevLightbox = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') nextLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, nextLightbox, prevLightbox]);

  const activePhoto = GALLERY_PHOTOS[featuredIdx];

  return (
    <section id="gallery" className="py-16 lg:py-24 bg-white border-b border-[#DCE7E9]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <RevealSection>
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#0E8A93]">Take a Tour</p>
              <h2
                className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#11181C] mt-1.5"
                style={{ textWrap: 'balance' }}
              >
                Happy Dogs Serviced by Us
              </h2>
            </div>

            <a
              href={SITE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#11181C] hover:text-[#0E8A93] transition-colors whitespace-nowrap shrink-0"
            >
              <Instagram className="w-4 h-4 text-[#0E8A93]" aria-hidden="true" />
              <span>Follow us on {SITE_INFO.instagramHandle}</span>
            </a>
          </div>

          {/* Interactive Featured Gallery Slider */}
          <div className="mb-10 rounded-xl overflow-hidden bg-[#121A1E] border border-[#DCE7E9]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-8 relative aspect-[16/10] sm:aspect-[16/9] bg-[#1A2429] overflow-hidden">
                <img
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover animate-fade-slide-up"
                />
                <button
                  type="button"
                  onClick={() => setLightboxIdx(featuredIdx)}
                  aria-label="View full size photo"
                  className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#121A1E]/80 hover:bg-[#121A1E] backdrop-blur-sm rounded-lg border border-white/15 transition-colors cursor-pointer"
                >
                  <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>View Fullsize</span>
                </button>
              </div>

              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6 text-white">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#58CCD5] tabular-nums">
                    Gallery Spotlight · {String(featuredIdx + 1).padStart(2, '0')} /{' '}
                    {GALLERY_PHOTOS.length}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold">
                    {activePhoto.caption}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Every visit is paced around your dog&apos;s comfort—calm handling, breed-aware
                    clips, and gentle coat care.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Filmstrip Quick Dots */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    {GALLERY_PHOTOS.slice(0, 8).map((photo, idx) => (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => setFeaturedIdx(idx)}
                        aria-label={`Select gallery slide ${idx + 1}`}
                        className={`w-10 h-10 rounded-md overflow-hidden border shrink-0 transition-opacity cursor-pointer ${
                          featuredIdx === idx
                            ? 'border-[#0E8A93] opacity-100'
                            : 'border-white/15 opacity-50 hover:opacity-85'
                        }`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <button
                      type="button"
                      onClick={prevFeatured}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-white/10 hover:bg-white/20 rounded-lg transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={nextFeatured}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#0E8A93] hover:bg-[#0A6B73] rounded-lg transition-colors cursor-pointer"
                    >
                      <span>Next Photo</span>
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Complete Gallery Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {visiblePhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-square rounded-xl overflow-hidden bg-[#EEF4F5] border border-[#DCE7E9] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A93]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121A1E]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-3">
                  <span className="text-xs font-medium text-white truncate">{photo.caption}</span>
                </div>
              </button>
            ))}
          </div>

          {!showAll && GALLERY_PHOTOS.length > 12 && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="px-6 py-2.5 text-sm font-semibold text-[#11181C] bg-[#EEF4F5] hover:bg-[#DCE7E9] border border-[#DCE7E9] rounded-lg transition-colors cursor-pointer"
              >
                View All {GALLERY_PHOTOS.length} Gallery Photos
              </button>
            </div>
          )}
        </RevealSection>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery fullsize viewer"
          className="fixed inset-0 z-50 bg-[#121A1E]/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white">
              <p className="text-sm font-medium tabular-nums">
                {String(lightboxIdx + 1).padStart(2, '0')} / {GALLERY_PHOTOS.length} ·{' '}
                {GALLERY_PHOTOS[lightboxIdx].caption}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative rounded-xl overflow-hidden bg-black/40 border border-white/10 max-h-[75vh] flex items-center justify-center">
              <img
                src={GALLERY_PHOTOS[lightboxIdx].src}
                alt={GALLERY_PHOTOS[lightboxIdx].alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={prevLightbox}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-white/10 hover:bg-white/20 rounded-lg transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={nextLightbox}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#0E8A93] hover:bg-[#0A6B73] rounded-lg transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
