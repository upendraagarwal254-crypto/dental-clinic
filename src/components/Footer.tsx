import React from 'react';
import { useAppointments } from '../context/AppointmentContext';
import { 
  Smile, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  Heart, 
  Calendar, 
  Lock
} from 'lucide-react';
import { DENTAL_SERVICES } from '../data/clinicData';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onOpenAdmin }) => {
  const { clinicInfo } = useAppointments();

  const scrollToSection = (id: string) => {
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
    <footer className="bg-blue-950 text-slate-300 pt-16 pb-12 border-t border-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Main 4-column footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-blue-900/80">
          
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center text-white shadow-md shadow-teal-500/20">
                <Smile className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div>
                <span className="text-lg font-extrabold text-white block leading-tight tracking-tight">{clinicInfo.name}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400">Dental Clinic & Surgery</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Providing modern, compassionate, and painless dental healthcare. Committed to empowering our community with bright, lifelong smiles.
            </p>

            <div className="pt-2">
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-500 hover:bg-teal-600 text-white text-xs font-bold uppercase tracking-wider shadow-md shadow-teal-500/20 transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment Online</span>
              </button>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white">Explore</div>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-teal-400 transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="hover:text-teal-400 transition-colors cursor-pointer">
                  About Practice
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-teal-400 transition-colors cursor-pointer">
                  Dental Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('dentist')} className="hover:text-teal-400 transition-colors cursor-pointer">
                  Meet the Dentist
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('reviews')} className="hover:text-teal-400 transition-colors cursor-pointer">
                  Patient Reviews
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="hover:text-teal-400 transition-colors cursor-pointer">
                  Location & Hours
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Treatments (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white">Dental Treatments</div>
            <ul className="space-y-2 text-xs text-slate-300">
              {DENTAL_SERVICES.slice(0, 6).map(s => (
                <li key={s.id}>
                  <button 
                    onClick={() => scrollToSection('services')} 
                    className="hover:text-teal-400 transition-colors text-left cursor-pointer"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Emergency (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white">Contact & Hours</div>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{clinicInfo.address}, {clinicInfo.cityStateZip}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <a href={`tel:${clinicInfo.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-white">
                  {clinicInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <a href={`mailto:${clinicInfo.email}`} className="hover:text-white">
                  {clinicInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-2 pt-1 text-slate-200">
                <Clock className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>Mon-Sat: 8am - 6pm (Sun Emergency)</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} {clinicInfo.name}. All rights reserved. Professional dental practice.
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-teal-400 transition-colors cursor-pointer uppercase tracking-wider text-[11px] font-bold"
            >
              <Lock className="w-3.5 h-3.5 text-teal-400" />
              <span>Staff / Doctor Portal</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
