import { Calendar, CheckCircle2, ExternalLink, MapPin, Phone } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { SITE_INFO } from '../data/shampoochData';
import { RevealSection } from './RevealSection';

interface BookingSectionProps {
  preselectedService: string;
}

export function BookingSection({ preselectedService }: BookingSectionProps) {
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [petDetails, setPetDetails] = useState('');
  const [serviceChoice, setServiceChoice] = useState(
    preselectedService || 'Basic Groom'
  );
  const [preferredDay, setPreferredDay] = useState('Tuesday');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setServiceChoice(preselectedService);
      setSubmitted(false);
    }
  }, [preselectedService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (!ownerName.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!petDetails.trim()) {
      setError('Please share your pet’s name, breed, or approximate weight.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section id="booking" className="py-16 lg:py-24 bg-[#F8FAFA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <RevealSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Direct Booking & Contact Column */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="text-xs font-semibold tracking-wide text-[#0E8A93]">
                  Book an Appointment
                </p>
                <h2
                  className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#11181C]"
                  style={{ textWrap: 'balance' }}
                >
                  Ready for a Fresh, Comfortable Groom?
                </h2>
                <p className="text-sm sm:text-base text-[#3D4D54] leading-relaxed">
                  Reserve your time instantly through our online booking portal on Fresha, call us
                  directly during salon hours, or send an appointment request here.
                </p>
              </div>

              <div className="space-y-3 bg-white rounded-xl border border-[#DCE7E9] p-6">
                <a
                  href={SITE_INFO.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#0E8A93] hover:bg-[#0A6B73] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Open Fresha Online Booking</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <a
                  href={SITE_INFO.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#11181C] bg-[#EEF4F5] hover:bg-[#DCE7E9] rounded-lg transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#0E8A93]" aria-hidden="true" />
                  <span>Call {SITE_INFO.phoneDisplay}</span>
                </a>

                <div className="pt-3 border-t border-[#DCE7E9] flex items-start gap-2.5 text-xs text-[#4A5B63]">
                  <MapPin className="w-4 h-4 text-[#0E8A93] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#11181C]">{SITE_INFO.address}</p>
                    <p className="mt-0.5 tabular-nums">Open Tuesday – Saturday, 8:00 AM – 3:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Appointment Inquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-[#DCE7E9] p-6 sm:p-8">
              {submitted ? (
                <div className="h-full flex flex-col justify-center items-start gap-4 py-8">
                  <CheckCircle2 className="w-10 h-10 text-[#0E8A93]" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold text-[#11181C]">
                    Appointment Request Prepared
                  </h3>
                  <p className="text-sm sm:text-base text-[#3D4D54] max-w-lg">
                    Thank you, {ownerName}. To lock in your exact slot on{' '}
                    <span className="font-semibold text-[#11181C]">{preferredDay}</span> for{' '}
                    <span className="font-semibold text-[#11181C]">{petDetails}</span> ({serviceChoice}),
                    complete instant scheduling on Fresha or call us at{' '}
                    <a
                      href={SITE_INFO.phoneHref}
                      className="font-semibold text-[#0E8A93] underline tabular-nums"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                    .
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={SITE_INFO.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0E8A93] hover:bg-[#0A6B73] rounded-lg transition-colors"
                    >
                      <span>Confirm Slot on Fresha</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-2.5 text-sm font-medium text-[#3D4D54] hover:text-[#11181C] cursor-pointer"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#11181C]">
                      Quick Appointment Request
                    </h3>
                    <p className="text-sm text-[#4A5B63] mt-1">
                      Tell us about your dog or cat and preferred day (Tuesday–Saturday).
                    </p>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-sm font-medium text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-4 py-2.5"
                    >
                      {error}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="owner-name"
                        className="block text-xs font-semibold text-[#3D4D54] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="owner-name"
                        type="text"
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        placeholder="e.g. Maria Lopez"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFA] border border-[#DCE7E9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E8A93] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="owner-phone"
                        className="block text-xs font-semibold text-[#3D4D54] mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="owner-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(619) 555-0192"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFA] border border-[#DCE7E9] rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0E8A93] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="pet-details"
                      className="block text-xs font-semibold text-[#3D4D54] mb-1.5"
                    >
                      Pet Name, Breed &amp; Approx. Weight
                    </label>
                    <input
                      id="pet-details"
                      type="text"
                      value={petDetails}
                      onChange={(e) => setPetDetails(e.target.value)}
                      placeholder="e.g. Milo — Shih Tzu, 14 lbs"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFA] border border-[#DCE7E9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E8A93] focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="service-select"
                        className="block text-xs font-semibold text-[#3D4D54] mb-1.5"
                      >
                        Service Package
                      </label>
                      <select
                        id="service-select"
                        value={serviceChoice}
                        onChange={(e) => setServiceChoice(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFA] border border-[#DCE7E9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E8A93] focus:bg-white"
                      >
                        <option value="Basic Groom">Basic Groom (Starting at $70)</option>
                        <option value="Bath Package">Bath Package (Starting at $40)</option>
                        <option value="Tidies">Tidies (Starting at $50)</option>
                        <option value="Other Services / Walk-In">Other Services (Nails / Ear / Teeth)</option>
                        <option value="Cats Groom">Cats Groom (Starting at $75)</option>
                        {preselectedService &&
                          ![
                            'Basic Groom',
                            'Bath Package',
                            'Tidies',
                            'Other Services / Walk-In',
                            'Cats Groom',
                          ].includes(preselectedService) && (
                            <option value={preselectedService}>{preselectedService}</option>
                          )}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="day-select"
                        className="block text-xs font-semibold text-[#3D4D54] mb-1.5"
                      >
                        Preferred Day (Tue–Sat)
                      </label>
                      <select
                        id="day-select"
                        value={preferredDay}
                        onChange={(e) => setPreferredDay(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFA] border border-[#DCE7E9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E8A93] focus:bg-white"
                      >
                        <option value="Tuesday">Tuesday (8:00 AM – 3:00 PM)</option>
                        <option value="Wednesday">Wednesday (8:00 AM – 3:00 PM)</option>
                        <option value="Thursday">Thursday (8:00 AM – 3:00 PM)</option>
                        <option value="Friday">Friday (8:00 AM – 3:00 PM)</option>
                        <option value="Saturday">Saturday (8:00 AM – 3:00 PM)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#0E8A93] hover:bg-[#0A6B73] rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A93]"
                  >
                    Prepare Appointment Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
