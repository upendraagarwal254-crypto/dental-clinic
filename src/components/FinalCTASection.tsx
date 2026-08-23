import React from 'react';
import { useAppointments } from '../context/AppointmentContext';
import { 
  Calendar, 
  Phone, 
  Sparkles, 
  ShieldCheck, 
  Heart, 
  CheckCircle,
  ArrowRight
} from 'lucide-react';

interface FinalCTASectionProps {
  onOpenBooking: () => void;
}

export const FinalCTASection: React.FC<FinalCTASectionProps> = ({ onOpenBooking }) => {
  const { clinicInfo } = useAppointments();

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-blue-900 text-white shadow-2xl p-8 sm:p-12 lg:p-16 border border-blue-800">
          
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 text-teal-300 text-xs font-bold uppercase tracking-wider border border-teal-400/20">
              <span className="text-teal-400 font-bold">✦</span>
              <span>Ready for a Healthier, Brighter Smile?</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Book Your Dental Appointment with {clinicInfo.name}
            </h2>

            <p className="text-base sm:text-lg text-slate-200 font-normal leading-relaxed">
              Take the first step toward optimal dental health and a radiant smile. Choose your convenient date and time in just 60 seconds with our instant booking system.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                id="final-cta-book-btn"
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-bold uppercase tracking-widest text-white bg-teal-500 hover:bg-teal-600 rounded-full shadow-lg shadow-teal-500/20 transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment Online</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <a
                href={`tel:${clinicInfo.phone.replace(/[^0-9+]/g, '')}`}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-bold uppercase tracking-widest text-teal-200 bg-blue-950/60 hover:bg-blue-950 border border-teal-400/30 rounded-full transition-colors"
              >
                <Phone className="w-4 h-4 text-teal-400" />
                <span>Call {clinicInfo.phone}</span>
              </a>
            </div>

            {/* Checklist */}
            <div className="pt-4 flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-slate-200">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-teal-400" />
                <span>Zero Wait Times</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-teal-400" />
                <span>Major Insurances Accepted</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-teal-400" />
                <span>Painless Modern Tech</span>
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
