import React, { useState } from 'react';
import { useAppointments } from '../context/AppointmentContext';
import { 
  Smile, 
  Calendar, 
  Clock, 
  Phone, 
  Menu, 
  X, 
  Search, 
  ShieldCheck, 
  Sparkles, 
  UserCheck,
  Building2
} from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenFindBooking: () => void;
  onOpenAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  onOpenFindBooking,
  onOpenAdmin
}) => {
  const { clinicInfo, isAdminAuthenticated } = useAppointments();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header id="main-header" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all">
      {/* Top utility contact stripe */}
      <div className="bg-blue-950 text-slate-200 text-xs py-2 px-4 sm:px-8 border-b border-blue-900/50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5 text-teal-300 font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400"></span>
              </span>
              <span>Accepting New Patients & Emergency Cases</span>
            </span>
            <span className="hidden md:inline text-blue-800">|</span>
            <span className="hidden md:flex items-center space-x-1 text-slate-300 text-[11px] uppercase tracking-wider">
              <Clock className="w-3.5 h-3.5 text-teal-400" />
              <span>Mon–Sat: 08:00 – 19:00</span>
            </span>
          </div>

          <div className="flex items-center space-x-4 text-xs">
            <a
              href={`tel:${clinicInfo.phone.replace(/[^0-9+]/g, '')}`}
              className="flex items-center space-x-1 text-slate-200 hover:text-teal-300 transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-teal-400" />
              <span>{clinicInfo.phone}</span>
            </a>
            <button
              onClick={onOpenAdmin}
              className="flex items-center space-x-1 text-slate-300 hover:text-white transition-colors px-2.5 py-0.5 rounded-full bg-blue-900/80 hover:bg-blue-800 font-medium text-[11px] uppercase tracking-wider"
              title="Clinic Staff Portal"
            >
              <UserCheck className="w-3.5 h-3.5 text-teal-400" />
              <span>{isAdminAuthenticated ? 'Staff Portal (Active)' : 'Staff Login'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo & Clinic Name */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-9 h-9 bg-teal-500 rounded-xl flex items-center justify-center shadow-sm shadow-teal-500/30">
              <div className="w-4 h-4 border-2 border-white rounded-full flex items-center justify-center">
                <div className="w-1 h-1 bg-white rounded-full"></div>
              </div>
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-blue-900 block leading-tight">
                {clinicInfo.name.includes(' ') ? (
                  <>
                    <span>{clinicInfo.name.split(' ')[0]}</span>
                    <span className="font-light text-teal-600 ml-1">
                      {clinicInfo.name.split(' ').slice(1).join(' ')}
                    </span>
                  </>
                ) : (
                  <span>{clinicInfo.name}</span>
                )}
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-500 uppercase tracking-widest">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-blue-900 transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="hover:text-blue-900 transition-colors cursor-pointer"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="hover:text-blue-900 transition-colors cursor-pointer"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('dentist')}
              className="hover:text-blue-900 transition-colors cursor-pointer"
            >
              Dentist
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="hover:text-blue-900 transition-colors cursor-pointer"
            >
              Reviews
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="hover:text-blue-900 transition-colors cursor-pointer"
            >
              Contact
            </button>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              id="nav-find-booking-btn"
              onClick={onOpenFindBooking}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-600 hover:text-blue-900 hover:bg-slate-100 rounded-full border border-slate-200 transition-all uppercase tracking-wider"
            >
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <span>Find Booking</span>
            </button>

            <button
              id="nav-book-appointment-btn"
              onClick={onOpenBooking}
              className="bg-blue-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-800 transition-colors shadow-sm cursor-pointer"
            >
              Book Now
            </button>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex items-center space-x-2 md:hidden">
            <button
              onClick={onOpenBooking}
              className="px-3.5 py-1.5 text-xs font-bold text-white bg-blue-900 rounded-full shadow-xs uppercase tracking-wider"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-6 pt-3 pb-6 space-y-4 animate-in slide-in-from-top-2 duration-200 shadow-xl">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100 text-xs font-semibold uppercase tracking-wider text-slate-600">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-left px-3 py-2.5 rounded-xl hover:bg-slate-50 hover:text-blue-900"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-left px-3 py-2.5 rounded-xl hover:bg-slate-50 hover:text-blue-900"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-left px-3 py-2.5 rounded-xl hover:bg-slate-50 hover:text-blue-900"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('dentist')}
              className="text-left px-3 py-2.5 rounded-xl hover:bg-slate-50 hover:text-blue-900"
            >
              Dentist
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="text-left px-3 py-2.5 rounded-xl hover:bg-slate-50 hover:text-blue-900"
            >
              Reviews
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-left px-3 py-2.5 rounded-xl hover:bg-slate-50 hover:text-blue-900"
            >
              Contact
            </button>
          </div>

          <div className="space-y-2 pt-1">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-xl shadow-md text-xs uppercase tracking-widest"
            >
              <Calendar className="w-4 h-4" />
              <span>Book an Appointment</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenFindBooking();
                }}
                className="flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-slate-100 text-slate-700 font-semibold rounded-xl text-xs uppercase tracking-wider"
              >
                <Search className="w-3.5 h-3.5 text-slate-500" />
                <span>Find Booking</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-slate-100 text-slate-700 font-semibold rounded-xl text-xs uppercase tracking-wider"
              >
                <UserCheck className="w-3.5 h-3.5 text-teal-600" />
                <span>Staff Portal</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
