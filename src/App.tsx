/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutHoursSection } from './components/AboutHoursSection';
import { BookingModal } from './components/BookingModal';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSlider } from './components/HeroSlider';
import { Navbar } from './components/Navbar';
import { PillarsSection } from './components/PillarsSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const handleOpenBooking = (service = '') => {
    setSelectedService(service);
    setBookingModalOpen(true);
  };

  const handleJumpToForm = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFA] text-[#11181C]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0E8A93] focus:text-white focus:rounded-lg"
      >
        Skip to Content
      </a>

      <Navbar onOpenBooking={() => handleOpenBooking()} />

      <main id="main-content" className="flex-1">
        <HeroSlider onOpenBooking={() => handleOpenBooking()} />
        <PillarsSection />
        <AboutHoursSection />
        <ServicesSection
          onSelectServiceToBook={(summary) => handleOpenBooking(summary)}
        />
        <GallerySection />
        <TestimonialsSection />
        <BookingSection preselectedService={selectedService} />
      </main>

      <Footer />

      <BookingModal
        open={bookingModalOpen}
        selectedService={selectedService}
        onClose={() => setBookingModalOpen(false)}
        onJumpToForm={handleJumpToForm}
      />
    </div>
  );
}
