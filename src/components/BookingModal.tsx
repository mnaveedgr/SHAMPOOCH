import { Calendar, ExternalLink, MapPin, Phone, X } from 'lucide-react';
import { useEffect } from 'react';
import { SITE_INFO } from '../data/shampoochData';

interface BookingModalProps {
  open: boolean;
  selectedService: string;
  onClose: () => void;
  onJumpToForm: () => void;
}

export function BookingModal({
  open,
  selectedService,
  onClose,
  onJumpToForm,
}: BookingModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 bg-[#121A1E]/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl border border-[#DCE7E9] max-w-md w-full p-6 sm:p-7 space-y-6 animate-fade-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#0E8A93]">Shampooch Chula Vista</p>
            <h3
              id="booking-modal-title"
              className="font-display text-xl font-bold text-[#11181C] mt-1"
            >
              Book an Appointment
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#4A5B63] hover:text-[#11181C] hover:bg-[#EEF4F5] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {selectedService && (
          <div className="px-4 py-3 rounded-lg bg-[#EEF4F5] border border-[#DCE7E9] text-sm">
            <p className="text-xs text-[#4A5B63]">Selected Service</p>
            <p className="font-semibold text-[#11181C] mt-0.5">{selectedService}</p>
          </div>
        )}

        <div className="space-y-3">
          <a
            href={SITE_INFO.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#0E8A93] hover:bg-[#0A6B73] rounded-lg transition-colors"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Book Instantly on Fresha</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <a
            href={SITE_INFO.phoneHref}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#11181C] bg-[#F8FAFA] hover:bg-[#EEF4F5] border border-[#DCE7E9] rounded-lg transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4 text-[#0E8A93]" aria-hidden="true" />
            <span>Call {SITE_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              onClose();
              onJumpToForm();
            }}
            className="w-full px-5 py-2.5 text-xs font-semibold text-[#0E8A93] hover:text-[#0A6B73] transition-colors cursor-pointer"
          >
            Or fill out our quick request form below
          </button>
        </div>

        <div className="pt-4 border-t border-[#DCE7E9] flex items-center gap-2 text-xs text-[#4A5B63]">
          <MapPin className="w-4 h-4 text-[#0E8A93] shrink-0" aria-hidden="true" />
          <span>{SITE_INFO.address} · Tue–Sat 8:00 AM – 3:00 PM</span>
        </div>
      </div>
    </div>
  );
}
