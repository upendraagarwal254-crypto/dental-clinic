import React from 'react';
import { useAppointments } from '../context/AppointmentContext';
import { DENTIST_PROFILE } from '../data/clinicData';
import { 
  Award, 
  GraduationCap, 
  Sparkles, 
  Calendar, 
  CheckCircle2, 
  Heart, 
  BookOpen, 
  Users,
  Shield
} from 'lucide-react';

interface DentistProfileSectionProps {
  onOpenBooking: () => void;
}

export const DentistProfileSection: React.FC<DentistProfileSectionProps> = ({ onOpenBooking }) => {
  const { clinicInfo } = useAppointments();

  return (
    <section id="dentist" className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Dentist Portrait & Badge column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-50 bg-slate-100">
                <img
                  src={DENTIST_PROFILE.photoUrl}
                  alt={clinicInfo.dentistName}
                  className="w-full h-[480px] object-cover object-top"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay with experience badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-blue-900/95 backdrop-blur-md p-4 rounded-2xl border border-blue-800 text-white shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-500 text-white flex items-center justify-center shadow-xs">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold text-teal-300 uppercase tracking-wider">Board Certified Specialist</div>
                      <div className="text-sm font-bold text-white">{clinicInfo.experienceYears} Clinical Practice</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating verified badge */}
              <div className="absolute -top-3 -right-3 bg-white px-4 py-2 rounded-full shadow-lg border border-slate-200 flex items-center gap-1.5 text-xs font-bold text-teal-700 uppercase tracking-wider">
                <Shield className="w-4 h-4 text-teal-600" />
                <span>Verified Specialist</span>
              </div>

            </div>
          </div>

          {/* Bio & Qualifications content */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider">
                <span className="text-teal-600 font-bold">✦</span>
                <span>Meet Your Doctor</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 tracking-tight">
                {clinicInfo.dentistName}
              </h2>
              <div className="text-base sm:text-lg font-semibold text-teal-600">
                {DENTIST_PROFILE.title} • {clinicInfo.qualifications}
              </div>
            </div>

            {/* Biography text */}
            <p className="text-base text-slate-600 leading-relaxed">
              {DENTIST_PROFILE.bio.replace(/\[DENTIST NAME\]/g, clinicInfo.dentistName)}
            </p>

            {/* Philosophy quote */}
            <div className="p-5 rounded-2xl bg-teal-50/70 border border-teal-100 text-sm italic text-teal-900 leading-relaxed">
              "{DENTIST_PROFILE.philosophy}"
            </div>

            {/* Specialties & Education Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-900">
                  <GraduationCap className="w-4 h-4 text-teal-600" />
                  <span>Education & Honors</span>
                </div>
                <ul className="space-y-1.5">
                  {DENTIST_PROFILE.education.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-900">
                  <Users className="w-4 h-4 text-teal-600" />
                  <span>Clinical Specialties</span>
                </div>
                <ul className="space-y-1.5">
                  {DENTIST_PROFILE.specialties.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-900 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Book with dentist CTA */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                id="dentist-book-consult-btn"
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-bold uppercase tracking-widest text-white bg-blue-900 hover:bg-blue-800 rounded-full shadow-lg shadow-blue-900/15 transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-teal-400" />
                <span>Book Consultation with {clinicInfo.dentistName}</span>
              </button>
              <div className="text-xs text-slate-500 flex items-center justify-center sm:justify-start gap-1.5">
                <Heart className="w-3.5 h-3.5 text-teal-600" />
                <span>Dedicated to comfortable, pain-free dental care</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
