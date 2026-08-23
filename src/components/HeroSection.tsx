import React from 'react';
import { useAppointments } from '../context/AppointmentContext';
import { 
  Calendar, 
  Phone, 
  Star, 
  ShieldCheck, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  Award,
  ArrowRight
} from 'lucide-react';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBooking }) => {
  const { clinicInfo } = useAppointments();

  const handleCallUs = () => {
    window.location.href = `tel:${clinicInfo.phone.replace(/[^0-9+]/g, '')}`;
  };

  return (
    <section id="hero" className="relative overflow-hidden bg-slate-50 pt-10 pb-20 lg:pt-14 lg:pb-24 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Headline & Action Buttons */}
          <div className="lg:col-span-7 space-y-8">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider shadow-xs">
              <span className="text-teal-600 font-bold">✦</span>
              <span>{clinicInfo.name} • {clinicInfo.tagline}</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[0.95] text-blue-900 tracking-tight">
                Healthy Smile,<br />
                <span className="text-teal-500">Confident You.</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-xl">
                {clinicInfo.shortDescription}
              </p>
            </div>

            {/* Highlighted CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <button
                id="hero-book-appointment-btn"
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-bold uppercase tracking-widest text-white bg-blue-900 hover:bg-blue-800 rounded-full shadow-lg shadow-blue-900/15 transition-all duration-200 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-teal-400" />
                <span>Book an Appointment</span>
                <ArrowRight className="w-4 h-4 ml-1 opacity-75" />
              </button>

              <button
                id="hero-call-us-btn"
                onClick={handleCallUs}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-full shadow-xs hover:border-slate-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-teal-600" />
                <span>Call Us: {clinicInfo.phone}</span>
              </button>
            </div>

            {/* 3 Artistic Mini Highlight Cards */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/80">
                <span className="text-teal-600 mb-1.5 block font-bold text-sm">✦ Whitening</span>
                <div className="text-sm font-bold text-blue-900">Teeth Whitening</div>
                <div className="text-xs text-slate-500 mt-0.5">Brighten up to 8 shades</div>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/80">
                <span className="text-teal-600 mb-1.5 block font-bold text-sm">✦ Implants</span>
                <div className="text-sm font-bold text-blue-900">Dental Implants</div>
                <div className="text-xs text-slate-500 mt-0.5">Permanent & natural fit</div>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/80">
                <span className="text-teal-600 mb-1.5 block font-bold text-sm">✦ Gentle Care</span>
                <div className="text-sm font-bold text-blue-900">Zero Anxiety Tech</div>
                <div className="text-xs text-slate-500 mt-0.5">{clinicInfo.experienceYears} experience</div>
              </div>
            </div>

          </div>

          {/* Right Column: Deep Blue Doctor Profile & Reassurance Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none space-y-4">
              
              {/* Doctor Card in Deep Navy Blue matching Artistic Theme */}
              <div className="bg-blue-900 rounded-3xl text-white p-6 sm:p-7 shadow-xl shadow-blue-900/10 relative overflow-hidden">
                <div className="flex items-center gap-5">
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-teal-400/40 shrink-0 shadow-md">
                    <img
                      src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=500&q=80"
                      alt={clinicInfo.dentistName}
                      className="w-full h-full object-cover object-top"
                      loading="eager"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-[10px] uppercase font-bold tracking-wider">
                      <Sparkles className="w-3 h-3 text-teal-300" />
                      <span>Chief Dental Surgeon</span>
                    </div>
                    <div className="text-xl font-bold text-white leading-snug">{clinicInfo.dentistName}</div>
                    <div className="text-xs text-teal-200">{clinicInfo.qualifications}</div>
                    <div className="flex items-center gap-1 text-amber-400 text-xs pt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                      <span className="text-white font-semibold ml-1 text-xs">4.9 (500+ reviews)</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-blue-800/80 text-xs text-slate-200 leading-relaxed italic">
                  "{clinicInfo.bio}"
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-teal-300">
                    <CheckCircle2 className="w-4 h-4 text-teal-400" />
                    <span>Accepting new patients</span>
                  </div>

                  <button
                    onClick={onOpenBooking}
                    className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs rounded-xl uppercase tracking-wider transition-colors shadow-md shadow-teal-500/20"
                  >
                    Select Doctor
                  </button>
                </div>
              </div>

              {/* Clinic Interior High Quality Photo Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-md border border-slate-200/80 bg-white">
                <img
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80"
                  alt="Modern Dental Clinic Treatment Room"
                  className="w-full h-44 object-cover"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
                  <div className="flex items-center justify-between w-full text-white text-xs">
                    <div className="font-semibold">{clinicInfo.name} Facility</div>
                    <div className="text-teal-300 font-medium">Modern Sterilized Suites</div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
