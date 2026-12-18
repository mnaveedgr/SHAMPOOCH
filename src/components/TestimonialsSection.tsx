import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { TESTIMONIALS } from '../data/shampoochData';
import { RevealSection } from './RevealSection';

export function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const current = TESTIMONIALS[activeIdx];

  return (
    <section className="relative py-20 lg:py-28 bg-[#121A1E] text-white overflow-hidden border-b border-white/10">
      {/* Authentic Testimonial Backdrop Photo + Measured Scrim */}
      <img
        src="/src/assets/images/shampooch/testimonial-bg.jpg"
        alt="Calm golden dog resting after grooming at Shampooch"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#121A1E]/95 via-[#121A1E]/85 to-[#121A1E]/75"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
        <RevealSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-6">
              <p className="text-xs font-semibold tracking-wide text-[#58CCD5]">
                Client Testimonials
              </p>

              <blockquote
                key={current.id}
                className="font-display text-2xl sm:text-4xl font-bold leading-snug text-white animate-fade-slide-up"
                style={{ textWrap: 'balance' }}
              >
                {current.quote}
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div>
                  <p className="text-base font-semibold text-white">– {current.author}</p>
                  <p className="text-xs text-slate-300 mt-0.5">{current.context}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIdx(
                        (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                      )
                    }
                    aria-label="Previous testimonial"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                    aria-label="Next testimonial"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Side-by-side Testimonial Selector List */}
            <div className="lg:col-span-4 space-y-3">
              {TESTIMONIALS.map((item, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`w-full text-left p-5 rounded-xl border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-white/10 border-[#0E8A93] text-white'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <p className="text-sm line-clamp-2">{item.quote}</p>
                    <p className="text-xs font-semibold text-[#58CCD5] mt-2">– {item.author}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
