import { ChevronLeft, ChevronRight, Pause, Phone, Play } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { HERO_SLIDES, SITE_INFO } from '../data/shampoochData';

interface HeroSliderProps {
  onOpenBooking: () => void;
}

export function HeroSlider({ onOpenBooking }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      nextSlide();
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, nextSlide]);

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section id="top" className="bg-[#121A1E] text-white border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Proposition Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 py-2">
            <div className="space-y-5">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#58CCD5]">
                Chula Vista, San Diego · 1034 Broadway Ste. 101
              </p>

              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                {SITE_INFO.tagline}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-md">
                {SITE_INFO.subTagline} High-end grooming from experienced professionals who know
                breed standard clips and care for every dog&apos;s comfort.
              </p>

              {/* Primary CTA + Direct Call */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#0E8A93] hover:bg-[#0A6B73] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Book an Appointment
                </button>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-100 border border-white/20 hover:border-white/40 hover:bg-white/5 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A93]"
                >
                  <Phone className="w-4 h-4 text-[#58CCD5]" aria-hidden="true" />
                  <span>Call {SITE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Active Slide Readout & Quick Jump Thumbnails */}
            <div className="pt-6 border-t border-white/10 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#58CCD5] tabular-nums">
                    0{activeIndex + 1} / 0{HERO_SLIDES.length} · {activeSlide.label}
                  </p>
                  <p className="text-sm text-slate-300 truncate mt-0.5">
                    {activeSlide.caption}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                    className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A93]"
                  >
                    {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A93]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A93]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Thumbnail Strip Selector */}
              <div className="grid grid-cols-5 gap-2">
                {HERO_SLIDES.map((slide, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View slide ${idx + 1}: ${slide.label}`}
                      className={`group relative aspect-[16/10] rounded-md overflow-hidden border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A93] ${
                        selected
                          ? 'border-[#0E8A93] ring-1 ring-[#0E8A93] opacity-100'
                          : 'border-white/15 opacity-55 hover:opacity-90'
                      }`}
                    >
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Slider Viewport */}
          <div
            className="lg:col-span-7 relative min-h-[300px] sm:min-h-[400px] lg:min-h-[480px] rounded-xl overflow-hidden bg-[#1A2429] border border-white/10"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                    isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <img
                    key={isActive ? `active-${slide.id}` : slide.id}
                    src={slide.src}
                    alt={slide.alt}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover object-center ${
                      isActive && !isPaused ? 'animate-ken-burns' : ''
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121A1E]/70 via-transparent to-transparent pointer-events-none" />
                </div>
              );
            })}

            {/* Slide Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 z-20 h-1 bg-white/15">
              {!isPaused && (
                <div
                  key={`progress-${activeIndex}`}
                  className="h-full bg-[#0E8A93] animate-slide-progress"
                />
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Salon Highlights Strip (below hero split) */}
        <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div>
            <p className="text-slate-400 text-xs">Location</p>
            <p className="text-white font-medium mt-1">1034 Broadway Ste. 101, Chula Vista</p>
          </div>
          <div>
            <p className="text-slate-400 text-xs">Hours</p>
            <p className="text-white font-medium mt-1 tabular-nums">Tue – Sat · 8:00 AM – 3:00 PM</p>
          </div>
          <div>
            <p className="text-slate-400 text-xs">Dog &amp; Cat Grooming</p>
            <p className="text-white font-medium mt-1 tabular-nums">Packages Starting at $40</p>
          </div>
          <div>
            <p className="text-slate-400 text-xs">Direct Line</p>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-block text-[#58CCD5] hover:text-white font-medium mt-1 tabular-nums transition-colors"
            >
              {SITE_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
