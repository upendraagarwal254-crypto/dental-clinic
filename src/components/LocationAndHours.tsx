import React from 'react';
import { useAppointments } from '../context/AppointmentContext';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Calendar, 
  Navigation, 
  ShieldAlert, 
  Car, 
  Sparkles, 
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

interface LocationAndHoursProps {
  onOpenBooking: () => void;
}

export const LocationAndHours: React.FC<LocationAndHoursProps> = ({ onOpenBooking }) => {
  const { clinicInfo } = useAppointments();

  // Determine if currently open based on current day and time
  const isCurrentlyOpen = () => {
    const now = new Date();
    const day = now.getDay(); // 0 is Sunday
    const hours = now.getHours();
    
    if (day === 0) return false; // Sunday closed
    if (day === 6) {
      // Saturday: 9am - 2pm
      return hours >= 9 && hours < 14;
    }
    // Mon - Fri: 8am - 6pm (Wed until 7pm)
    const closingHour = day === 3 ? 19 : 18;
    return hours >= 8 && hours < closingHour;
  };

  const openNow = isCurrentlyOpen();

  const handleGetDirections = () => {
    const query = encodeURIComponent(`${clinicInfo.address}, ${clinicInfo.cityStateZip}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider">
            <span className="text-teal-600 font-bold">✦</span>
            <span>Visit Our Modern Practice</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 tracking-tight">
            Location, Hours & Direct Contact
          </h2>
          <p className="text-base text-slate-600">
            Conveniently located with dedicated patient parking and state-of-the-art dental suites.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Column 1: Contact Cards & Hours (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 3 Contact Quick Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="w-9 h-9 rounded-xl bg-teal-500/10 text-teal-600 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Address</div>
                <div className="text-sm font-bold text-blue-900 leading-snug">
                  {clinicInfo.address}
                </div>
                <div className="text-xs text-slate-500">{clinicInfo.cityStateZip}</div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="w-9 h-9 rounded-xl bg-teal-500/10 text-teal-600 flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phone</div>
                <a
                  href={`tel:${clinicInfo.phone.replace(/[^0-9+]/g, '')}`}
                  className="text-sm font-bold text-teal-600 hover:text-teal-700 block leading-snug"
                >
                  {clinicInfo.phone}
                </a>
                <div className="text-xs text-slate-500">Call or Text</div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="w-9 h-9 rounded-xl bg-teal-500/10 text-teal-600 flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email</div>
                <a
                  href={`mailto:${clinicInfo.email}`}
                  className="text-sm font-bold text-teal-600 hover:text-teal-700 block truncate leading-snug"
                >
                  {clinicInfo.email}
                </a>
                <div className="text-xs text-slate-500">Quick Response</div>
              </div>

            </div>

            {/* Opening Hours Schedule Card */}
            <div className="p-6 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-teal-600" />
                  <h3 className="text-base font-bold text-blue-900">Clinic Operating Hours</h3>
                </div>
                <div className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                  openNow 
                    ? 'bg-teal-100 text-teal-900 border border-teal-300' 
                    : 'bg-slate-200 text-slate-700'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${openNow ? 'bg-teal-600 animate-pulse' : 'bg-slate-500'}`} />
                  <span>{openNow ? 'Open Now' : 'Closed Right Now'}</span>
                </div>
              </div>

              <div className="divide-y divide-slate-200 text-xs sm:text-sm">
                {clinicInfo.openingHours.map((item, idx) => (
                  <div key={idx} className="py-2.5 flex items-center justify-between">
                    <span className="font-semibold text-slate-700">{item.day}</span>
                    <span className={`font-medium ${item.isOpen ? 'text-blue-900 font-bold' : 'text-rose-600 font-semibold'}`}>
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Emergency Contact Strip */}
            <div className="p-4 sm:p-5 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-rose-950 uppercase tracking-wider">Emergency Dental Care</div>
                  <div className="text-xs text-rose-700">Experiencing acute pain or dental trauma? Call our priority line.</div>
                </div>
              </div>
              <a
                href={`tel:${clinicInfo.emergencyPhone.replace(/[^0-9+]/g, '')}`}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-wider whitespace-nowrap shadow-xs"
              >
                {clinicInfo.emergencyPhone}
              </a>
            </div>

          </div>

          {/* Column 2: Location / Map Card in Deep Blue (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-blue-900 text-white shadow-xl shadow-blue-900/10 space-y-6">
            
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 text-teal-300 text-xs font-bold uppercase tracking-wider border border-teal-400/20">
                <Navigation className="w-3.5 h-3.5" />
                <span>Map & Transportation</span>
              </div>
              <h3 className="text-2xl font-bold text-white">Find {clinicInfo.name}</h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Located on the 4th floor of the Medical Arts Pavilion with high-speed elevator access, wheelchair accessibility, and complimentary 2-hour patient parking validation.
              </p>
            </div>

            {/* Stylized Interactive Map Mockup */}
            <div className="relative rounded-2xl overflow-hidden border border-blue-800 bg-blue-950/70 h-48 flex items-center justify-center group cursor-pointer" onClick={handleGetDirections}>
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#2dd4bf_1px,transparent_1px)] [background-size:16px_16px]" />
              
              <div className="relative z-10 text-center space-y-2 p-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-teal-500/30 group-hover:scale-110 transition-transform">
                  <MapPin className="w-6 h-6 animate-bounce" />
                </div>
                <div className="text-xs font-bold text-white">{clinicInfo.address}</div>
                <div className="text-[11px] text-teal-300 flex items-center justify-center gap-1 uppercase tracking-wider font-semibold">
                  <span>Click for Google Maps Navigation</span>
                  <ExternalLink className="w-3 h-3" />
                </div>
              </div>
            </div>

            {/* Arrival tips */}
            <div className="space-y-2 text-xs text-slate-200">
              <div className="flex items-center gap-2">
                <Car className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Free dedicated visitor parking directly behind building</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                <span>ADA wheelchair accessible ramp and automated entrance</span>
              </div>
            </div>

            {/* Bottom Book CTA */}
            <div className="pt-2 border-t border-blue-800/80">
              <button
                id="location-book-appointment-btn"
                onClick={onOpenBooking}
                className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-teal-500/20 transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Your Appointment Today</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
