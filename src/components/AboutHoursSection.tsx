import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_HOURS, SITE_INFO } from '../data/shampoochData';
import { RevealSection } from './RevealSection';

const SALON_PHOTOS = [
  {
    id: 'salon-interior',
    label: 'Reception & Lobby',
    src: '/src/assets/images/shampooch/about-salon.jpg',
    alt: 'Inside Shampooch reception desk with signature teal wall and paw cut-out gate',
  },
  {
    id: 'salon-exterior',
    label: 'Chula Vista Storefront',
    src: '/src/assets/images/shampooch/about-featured.jpg',
    alt: 'Shampooch Pet Grooming storefront entrance at 1034 Broadway Ste. 101',
  },
];

export function AboutHoursSection() {
  const [photoIdx, setPhotoIdx] = useState(0);
  const currentDayIndex = new Date().getDay();
  const todayEntry = BUSINESS_HOURS.find((h) => h.dayIndex === currentDayIndex);

  return (
    <section id="about" className="py-16 lg:py-24 bg-white border-b border-[#DCE7E9]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <RevealSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Column: About Copy & Salon Switcher */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <p className="text-xs font-semibold tracking-wide text-[#0E8A93]">
                  About Shampooch
                </p>
                <h2
                  className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#11181C]"
                  style={{ textWrap: 'balance' }}
                >
                  {SITE_INFO.tagline}
                </h2>
                <p className="text-base sm:text-lg text-[#3D4D54] leading-relaxed">
                  {SITE_INFO.aboutCopy}
                </p>
              </div>

              {/* Salon Photo Frame with Switcher */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#4A5B63]">
                    Inside &amp; Outside Our Chula Vista Salon
                  </span>
                  <div className="inline-flex items-center gap-1 p-1 bg-[#EEF4F5] rounded-lg">
                    {SALON_PHOTOS.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setPhotoIdx(idx)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          photoIdx === idx
                            ? 'bg-white text-[#11181C] shadow-xs'
                            : 'text-[#4A5B63] hover:text-[#11181C]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#EEF4F5] border border-[#DCE7E9]">
                  {SALON_PHOTOS.map((item, idx) => (
                    <img
                      key={item.id}
                      src={item.src}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                        photoIdx === idx ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Business Hours & Location Actions */}
            <div
              id="hours"
              className="lg:col-span-6 rounded-xl bg-[#F8FAFA] border border-[#DCE7E9] p-6 sm:p-8 flex flex-col justify-between gap-8"
            >
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#DCE7E9]">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-5 h-5 text-[#0E8A93]" aria-hidden="true" />
                    <h3 className="font-display text-xl font-bold text-[#11181C]">
                      Business Hours
                    </h3>
                  </div>

                  {todayEntry && (
                    <span className="text-xs font-medium text-[#3D4D54] tabular-nums">
                      Today ({todayEntry.day}): {todayEntry.hours}
                    </span>
                  )}
                </div>

                <dl className="divide-y divide-[#DCE7E9]">
                  {BUSINESS_HOURS.map((item) => {
                    const isToday = item.dayIndex === currentDayIndex;
                    return (
                      <div
                        key={item.day}
                        className={`py-3 flex items-center justify-between gap-4 text-sm ${
                          isToday ? 'font-semibold text-[#11181C]' : 'text-[#3D4D54]'
                        }`}
                      >
                        <dt className="flex items-center gap-2">
                          <span>{item.day}</span>
                          {isToday && (
                            <span className="text-xs font-medium text-[#0E8A93]">· Today</span>
                          )}
                        </dt>
                        <dd
                          className={`tabular-nums ${
                            item.isOpen ? 'text-[#11181C]' : 'text-[#687A82]'
                          }`}
                        >
                          {item.hours}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>

              {/* Address + Direct Actions */}
              <div className="pt-6 border-t border-[#DCE7E9] space-y-4">
                <div className="flex items-start gap-2.5 text-sm text-[#3D4D54]">
                  <MapPin className="w-4 h-4 text-[#0E8A93] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{SITE_INFO.address}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={SITE_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#0E8A93] hover:bg-[#0A6B73] rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A93]"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={SITE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#11181C] bg-white hover:bg-[#EEF4F5] border border-[#DCE7E9] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A93]"
                  >
                    <Navigation className="w-4 h-4 text-[#0E8A93]" aria-hidden="true" />
                    <span>Directions</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
