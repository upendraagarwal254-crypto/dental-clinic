/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppointmentProvider, useAppointments } from './context/AppointmentContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ServicesSection } from './components/ServicesSection';
import { DentistProfileSection } from './components/DentistProfileSection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationAndHours } from './components/LocationAndHours';
import { FinalCTASection } from './components/FinalCTASection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { AdminDashboard } from './components/AdminDashboard';
import { FindBookingModal } from './components/FindBookingModal';
import { PlaceholderCustomizerBar } from './components/PlaceholderCustomizerBar';

const DentalClinicContent: React.FC = () => {
  const { bookingModalOpen, setBookingModalOpen } = useAppointments();
  const [adminOpen, setAdminOpen] = useState(false);
  const [findBookingOpen, setFindBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-500 selection:text-white flex flex-col">
      {/* Top Template Notification Bar */}
      <PlaceholderCustomizerBar onOpenAdminSettings={() => setAdminOpen(true)} />

      {/* Sticky Main Navigation */}
      <Navbar
        onOpenBooking={() => setBookingModalOpen(true)}
        onOpenFindBooking={() => setFindBookingOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <HeroSection onOpenBooking={() => setBookingModalOpen(true)} />
        <WhyChooseUs />
        <ServicesSection onOpenBooking={() => setBookingModalOpen(true)} />
        <DentistProfileSection onOpenBooking={() => setBookingModalOpen(true)} />
        <ReviewsSection />
        <LocationAndHours onOpenBooking={() => setBookingModalOpen(true)} />
        <FinalCTASection onOpenBooking={() => setBookingModalOpen(true)} />
      </main>

      {/* Footer */}
      <Footer
        onOpenBooking={() => setBookingModalOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      {/* Interactive Modals */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
      />

      <AdminDashboard
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
      />

      <FindBookingModal
        isOpen={findBookingOpen}
        onClose={() => setFindBookingOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppointmentProvider>
      <DentalClinicContent />
    </AppointmentProvider>
  );
}
