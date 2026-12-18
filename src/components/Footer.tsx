import { Instagram, MapPin, Phone } from 'lucide-react';
import { SITE_INFO } from '../data/shampoochData';

export function Footer() {
  return (
    <footer className="bg-[#121A1E] text-slate-300 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div className="space-y-3">
            <a href="#top" aria-label="Shampooch Home" className="inline-block">
              <img
                src={SITE_INFO.logoHeader}
                alt="Shampooch Pet Grooming"
                referrerPolicy="no-referrer"
                className="h-20 sm:h-24 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-slate-400">{SITE_INFO.tagline}</p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 text-sm">
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#58CCD5] shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.address}</span>
            </a>

            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 hover:text-white transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#58CCD5] shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>

            <a
              href={SITE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#58CCD5] shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>{SITE_INFO.copyright}</p>
          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#gallery" className="hover:text-white transition-colors">
              Gallery
            </a>
            <a
              href={SITE_INFO.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Online Booking
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
